import UploadForm from "./upload-form";

export default function Home() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      <section>
        <p className="text-sm font-semibold uppercase tracking-widest text-brass">For event hosts</p>
        <h1 className="mt-2 font-display text-4xl leading-tight text-basil sm:text-5xl">Upload the guest list. Get a headcount you can trust.</h1>
        <p className="mt-4 max-w-xl text-muted">
          We email every guest, chase the ones who don&apos;t reply, read answers like &ldquo;will bring my wife, she&apos;s Jain&rdquo;, keep to the
          venue&apos;s capacity, and send you one final headcount with a dietary summary when RSVPs close.
        </p>
        <div className="mt-8">
          <UploadForm />
        </div>
      </section>

      <aside className="space-y-4">
        <div className="card p-5">
          <h2 className="font-display text-xl text-basil">How it works</h2>
          <ol className="mt-3 space-y-3 text-sm">
            {[
              ["Upload", "One Excel file per event: a Guests sheet and an Event sheet. If anything is wrong, you're told and no guest is emailed."],
              ["Invite", "Every guest gets one email asking if they're coming, who they're bringing and any dietary needs."],
              ["Chase", "Up to two reminders for people who haven't replied, and one clarifying email for unclear answers like \"maybe\". Anyone who declines or asks to be left alone is never emailed again."],
              ["Seat", "When the window closes, VIPs are seated first, then everyone else in the order they replied. Whoever doesn't fit is told clearly they're on the waitlist."],
              ["Report", "You get one email titled \"Final headcount\", and a separate ESCALATION email for any VIP who never replied."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-basil-soft text-xs font-bold text-basil">{i + 1}</span>
                <span>
                  <b>{t}.</b> <span className="text-muted">{d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="card p-5 text-sm">
          <h2 className="font-display text-xl text-basil">The file</h2>
          <p className="mt-2 text-muted">
            <b className="text-ink">Guests</b>: guest_id, name, email, vip
            <br />
            <b className="text-ink">Event</b>: event_id, event_name, venue_capacity, host_email, reminder_gap_minutes, rsvp_window_minutes
          </p>
          <a href="/BasilBrass_Input_Template.xlsx" className="mt-3 inline-block font-semibold text-basil underline decoration-brass underline-offset-4">
            Download the template
          </a>
        </div>
        <div className="card p-5 text-sm text-muted">
          <h2 className="font-display text-xl text-basil">For scripts</h2>
          <p className="mt-2">
            <code className="rounded bg-cream-deep px-1">POST /api/upload</code> with the .xlsx as multipart field <code className="rounded bg-cream-deep px-1">file</code>{" "}
            or as the raw body. Returns JSON: <code>200</code> started, <code>422</code> rejected with <code>errors[]</code>. Add{" "}
            <code>?dryRun=1</code> to check only.
          </p>
        </div>
      </aside>
    </div>
  );
}
