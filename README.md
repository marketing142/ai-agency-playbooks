# AI Agency Playbooks

**The complete marketing system for AI and automation agencies, packaged as an AI skill.**

Plug it into Claude, ChatGPT or any MCP-compatible assistant. It interviews you, then builds your messaging, funnel, brand guide, ad campaigns, organic content, email program and GoHighLevel build, in the right order, using battle-tested playbooks.

Built by **GHL Success Academy | RepStack**.

---

## What this is

Two sets of playbooks in one skill:

| Track | Use it when | What you get |
|---|---|---|
| **Agency** | You are marketing **your own** AI and automation agency | Messaging, funnel, brand, Meta, Google and YouTube, organic and email, and the GHL build for your agency |
| **Client** | You are running marketing **for a client business** | The same system, built for the client: new patients for a dental clinic, listings and buyers for a real estate team |

Dental clinics and real estate are worked examples. The skill adapts every playbook to any niche you name (med spas, HVAC, law firms, roofers, coaches).

### Every document in the skill

| # | Document | Agency track | Client track |
|---|---|---|---|
| 1 | Messaging canvas (StoryBrand framework) | General template, Dental, Real Estate | Dental, Real Estate |
| 2 | AI marketing funnel | General template, Dental, Real Estate | Dental, Real Estate |
| 3 | Brand guidelines | General, Dental, Real Estate | Uses the agency structure, filled with the client's brand |
| 4 | Meta ads playbook | General, Dental, Real Estate | Dental, Real Estate |
| 5 | Google Ads and YouTube playbook | General, Dental, Real Estate | Dental, Real Estate |
| 6 | Organic and email playbook | General, Dental, Real Estate | Dental, Real Estate |
| 7 | GHL build playbook (pipelines, forms, calendars, automations, SMS, email, landing pages) | General, Dental, Real Estate | Uses the agency niche file, which covers building the client sub-account |

31 playbooks in total, plus the original designed HTML versions, a 30-Day Launch mode and the Campaign Audit Log.

---

## Free starter kit

