# Artful Attire Workshop Feedback Chat

A short, branded chat box that workshop attendees fill out on their phones. It collects feedback, shows which boroughs attendees come from, and sends booking requests into the team's follow-up spreadsheet.

## 1. About the Partner

**Artful Attire** is a creative enrichment business that brings fashion, wearable art, and upcycling workshops into NYC schools. Students customize and upcycle clothing and accessories in hands-on sessions.

- **Founder/CEO:** Kayla Kerr
- **Team size:** 2 (Kayla and me)
- **How often they run workshops:** at least once a quarter
- **My connection:** I'm Kayla's Executive Assistant at Artful Attire, so I see the daily workflow firsthand.

## 2. Problem Statement

When Artful Attire finishes a workshop, feedback is collected informally: the founder asks guests what they thought in person, or films content and judges how it went by the "vibes" in the video. Nothing is written down in a consistent way, so there is no record of what attendees thought, where they are from, or who might come back. As a startup, Artful Attire has a small client base and low engagement on social media. Space for a workshop costs about $800 per quarter, and not enough attendees buy tickets to cover it. Without data, the founder has no list of past attendees to follow up with, and she says data is what keeps the business going.

A typical workshop has about 8-10 attendees, while the goal is at least 20-25 people in the space. Workshops are promoted on Instagram (about 350 followers), where the ticket link is posted, and a discount is sometimes offered when sales are slow.

**They'll know this is solved when…** feedback and booking requests from every workshop land in their spreadsheet on their own, they can see which boroughs attendees come from, and they have a record to use when reaching out to clients and past attendees.

## 3. Features & Benefits

| Feature | Benefit | Status |
|---|---|---|
| Chat-style feedback form (rating, favorite part, idea for next time) | Steady record of what attendees liked and want | **MVP** |
| "Which borough are you from?" question | Shows where to plan the next workshops | **MVP** |
| "Want a workshop at your school or group?" with a short booking form | Turns happy attendees into leads on the spot | **MVP** |
| Auto-save to Google Sheets (Responses tab + follow-up tracker) | No manual typing | **MVP** |
| Email alert on a new booking request | Fast response to leads | **MVP** |
| Follow-up flag formula (says "Follow up" after 5 days with no reply) | No lead gets forgotten | **MVP** |
| Team view with borough counts and booking requests | Quick summary without opening the sheet | **MVP** |

**Later**
- Optional sign-up on the chat so past attendees can get updates on future workshops (needed for the follow-up goal; not built yet)
- QR code generator for each workshop
- Workshop name or date pre-filled from the QR code
- Automatic reminder email to the team when a follow-up is due
- Charts by borough over time

**Not doing**
- Payments or scheduling
- Collecting contact info from students (booking section is for teachers, parents, and organizers only)
- User accounts or logins

## 4. Tech Stack & Architecture

**Surface:** a web page (works on any phone, no install). **Automation:** Google Apps Script connected to Google Sheets.

| Layer | Choice | Why |
|---|---|---|
| Front end | HTML, CSS, vanilla JavaScript (one `index.html`) | Simple, fast on phones, nothing to install |
| Hosting | GitHub Pages | Free, gives a link that can become a QR code |
| Automation / backend | Google Apps Script web app | Free, and runs inside the spreadsheet they already use |
| Data | Google Sheets | The business already works in spreadsheets |
| Branding | Logo, photos, and color palette from Artful Attire | Looks familiar to attendees |

### Architecture

```mermaid
flowchart LR
    A[Workshop ends] --> B[Attendee scans QR code]
    B --> C[Chat page on GitHub Pages]
    C -->|POST responses| D[Apps Script web app]
    D --> E[(Responses tab)]
    D -->|wants booking| F[(Follow-up tracker tab)]
    D -->|wants booking| G[Email alert to team]
```

### Automation: trigger → logic → action

- **Trigger:** an attendee finishes the chat.
- **Logic:** always log the response. If they asked to book, also add a lead.
- **Action:** add a row to the Responses tab; for leads, add a row to the tracker (school or person, contact email), add the follow-up formula, and email the team.

**If something fails:** the page can't see Google's errors, so it still thanks the attendee. To prevent this, I submit one test response on the day of every workshop and check that a new row appears in the sheet. If everything fails anyway, a paper sign-up sheet or a plain Google Form link is kept at the workshop as a backup.

**Current status:** the chat page, the Google Sheet connection, and the email alert all work. Each response is saved to the Responses tab, booking requests are added to the follow-up tracker, and the team gets an email alert. The team view only shows responses saved in the browser it is opened in, so the Google Sheet is the full record.

**Security note:** the Apps Script link is in the public page, so anyone with it could send rows to the sheet. No passwords or API keys are in this repo.

## 5. Solution Brief (for the partner)

**What we heard:** Feedback is gathered by asking guests in person or by filming content, so there is no consistent record. Data is what keeps the business going, and as a startup you need more ways to reach clients and past attendees and grow your audience. You agreed a feedback chat was worth trying.

**What I built:** A short chat that attendees open on their phone after a workshop. It asks how it went, what they liked, and what they'd like to make next. It asks which borough they're from. If a teacher or group wants a workshop, it collects their name, email, school or group, and timing.

**What happens next, automatically:**
1. Every answer goes into your spreadsheet.
2. Anyone who wants a workshop is added to your follow-up list, and you get an email.
3. The list shows "Follow up" when it's been five days without a reply.

**What you need to do:** Share the link or QR code at the end of a workshop, and update "Date emailed" and "Replied?" when you reach out.

