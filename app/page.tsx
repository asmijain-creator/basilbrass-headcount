import UploadForm from "./upload-form";

const steps = [
  ["Upload", "One Excel file per event: a Guests sheet and an Event sheet. If anything is wrong, you're told exactly what, and no guest is emailed."],
  ["Invite", "Every guest gets one email asking if they're coming, who they're bringing and any dietary needs."],
  [
    "Chase",
    "Up to two reminders for people who haven't replied, and one clarifying email for unclear answers like “maybe”. Anyone who declines or asks to be left alone is never emailed again.",
  ],
  ["Seat", "When the window closes, VIPs are seated first, then everyone else in the order they replied. Whoever doesn't fit is told clearly they're on the waitlist."],
  ["Report", "You get one email titled “Final headcount”, and a separate ESCALATION email for any VIP who never replied."],
] as const;

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-3xl text-center">
        <p className="eyebrow">For event hosts</p>
        <h1 className="mt-4 text-4xl leading-[1.15] sm:text-[52px]">Upload the guest list. Get a headcount you can trust.</h1>
        <hr className="rule mx-auto my-7" />
        <p className="mx-auto max-w-2xl text-[17px] text-ink/80">
          We email every guest, chase the ones who don&apos;t reply, read answers like &ldquo;will bring my wife, she&apos;s Jain&rdquo;, keep to the
          venue&apos;s capacity, and send you one final headcount with a dietary summary when RSVPs close.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#upload" className="btn">
            Upload a guest list
          </a>
          <a href="/BasilBrass_Input_Template.xlsx" className="btn-outline">
            Download template
          </a>
        </div>
      </section>

      {/* Upload */}
      <section id="upload" className="mt-16 scroll-mt-40 sm:mt-20">
        <div className="panel px-4 py-10 sm:px-12 sm:py-14">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-center text-3xl sm:text-4xl">Start an event</h2>
            <hr className="rule mx-auto my-5" />
            <UploadForm />
          </div>
        </div>
      </section>

      {/* How it works: alternating text / numeral blocks */}
      <section id="how" className="mt-20 scroll-mt-40">
        <div className="text-center">
          <p className="eyebrow">From upload to final count</p>
          <h2 className="mt-3 text-3xl sm:text-4xl">How it works</h2>
          <hr className="rule mx-auto my-5" />
        </div>
        <ol className="mt-8 divide-y divide-line border-y border-line">
          {steps.map(([title, text], i) => (
            <li key={title} className={`grid items-center gap-4 py-8 sm:grid-cols-[1fr_2fr] sm:gap-10 ${i % 2 ? "sm:[direction:rtl]" : ""}`}>
              <div className="text-center [direction:ltr]">
                <span className="font-display text-6xl text-brass/70 sm:text-7xl">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="text-center [direction:ltr] sm:text-left">
                <h3 className="text-2xl sm:text-3xl">{title}</h3>
                <p className="mt-2 text-ink/75">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* File + scripts */}
      <section className="mt-20 grid gap-6 md:grid-cols-2">
        <div id="file" className="card scroll-mt-40 p-8 text-center">
          <h2 className="text-2xl sm:text-3xl">The file</h2>
          <hr className="rule mx-auto my-5" />
          <p className="text-ink/80">
            <b className="font-semibold text-basil">Guests</b>: guest_id, name, email, vip
          </p>
          <p className="mt-1 text-ink/80">
            <b className="font-semibold text-basil">Event</b>: event_id, event_name, venue_capacity, host_email, reminder_gap_minutes, rsvp_window_minutes
          </p>
          <a href="/BasilBrass_Input_Template.xlsx" className="link-arrow mt-6">
            Download the template
          </a>
        </div>
        <div id="scripts" className="card scroll-mt-40 p-8 text-center">
          <h2 className="text-2xl sm:text-3xl">For scripts</h2>
          <hr className="rule mx-auto my-5" />
          <p className="text-ink/80">
            <code className="bg-cream-deep px-1.5 text-[15px]">POST /api/upload</code> with the .xlsx as multipart field{" "}
            <code className="bg-cream-deep px-1.5 text-[15px]">file</code> or as the raw body.
          </p>
          <p className="mt-2 text-ink/80">
            Returns JSON: <code>200</code> started, <code>422</code> rejected with <code>errors[]</code>. Add <code>?dryRun=1</code> to check only.
          </p>
          <a href="/api/health" className="link-arrow mt-6">
            System status
          </a>
        </div>
      </section>
    </div>
  );
}