Everything a new agency needs is on the [latest release](https://github.com/RepStack-Marketing/ai-agency-playbooks/releases/latest):

| Download | What it is |
|---|---|
| `ai-agency-playbooks-skill.zip` | The skill. Upload it to Claude (Customize > Skills) |
| `30-Day-Launch-Prompts.md` | The prompts, the questions the AI asks, and what you get |
| `Campaign-Audit-Log-Template.xlsx` | Your blank audit log. Import into Google Sheets |
| `Campaign-Audit-Log-Example.xlsx` | A filled example so you can see how a live log looks |
| `Code.gs` | Optional Apps Script for the audit log |

Once the skill is installed, you can also just ask: "Give me my audit log and 30-day launch prompts." With Google Drive connected, the assistant creates the sheet in your Drive.

---

## New agency? Start with the 30-Day Launch

If this is your first month as an AI and automation agency, paste this into Claude or ChatGPT:

```
Use the AI Agency Playbooks skill. I'm launching my AI and automation agency
and this is my first month.

Agency: [name]
Owner: [your name]
What I sell: [e.g. AI receptionist and speed-to-lead automation]
Who I sell to: [e.g. dental practices in Texas]
Monthly ad budget: [e.g. $600]
Hours per week for content: [e.g. 5]

Build my 30-day launch plan: campaigns for organic, Meta and Google,
every hook and creative, and an audit log sheet to track results.
Ask me only what you need.
```

**What the assistant asks next:** one message, 9 questions at most. Anything you skip gets a sensible default marked `[ASSUMED]`.

| # | Question |
|---|---|
| 1 | Agency name and owner name |
| 2 | Offer and price |
| 3 | Niche and area |
| 4 | Free front-end offer (e.g. a free AI missed-lead audit) |
| 5 | Proof so far |
| 6 | Monthly ad budget |
| 7 | Who is on camera, hours per week for content |
| 8 | Which accounts are ready (GHL, Meta, Google, socials, email domain, A2P 10DLC) |
| 9 | Do you have a logo or brand guide, any color preferences, or should it create the brand for you? |

**The order it works in:** messaging canvas → AI marketing funnel → brand guide (built from your assets, or created from scratch) → organic campaign → Meta campaigns → Google campaign → GHL setup → creatives → audit log → 30-day calendar.

**What you get:** filled canvas, funnel and brand guide; 4 to 5 campaign briefs; a day-by-day 30-day calendar with hook, creative brief and CTA for every asset; a 30-hook bank; a creative pack (static ad briefs with image prompts, Reel scripts, ad copy, posts, emails, texts); a GHL setup checklist; and your audit log, set up.

**Creatives.** Before making any ad image, the assistant asks which image platform you want (ChatGPT Images, Google Gemini, Ideogram, Canva, Midjourney or Higgsfield), recommends the best fit, and checks it is connected. On video days it asks whether you recorded the hook it gave you, then edits your raw clip into a Reel and a short-form ad.

**After launch:**

| When | Say |
|---|---|
| Every 3 days | "Run my 3-day check-in." |
| Every Monday | "Run my weekly review." |
| Day 30 | "Run my month-1 review and build my month-2 plan." |

---

## The Campaign Audit Log

Every campaign is tracked in one Google Sheet (or Excel file), in `assets/audit-log/`:

| File | What it is |
|---|---|
| `Campaign Audit Log - Example.xlsx` | A fully filled example for a fictional agency, so you can see how a live log looks |
| `Campaign Audit Log - Template.xlsx` | Your blank log. Import it into Google Sheets (File > Import) |
| `Code.gs` | Optional Apps Script. Adds a "Campaign Audit" menu: new campaign tabs, Meta auto-fill, urgent email alerts |

- **10 platforms:** Meta Ads, Google Search, YouTube Ads, Instagram, Facebook, LinkedIn, TikTok, YouTube Organic, Email, SMS. Each has its own metrics.
- **One tab per campaign**, all run the same way. A row every 3 days per ad set, ad group, post, email or text.
- **Health on every row:** Urgent, Fix, Watch, Learning, On track, Winner. Formulas pick a suggested to-do from the Benchmarks tab.
- **Urgent flags** in red for money burning or accounts at risk: 3x target spent with zero results, costs over 2x target, rejected ads, restricted accounts, spam complaints, SMS opt-outs. The Campaigns tab counts them, and the Apps Script emails them daily.
- **Your name, not ours:** the agency owner's name goes in Settings and fills the Owner column everywhere.
- **Three ways to fill it:** type the numbers, let Claude or ChatGPT pull them through your connected Meta, Google Ads and Google Sheets accounts, or use the Apps Script for Meta.
- **The AI's memory:** the Change Log records every change and whether it worked. The Learnings tab keeps proven lessons. The assistant reads both before every new campaign and every check-in, so it gets sharper each month.

---

## The order that makes it work

Do these in sequence. Each document feeds the next. The skill enforces this order.

```
1. MESSAGING CANVAS      The words. Problem, empathy, answer, change, end result,
        |                tagline, elevator pitch, brand story, campaign map.
        v
2. AI MARKETING FUNNEL   The journey. Five awareness stages, what the ad and
        |                organic algorithms read, what you feed them, what you automate.
        v
3. BRAND GUIDELINES      The look and voice. Logo, color, type, layout,
        |                imagery, templates, accessibility.
        v
4. CHANNEL ASSETS        Meta ads  |  Google Ads + YouTube  |  Organic social + email
        |                Built from steps 1 to 3, so every ad says the same thing.
        v
5. GHL BUILD             Pipelines, forms, calendars, workflows, SMS (A2P 10DLC),
                         email, landing pages, Conversation AI, dashboards.
```

Why this order: ads written before the message is clear burn budget. A brand built before the message has nothing to express. A GHL build without a funnel automates the wrong steps.

---

## How the skill runs, step by step

You do not fill in templates. The assistant interviews you and writes the documents.

**Step 1. You start it.** Say something like:

> "Build my agency's marketing system."
> "Build a marketing system for my dental client."
> "Use the AI agency playbooks for a real estate team in Austin."

**Step 2. It routes you.** The assistant asks four questions:
1. Your own agency or a client business?
2. Which niche?
3. Do you already have a messaging canvas, funnel or brand guide? (Paste them to skip ahead.)
4. Which deliverables do you want? (Default: all of them.)

**Step 3. It interviews you.** Questions come in batches of 5 to 7, grouped into seven sections:

| Batch | Covers | Feeds |
|---|---|---|
| 1. The business | Offer, niche, locations, price, 90-day goal | Everything |
| 2. Customer and problem | Ideal customer, external, internal and philosophical problem, stakes, success | Messaging canvas |
| 3. Offer and guide | 3-step plan, proof, risk reversal, CTAs, lead magnet | Messaging canvas, funnel |
| 4. Brand | Logo, colors, fonts, voice, photo style | Brand guidelines |
| 5. Funnel and automation | Lead sources, speed to lead, booking, AI tools, CRM, biggest leak | AI marketing funnel, GHL build |
| 6. Channels | Budget split, ad accounts, site platform, video capacity, email and SMS status | Meta, Google, organic, email |
| 7. Compliance and build | HIPAA, housing rules, licenses, approvals, pipelines, calendars, reporting | Every playbook, GHL build |

Don't know an answer? The assistant proposes a default from the worked example and marks it `[ASSUMED]` for you to review. Say "use the example" to move fast.

**Step 4. It confirms your Brand Brief.** All answers are compiled into one brief. You approve it before any document is written.

**Step 5. It builds each document in order.** For every deliverable, the assistant:
- opens the matching playbook for your track and niche,
- keeps its structure, tables, checklists and compliance rules,
- swaps every sample detail for your business,
- applies the copy rules (short, punchy, no em dashes, no hedging),
- delivers it and asks before moving to the next one.

**Step 6. It hands off.** You get a summary of everything built, a 30-day launch checklist and the list of `[ASSUMED]` items to confirm.

---

## Install

This repo works three ways. Pick the one that fits your platform.

| Platform | Method | Effort |
|---|---|---|
| Claude (web, desktop, mobile) | Upload the skill ZIP | 2 minutes |
| Claude Code | Install the plugin from this GitHub repo | 1 command |
| ChatGPT desktop app, Codex CLI, Codex IDE | Add the skill or plugin | 1 command |
| ChatGPT web, Claude web connectors, Cursor, any MCP client | Deploy the MCP server and add it as a custom connector | 20 minutes |

### Claude (claude.ai web, desktop and mobile)

1. Download `ai-agency-playbooks-skill.zip` from the [Releases](../../releases) page, or zip the folder `plugins/ai-agency-playbooks/skills/ai-agency-playbooks` yourself. The ZIP must contain the `ai-agency-playbooks` folder at its top level, not the files inside it.
2. In Claude, turn on **Settings > Capabilities > Code execution and file creation**.
3. Go to **Customize > Skills**, upload the ZIP and switch it on.
4. Start a chat: "Build my agency's marketing system."

Team and Enterprise owners can provision the skill for the whole organization from the organization settings.

### Claude Code

```bash
/plugin install ai-agency-playbooks --marketplace RepStack-Marketing/ai-agency-playbooks
```

On older Claude Code versions, use two steps:

```bash
/plugin marketplace add RepStack-Marketing/ai-agency-playbooks
/plugin install ai-agency-playbooks@repstack-agency-playbooks
```

Then ask: "Build a marketing system for my dental client."

### ChatGPT desktop app, Codex CLI and Codex IDE extension

Option A, skill only (fastest):

```bash
git clone https://github.com/RepStack-Marketing/ai-agency-playbooks.git
mkdir -p ~/.agents/skills
cp -r ai-agency-playbooks/plugins/ai-agency-playbooks/skills/ai-agency-playbooks ~/.agents/skills/
```

Restart Codex, then type `$ai-agency-playbooks` or just describe the task.

Option B, as a plugin:

```bash
codex plugin marketplace add RepStack-Marketing/ai-agency-playbooks
```

The plugin then appears in the Plugins Directory of the ChatGPT desktop app and Codex. Workspace admins can publish it to their team from chatgpt.com/plugins.

### Any assistant, as a custom connector (MCP server)

A skill is a folder of instructions the assistant reads. A **custom connector** is a live server the assistant calls over the internet. ChatGPT web, Claude custom connectors, Cursor and other MCP clients need the connector version.

This repo includes a ready read-only MCP server in `mcp-server/` that serves every playbook.

**Run it locally:**

```bash
pip install -r mcp-server/requirements.txt
python mcp-server/server.py
# Server live at http://localhost:8000/mcp
```

**Deploy it** to any host with HTTPS (Render, Railway, Fly.io, Google Cloud Run). A Dockerfile is included:

```bash
docker build -f mcp-server/Dockerfile -t ai-agency-playbooks-mcp .
docker run -p 8000:8000 ai-agency-playbooks-mcp
```

**Connect it:**

| Client | Where |
|---|---|
| ChatGPT | chatgpt.com/plugins > Add > Create custom MCP server > paste `https://YOUR-HOST/mcp`. Plus and Pro accounts support read-only servers, which is all this server needs. Business, Enterprise and Edu admins may need to allow custom MCP servers in workspace settings. |
| Claude | Customize > Connectors > Add custom connector > paste `https://YOUR-HOST/mcp`. On Team and Enterprise plans an Owner adds it under Organization settings > Connectors. Use the standard HTTPS port: Claude does not connect to URLs with a custom port. |
| Cursor, Windsurf, others | Add a remote MCP server with the same URL |

**Tools the server exposes:**

| Tool | What it does |
|---|---|
| `start_workflow` | Returns the step-by-step workflow, index and copy rules. The assistant calls this first. |
| `get_intake_questions` | Returns the interview and the Brand Brief template |
| `list_documents` | Lists playbooks, filtered by track and niche |
| `get_document` | Returns one playbook in full |
| `search` / `fetch` | Keyword search and full-text fetch across all playbooks |

The server also ships a `build_marketing_system` prompt that starts the full guided build. Every tool is read-only.

---

## Repo structure

```
ai-agency-playbooks/
├── README.md
├── LICENSE.md
├── .claude-plugin/
│   └── marketplace.json              Claude Code marketplace catalog
├── .agents/plugins/
│   └── marketplace.json              ChatGPT and Codex marketplace catalog
├── plugins/ai-agency-playbooks/
│   ├── README.md
│   ├── .claude-plugin/plugin.json    Claude Code plugin manifest + icon.png
│   ├── plugin.json                   Portable plugin manifest (ChatGPT, Codex)
│   └── skills/ai-agency-playbooks/   THE SKILL (this folder is what you upload to Claude)
│       ├── SKILL.md                  Workflow the assistant follows
│       ├── agents/openai.yaml        ChatGPT and Codex display settings
│       ├── references/
│       │   ├── index.md              Which files to read for each track and niche
│       │   ├── intake-questions.md   The interview and Brand Brief template
│       │   ├── output-rules.md       Copy, brand, proof and attribution rules
│       │   ├── 30-day-launch.md      First-month launch mode
│       │   ├── creative-production.md  Image platform choice, video editing loop
│       │   ├── audit-log.md          Audit log, check-ins, AI memory rules
│       │   ├── agency/
│       │   │   ├── 00-messaging-canvas-template.md
│       │   │   ├── 00-ai-marketing-funnel-template.md
│       │   │   ├── general/          03 to 07
│       │   │   ├── dental/           01 to 07
│       │   │   └── realestate/       01 to 07
│       │   └── client/
│       │       ├── dental/           01, 02, 04, 05, 06
│       │       └── realestate/       01, 02, 04, 05, 06
│       └── assets/
│           ├── html/                 Original designed playbooks (open in a browser)
│           └── audit-log/            Example + Template workbooks, Code.gs
└── mcp-server/
    ├── server.py                     Remote MCP server (custom connector)
    ├── requirements.txt
    └── Dockerfile
```

---

## Updating the playbooks

Platform rules change every quarter. To update:

1. Edit the Markdown file in `references/`. Keep section numbers and headings intact.
2. If you also maintain the designed version, update the matching file in `assets/html/`.
3. Bump `version` in both `plugin.json` files and `.claude-plugin/marketplace.json`. (Same version = the current release's files are replaced. New version = a new release.)
4. Push to GitHub. The `Publish starter kit` workflow rebuilds the skill ZIP, audit log files and 30-day prompts, and publishes them as the release for the new version. Claude Code users run `/plugin marketplace update`. Codex users run `codex plugin marketplace upgrade`. Claude web users re-upload the ZIP. Redeploy the MCP server.

Each playbook ends with a Sources section linking to the official policy pages it relies on. Review those links when you update.

---

## Compliance

The playbooks carry the compliance steps that keep ad accounts and phone numbers alive:

- **Dental (health):** Meta health and wellness restrictions, Google healthcare policies, HIPAA-safe review replies, the GHL HIPAA add-on, BAAs.
- **Real estate (housing):** Meta Special Ad Category for housing, Google housing ad restrictions, fair housing language.
- **Messaging:** TCPA consent, A2P 10DLC registration, CAN-SPAM, email authentication (SPF, DKIM, DMARC).

The skill tells the assistant to keep these sections in full. This repo is guidance, not legal advice. Confirm local rules with the client's counsel.

---

## Credits

- The messaging canvas, 4 Rules of Messaging, 5 Foundational Soundbites and Campaign Map are built on the **StoryBrand framework by Donald Miller**, from the book *Building a StoryBrand 2.0*. StoryBrand is a trademark of StoryBrand. This project is **not affiliated with, endorsed by or certified by StoryBrand**.
- Awareness stages adapted from Eugene Schwartz, *Breakthrough Advertising*.
- Meta AI ad system descriptions are based on Meta's public documentation and ranking signals shared by Instagram.
- GoHighLevel and HighLevel are trademarks of HighLevel Inc. Meta, Google, YouTube, ChatGPT and Claude are trademarks of their owners. This project is independent.
- All sample businesses (Relayline AI, SmileFlow AI, ListingPilot AI, Lakeside Family Dental, Summit Key Realty) are fictional.

Built by **GHL Success Academy | RepStack**.