**What it doesn't do:** It doesn't send emails to schools for you, and it doesn't handle payments or scheduling.

## 6. Discovery Log

### Conversation 1: 11/12/26, in person
- **Questions I asked:** What are your thoughts on our documentation (how we capture feedback and data from workshops)? How effective do you think the current way is?
- **Goals:** Improve how the business collects data from workshops. Kayla said there is "always room for improvement" as a startup, and that data is what gives the business people to connect with.
- **How the work happens:** Feedback is gathered by asking guests for their thoughts in person, or by filming content and going by the vibes in the video. Nothing is recorded in a consistent way.
- **Pain points (with numbers: how often, what it costs):** Feedback is informal and depends on who is asked and what gets filmed. Workshops usually have about 8-10 attendees, so feedback is gathered from a small group.
- **Tools they use now:** Google Sheets
- **What they wish existed:** A better way to collect data that helps with reaching out to clients and past attendees.
- **Her reaction to the feedback chat idea:** Kayla thinks it is a good idea and is open to seeing how it helps on the back end when reaching out to clients and past attendees.

### Conversation 2: 11/16/26, in person
- **Goals:** Grow the client base by staying in touch with past attendees, and keep finding better ways to organize data and follow up.
- **How the work happens:** I research resources the business could use for more organized data upkeep and follow-up, then report back to Kayla on what we can use.
- **Pain points (with numbers: how often, what it costs):**
  - Space costs about $800 per quarter, and not enough attendees buy tickets for workshops. About 8-10 people attend a typical workshop against a goal of 20-25. Promotion happens on Instagram (about 350 followers), and a discount is sometimes offered when sales are slow.
  - Low clientele and low engagement on social media, since the business is a startup.
- **Tools they use now:** Google Sheets
- **What they wish existed:** Funding for Canva Pro (about $18/month) and CapCut Pro (about $19.99/month), the design and video editing tools.
- **How the chat connects:** The feedback chat lets the team follow up with past attendees, and by keeping in touch the client base could grow.

### Workflow map (today), verified with Kayla

```mermaid
flowchart TD
    A[Workshop runs] --> B[Workshop ends]
    B --> C[Founder asks guests in person or films content]
    C --> D[Feedback judged by vibes, nothing recorded consistently]
    D --> E[Little data on who attended or who to contact]
    E --> F[Hard to follow up with past attendees]
    F --> G[Low clientele and few ticket sales for next workshop]
    C:::pain
    D:::pain
    E:::pain
    F:::pain
    G:::pain
    classDef pain fill:#ffd6e7,stroke:#ec1f7a
```

Pain points (pink): feedback is informal (Conversation 1), no list of past attendees to follow up with (Conversations 1 and 2), and not enough tickets sold or clients engaged for the cost of space, about $800 per quarter (Conversation 2). A typical workshop has about 8-10 attendees against a goal of 20-25.

### Existing vs. desired solutions

| | Existing | Desired | Gap |
|---|---|---|---|
| Feedback | Asking guests in person, or filming content and going by the vibes | Short, on-brand, on a phone, saved as data | No written record, so nothing to look back on |
| Where attendees live | Not tracked in a consistent way | Counts by borough | Can't tell which boroughs to plan workshops in |
| Booking leads and past attendees | Google Sheets, updated by hand | Added automatically with a follow-up flag, plus a way to keep in touch with past attendees | Only people who ask to book are captured so far; past attendees need an optional sign-up (see Later) |

## 7. Demo

The chat flow on a phone, from start to finish:

| Start | Rating | Borough | Booking request | Thank you |
|---|---|---|---|---|
| ![Chat start](screenshots/chat-1-start.png) | ![Rating question](screenshots/chat-2-rating.png) | ![Borough question](screenshots/chat-3-borough.png) | ![Booking form](screenshots/chat-4-booking.png) | ![Thank you message](screenshots/chat-5-thanks.png) |

The chat open on the business iPad:

![Chat on the business iPad](screenshots/business-ipad.jpg)

Kayla's reaction by text message (December 10, 2026):

![Text message from Kayla](screenshots/kayla-text.png)

## 8. Partner Feedback

- **Date and format:** December 10, 2026, text message (screenshot in the Demo section above)
- **Direct quotes (at least 2):**
  - "Omg yesss I love this."
  - "I like how it's personalized and has our logo and it will definitely help make things more organized."
- **What worked:** The feedback chat itself. Kayla liked that it is personalized with the Artful Attire logo and that it makes things more organized.
- **What didn't:** When Kayla gave this feedback (December 10), the chat was not yet connected to the Google Sheet. Getting the Apps Script to send the chat's data into the sheet took troubleshooting, and it now works.
- **What they'd want next:** To see how everything flows in person, at the next workshop.

## 9. Repo contents

| File | What it is |
|---|---|
| `index.html` | The chat page and team view |
| `Code.gs` | The Google Apps Script that saves responses and booking leads to the sheet |
| `screenshots/` | Images used in the Demo section |
| `README.md` | This spec |

## 10. Team

Solo project: Karo (Computer Information Systems, Lehman College).

## 11. AI use

I used Claude to help build the chat page, the Apps Script, and this README, and Claude and Google AI to figure out why the Apps Script was not connecting properly to my Google Sheet. One place the AI was wrong: the first version of the chat showed "Thanks!" even when a response never reached the Google Sheet, because the page cannot see errors from Google. I caught this when the Sheet was not updating, and changed my plan to test a response before every workshop and keep a paper sign-up sheet as a backup.
