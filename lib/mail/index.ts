import { Resend } from "resend";

export type OutMail = {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
  attachments?: { filename: string; content: Buffer }[];
};

export type SendResult = { status: "sent" | "simulated" | "skipped" | "failed"; providerId?: string; error?: string };

export interface Mailer {
  readonly kind: "resend" | "simulated" | "test";
  send(mail: OutMail): Promise<SendResult>;
  /** Sends many plain emails (no attachments) using as few API calls as possible. */
  sendMany(mails: OutMail[]): Promise<SendResult[]>;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function fromAddress(): string {
  return process.env.EMAIL_FROM || "Basil & Brass RSVPs <rsvp@example.com>";
}

/** Real sending through Resend, with retries on rate limits and short outages. */
export class ResendMailer implements Mailer {
  readonly kind = "resend" as const;
  private client: Resend;
  constructor(apiKey: string) {
    this.client = new Resend(apiKey);
  }

  private payload(m: OutMail) {
    return {
      from: fromAddress(),
      to: [m.to],
      subject: m.subject,
      text: m.text,
      ...(m.replyTo ? { replyTo: m.replyTo } : {}),
      ...(m.attachments?.length ? { attachments: m.attachments.map((a) => ({ filename: a.filename, content: a.content })) } : {}),
    };
  }

  async send(m: OutMail): Promise<SendResult> {
    let lastError = "unknown error";
    for (let attempt = 0; attempt < 4; attempt++) {
      try {
        const { data, error } = await this.client.emails.send(this.payload(m));
        if (!error && data?.id) return { status: "sent", providerId: data.id };
        lastError = error ? `${error.name}: ${error.message}` : "no id returned";
        const retryable = !error || /rate|limit|429|5\d\d|internal|timeout|unavailable/i.test(lastError);
        if (!retryable) break;
      } catch (err) {
        lastError = (err as Error).message;
      }
      await sleep(800 * (attempt + 1));
    }
    return { status: "failed", error: lastError };
  }

  async sendMany(mails: OutMail[]): Promise<SendResult[]> {
    const results: SendResult[] = [];
    for (let i = 0; i < mails.length; i += 100) {
      const chunk = mails.slice(i, i + 100);
      let done = false;
      for (let attempt = 0; attempt < 3 && !done; attempt++) {
        try {
          const { data, error } = await this.client.batch.send(chunk.map((m) => this.payload(m)));
          const ids = (data as unknown as { data?: { id: string }[] } | null)?.data;
          if (!error && ids && ids.length === chunk.length) {
            ids.forEach((d) => results.push({ status: "sent", providerId: d.id }));
            done = true;
          } else if (error && !/rate|limit|429|5\d\d|internal/i.test(`${error.name} ${error.message}`)) {
            break; // e.g. one bad address rejects the whole batch: fall back to one-by-one
          }
        } catch {
          /* retry */
        }
        if (!done) await sleep(1000 * (attempt + 1));
      }
      if (!done) {
        for (const m of chunk) {
          results.push(await this.send(m));
          await sleep(250);
        }
      }
      if (i + 100 < mails.length) await sleep(600);
    }
    return results;
  }
}

/** No Resend key: nothing leaves the app, but every email is still recorded and shown on the event page. */
export class SimulatedMailer implements Mailer {
  readonly kind = "simulated" as const;
  async send(): Promise<SendResult> {
    return { status: "simulated" };
  }
  async sendMany(mails: OutMail[]): Promise<SendResult[]> {
    return mails.map(() => ({ status: "simulated" }));
  }
}

/** Tests: keeps every email in memory. */
export class TestMailer implements Mailer {
  readonly kind = "test" as const;
  sent: OutMail[] = [];
  failNext = 0;
  async send(m: OutMail): Promise<SendResult> {
    if (this.failNext > 0) {
      this.failNext--;
      return { status: "failed", error: "test failure" };
    }
    this.sent.push(m);
    return { status: "sent", providerId: `test_${this.sent.length}_${Math.random().toString(36).slice(2, 8)}` };
  }
  async sendMany(mails: OutMail[]): Promise<SendResult[]> {
    const out: SendResult[] = [];
    for (const m of mails) out.push(await this.send(m));
    return out;
  }
  to(addr: string) {
    return this.sent.filter((m) => m.to === addr);
  }
  bySubject(re: RegExp) {
    return this.sent.filter((m) => re.test(m.subject));
  }
}

export function defaultMailer(): Mailer {
  const key = process.env.RESEND_API_KEY;
  return key ? new ResendMailer(key) : new SimulatedMailer();
}

/** Reply-To address that tells us exactly which guest replied. */
export function replyToFor(token: string): string | undefined {
  const domain = process.env.INBOUND_DOMAIN?.trim();
  return domain ? `rsvp-${token}@${domain}` : undefined;
}

export function tokenFromAddresses(addrs: string[]): string | null {
  for (const a of addrs) {
    const m = a.toLowerCase().match(/rsvp[-+]([a-z0-9]{6,32})@/);
    if (m) return m[1];
  }
  return null;
}

/** "Neha Joshi <neha@x.com>" -> "neha@x.com" */
export function bareAddress(s: string): string {
  const m = s.match(/<([^>]+)>/);
  return (m ? m[1] : s).trim().toLowerCase();
}
