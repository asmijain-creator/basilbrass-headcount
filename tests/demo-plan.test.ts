import { beforeEach, expect, it } from "vitest";
import { resetDbForTests } from "@/lib/db";
import { resetDeps, setDeps } from "@/lib/deps";
import { TestMailer } from "@/lib/mail";
import { NoScheduler } from "@/lib/scheduler";
import { readWithRules } from "@/lib/ai/rules";
import { simulateReply, startRun, tick } from "@/lib/engine";
import { buildWorkbook, sampleEvent } from "@/lib/workbook";

// The demo video's planned replies (docs/demo-script.md) must give the final email the script promises.
let clock: Date;
let mailer: TestMailer;
const advance = (min: number) => (clock = new Date(clock.getTime() + min * 60_000));
beforeEach(() => {
  process.env.DB_MEMORY = "1";
  process.env.SKIP_RESERVED_DOMAINS = "false";
  resetDbForTests();
  resetDeps();
  clock = new Date("2026-12-01T10:00:00Z");
  mailer = new TestMailer();
  setDeps({ now: () => clock, mailer, scheduler: new NoScheduler(), readReply: async (t, c) => readWithRules(t, c), checkDeliverable: async () => ({ ok: true }) });
});

it("demo script outcome", async () => {
  const g = (id: string, name: string, vip = "No") => ({ guest_id: id, name, email: `${id.toLowerCase()}@demo.in`, vip });
  const res = await startRun({
    bytes: await buildWorkbook({
      guests: [g("G001", "Priya Sharma", "Yes"), g("G002", "Rohan Mehta"), g("G003", "Ananya Kulkarni"), g("G004", "Vikram Rao", "Yes"), g("G005", "Neha Joshi"), g("G006", "Arjun Nair")],
      event: sampleEvent({ event_id: "EV-DEMO", venue_capacity: 6, host_email: "host@demo.in", reminder_gap_minutes: 5, rsvp_window_minutes: 20 }),
    }),
  });
  const id = res.runId!;
  for (const [gid, text] of [
    ["G002", "Please remove me from your list"],
    ["G003", "Yes, coming with my husband. He is vegetarian."],
    ["G001", "Yes, I'll be there, just me."],
    ["G006", "Count me in, I'm bringing 3 friends"],
    ["G005", "maybe, let me check"],
  ]) {
    advance(1);
    await simulateReply(id, gid, text);
  }
  expect(mailer.bySubject(/Quick check/).map((m) => m.to)).toEqual(["g005@demo.in"]);
  await simulateReply(id, "G005", "still not sure honestly");
  for (let i = 0; i < 4; i++) {
    advance(5);
    await tick();
  }
  const final = mailer.bySubject(/Final headcount/)[0].text;
  expect(final.split("\n").slice(0, 6)).toEqual([
    "G001 | ATTENDING | 1",
    "G002 | DECLINED | 0",
    "G003 | ATTENDING | 2",
    "G004 | NO_REPLY | 0",
    "G005 | DECLINED | 0",
    "G006 | WAITLISTED | 0",
  ]);
  expect(final).toContain("Total headcount: 3");
  expect(final).toContain("Vegetarian: 1");
  expect(final).toContain("No dietary requirement: 2");
  expect(mailer.bySubject(/ESCALATION \[G004\]/).length).toBe(1);
  expect(mailer.to("g002@demo.in").length).toBe(1);
  expect(mailer.bySubject(/[Rr]eminder/).every((m) => m.to === "g004@demo.in")).toBe(true);
});
