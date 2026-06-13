# AIS-OS Intake

This is the source-of-truth file for your AIOS. Fill it in by typing, voice-pasting (Wispr Flow / OS dictation), or running `/onboard` for a guided conversation. Whichever mode, this file is what `/onboard` reads to scaffold your Day-1 setup.

**Hard cap: 7 questions.** Each answerable in under 60 seconds. Don't overthink — you can edit and re-run `/onboard` any time.

---

## Q1 — Who are you, what do you sell, who do you sell it to?

Identity, offer, ICP. One paragraph each is fine.

```
I am a tech entrepreneur who worked as a digital marketing consultant for more than 20 years. I have now started my own business by building my platform citeagentic.com, which is an AI search visibility and SEO monitoring platform. The platform is used by new and existing businesses across the world to increase their organic traffic. I need help with marketing, especially creating social media for my brand and networking. I work hard, want to improve all the time, and want lots of leads.
```

---

## Q2 — Paste 1-2 things you've written recently. Don't edit them.

An email, a LinkedIn post, a DM, a doc — anything that sounds like you when you're not trying. **Paste verbatim.** Do not type these mid-conversation with Claude — chat-shaped samples are worse than no samples (voice contamination).

```
Hi there,

I hope you're well. I came across your platform recently and would love to learn more about how it works and the value it delivers. Could we please arrange a demo at a time that suits you?

I'd like to understand key features, pricing, and how your solution compares to others in the market.
```

```
kapil arora <karora.it@gmail.com>
Sat, Nov 1, 2025, 4:35 PM
to eric.thiel

hey amigo,

Hope you are enjoying the halloween weekend. How are things with LlamAssist? Hope you are getting lots of leads :)
I have found a couple of small things which may need fixing on the website.

1. "Contact" and "Let's Talk" buttons don't seem to work on Chrome and Firefox browsers.
2. Portal login link is not visible on the homepage. I have found 3 login pages on https://llamassist.ai/login, https://app.llamassist.ai/login and https://llamassist.ai/admin. Which one is for the customers?
3. I can't login with the following user and password anymore. I used the "forgot password" link but it didn't send me any email.
U: [redacted]
P: [redacted]

Also, to test the sales inquiry workflow, I sent an inquiry on sales@llamassist.ai. Did you receive it?

Talk soon.
Kaps
```

---

## Q3 — What are your 2-3 biggest priorities for the next 90 days?

Quarterly priorities. Not yearly aspirations. Things that, if not done by July, would make you say "I wasted Q2."

```
1. Get CiteAgentic traffic to 1,000 visits per day and revenue to $10,000 per day.
2. Launch GenPay, the payroll and HR platform I am working on with my wife, and grow to 1,000 followers on LinkedIn and Instagram.
3. Build 50 partnerships and book 100 demos.
```

---

## Q4 — Where does revenue actually land, and where is it tracked?

Multiple answers OK. Stripe? Skool? GoHighLevel? QuickBooks? A spreadsheet?

```
Revenue comes from Stripe.
```

---

## Q5 — Where do you talk to customers, your team, and the outside world day-to-day?

Email (which one — Gmail / Outlook)? Slack? Teams? DMs (Skool / Discord / iMessage)? Phone?

```
Gmail, WhatsApp, phone calls, SMS, and Instagram.
```

---

## Q6 — Where do meeting recordings, notes, and important docs live?

Granola? Otter? Fireflies? Google Drive? Notion? Dropbox? A folder on your desktop you keep meaning to organize?

```
Google Drive, local folders, and task lists.
```

---

## Q7 — What's the one task that eats your week, and where do you currently track work?

The single biggest time-suck or recurring drudgery. Plus where tasks/projects live (ClickUp / Asana / Linear / Notion / a notebook).

```
I track work in lots of different places like sticky notes, task lists, and Excel spreadsheets. It is chaos right now. The biggest weekly pain is staying organized while creating marketing, social media, networking, partnerships, demos, and lead-generation activity for CiteAgentic and GenPay.
```

---

When this file is filled, run `/onboard` (or re-run it) and the wizard will scaffold your Day-1 file set: `context/`, `references/voice.md`, populated `connections.md`, and a filled `CLAUDE.md`.
