/**
 * npm run demo-file -- host@school.edu you@gmail.com [output.xlsx]
 *
 * A demo guest list in the exact upload format (Guests + Event sheets) where every guest is a
 * real inbox you control, so you can reply as each guest on camera:
 *   - G001 (VIP) is the host address itself
 *   - G002..G006 are Gmail "+" aliases (you+g002@gmail.com ...), which all land in your Gmail inbox
 * Capacity 6, reminders every 5 minutes, RSVP window 20 minutes (override with DEMO_GAP / DEMO_WINDOW).
 * The output is gitignored (test-event*.xlsx) because it contains your addresses.
 */
import { writeFileSync } from "node:fs";
import { buildWorkbook, sampleEvent } from "../lib/workbook";

const [host, gmail, outArg] = process.argv.slice(2);
if (!host?.includes("@") || !gmail?.includes("@")) {
  console.error("Usage: npm run demo-file -- host@school.edu you@gmail.com [output.xlsx]");
  process.exit(1);
}
const out = outArg || "test-event-demo.xlsx";
const [user, domain] = gmail.split("@");
const alias = (id: string) => `${user}+${id.toLowerCase()}@${domain}`;

const buf = await buildWorkbook({
  guests: [
    { guest_id: "G001", name: "Priya Sharma", email: host, vip: "Yes" },
    { guest_id: "G002", name: "Rohan Mehta", email: alias("G002"), vip: "No" },
    { guest_id: "G003", name: "Ananya Kulkarni", email: alias("G003"), vip: "No" },
    { guest_id: "G004", name: "Vikram Rao", email: alias("G004"), vip: "Yes" },
    { guest_id: "G005", name: "Neha Joshi", email: alias("G005"), vip: "No" },
    { guest_id: "G006", name: "Arjun Nair", email: alias("G006"), vip: "No" },
  ],
  event: sampleEvent({
    event_id: "EV-DEMO",
    event_name: "Basil & Brass Demo Dinner",
    venue_capacity: 6,
    host_email: host,
    reminder_gap_minutes: Number(process.env.DEMO_GAP ?? 5),
    rsvp_window_minutes: Number(process.env.DEMO_WINDOW ?? 20),
  }),
});
writeFileSync(out, buf);
console.log(`Wrote ${out}`);
