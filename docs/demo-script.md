# Demo video script (about 4 minutes)

The rubric asks for "a short screen recording showing your app working end to end, explained in your own voice". This script records one real event from upload to final headcount, plus one bad file. The live event takes 20 minutes, so record each scene separately and cut the waiting out.

## Before you record

1. Make the demo file (your addresses go in, it stays out of git):
   ```
   npm run demo-file -- <your school email> <your gmail> test-event-demo.xlsx
   ```
   G001 (VIP) is your school inbox. G002 to G006 are `+g002` … `+g006` aliases that all land in your Gmail inbox, so you can reply as each guest.
2. Open these tabs, left to right:
   1. The live app: https://basilbrass-headcount-sigma.vercel.app
   2. Your school inbox
   3. Your Gmail inbox
   4. The GitHub repo
3. Have `samples/invalid-guest-without-email.xlsx` ready in File Explorer.
4. Optional first slide: the component map (Trigger → Input → Context → Processing → AI → Output).

## The planned outcome

Venue capacity is **6**. Reply as below and the final email should read:

```
G001 | ATTENDING | 1
G002 | DECLINED | 0
G003 | ATTENDING | 2
G004 | NO_REPLY | 0
G005 | DECLINED | 0
G006 | WAITLISTED | 0

Total headcount: 3

Dietary requirements:
Vegetarian: 1
No dietary requirement: 2
```

Why: VIP G001 is seated first (1 seat). G003 replied before G006, so G003's party of 2 goes next (3 seats). G006's party of 4 would make 7, more than 6, so G006 is waitlisted and told. G004 is a VIP who never replies, so the host also gets `[EV-DEMO] ESCALATION [G004]`.

## Scenes

### 1. What it is (20 s)
**Show:** the home page.
**Say:** "Basil & Brass loses margin when the headcount is wrong. This app takes one guest list, emails every guest, chases replies, reads free-text answers with AI, keeps to the venue's capacity, and sends the host one final headcount. Nobody on the team chases a single guest."

### 2. A bad file is rejected (30 s)
**Do:** drag `invalid-guest-without-email.xlsx` onto the upload box and click **Start RSVPs**.
**Show:** the red result: *Guest G002 (row 3) has no email address.*
**Say:** "If the file is wrong, the host is told exactly what and where, and no guest is emailed. Missing sheets, missing columns, duplicate IDs, bad numbers and wrong file types are all caught the same way."

### 3. Start the real event (30 s)
**Do:** tick **Check the file only**, drop in `test-event-demo.xlsx`, click **Check file** and show the preview. Untick, click **Start RSVPs**, then click **Open the event page →**.
**Say:** "Check-only validates without sending. Now it's live: six invitations went out, reminders are scheduled every five minutes, and the window closes in twenty."
**Show:** an invitation in Gmail, with the `[EV-DEMO]` subject.

### 4. Guests reply in their own words (60 s)
Reply to each invitation in this order, a few seconds apart. Show the event page updating after each one.

| Guest | Reply from | Write |
|---|---|---|
| G002 | Gmail | `Please remove me from your list` |
| G003 | Gmail | `Yes, coming with my husband. He is vegetarian.` |
| G001 | school inbox | `Yes, I'll be there, just me.` |
| G006 | Gmail | `Count me in, I'm bringing 3 friends` |
| G005 | Gmail | `maybe, let me check` |

**Say:**
- On G002: "An opt-out is caught by keyword rules first, never by AI, so this guest is never emailed again."
- On G003: "Gemini reads the reply: coming, one extra seat, vegetarian. The page shows how it was read and with what confidence."
- On G005: "'Maybe' is unclear, so they get exactly one clarifying email."

**Then:** in Gmail, reply to G005's "Quick check" email with `still not sure honestly`.
**Say:** "Still unclear after the clarifying email means not attending."

### 5. Reminders (20 s, cut from the wait)
**Show:** G004's "Reminder" and "Last reminder" emails, and the activity log.
**Say:** "Only people who haven't replied get reminders, at most two. The opted-out guest got nothing."

### 6. The window closes (60 s)
**Show:**
- The school inbox: `[EV-DEMO] ESCALATION [G004]`, then `[EV-DEMO] Final headcount` with the caterer-pack PDF.
- Gmail: G006's "ON THE WAITLIST" email, and G001's and G003's confirmations.

**Say:** "VIPs are seated first, then everyone else in reply order. Whoever doesn't fit is told clearly they're waitlisted. The VIP who never replied isn't counted, and the host is told separately. Every subject starts with the event ID. The final email is in the exact format the brief asks for, followed by the dietary summary. The system never contacts the caterer: the host gets a PDF to forward."

### 7. How it's built (30 s)
**Show:** the GitHub repo and README, then `/api/health`.
**Say:** "Next.js on Vercel, deployed from this public repo. Gmail sends, Resend receives replies, Gemini reads them with a keyword fallback, Postgres on Supabase keeps every decision, and QStash fires the reminders on time. There are 53 automated tests, plus a smoke test that runs against the live link."

## Upload settings

Upload the video to YouTube as **Unlisted**, or to Google Drive shared as **Anyone with the link: Viewer**. Open the link in a private window to check it plays without a login. Then add the link to the README's **Demo video** row.
