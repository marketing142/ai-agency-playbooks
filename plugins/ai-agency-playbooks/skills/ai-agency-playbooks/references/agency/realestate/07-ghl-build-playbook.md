Real Estate Playbook

# GHL BUILD PLAYBOOK

Pipelines, forms, calendars, automations, SMS, email, pages: one system, lead to revenue

AI & Automation Agency for Real Estate

**Who this is for** Agencies installing GHL for US agents, teams and brokerages that buy online leads.

**Main call to action** A free Lead Response Audit, booked from the funnel or the AI agent

Capture Forms, calendars, calls

Pipeline Contact + opportunity

Automate Workflows, SMS, email

AI agents Reply, qualify, book

Revenue Show, win, review

1

## System map and 7-day build plan

GHL is one connected system. A lead enters, becomes a contact and an opportunity, gets an instant reply, books, shows and turns into revenue and a review. This playbook builds that system for a real estate team, in the order that avoids rework.

**Lead sources** Ads, organic, calls, portals, chat

*→*

**Capture** Forms, surveys, calendars, missed calls

*→*

**CRM** Contact + opportunity in the pipeline

*→*

**Automate** Workflows, SMS, email, AI agents

*→*

**Convert** Booked, showed, booked

*→*

**Grow** Reviews, reactivation, referrals

### 7-day build plan

| Day | Build | Done when |
| --- | --- | --- |
| 1 | Sub-account, business profile, users, phone number, A2P 10DLC submitted, email sending domain | Trust Center shows Brand submitted; domain verified |
| 2 | Custom fields, custom values, tags, pipelines | Test contact moves through every stage |
| 3 | Forms, surveys, calendars | Test booking lands on the right calendar with reminders |
| 4 | Workflows: speed to lead, missed call, reminders, no-show | Every workflow tested with a real phone |
| 5 | Landing page and thank-you page; tracking pixels; domain | Page loads under 3 seconds on mobile; pixel fires once |
| 6 | Conversation AI and Voice AI | 20 test conversations reviewed |
| 7 | Dashboard, QA checklist, snapshot saved, client training | Client signs off on the go-live checklist |

Start A2P 10DLC registration on day 1. Carrier review takes days, and US texting from unregistered numbers is blocked.

2

## Account foundation: fields, values, tags

### Account settings checklist

- Business profile: legal name, address, time zone, hours (drives reminders and AI answers)
- Users with the least access they need; MFA on for every user
- Phone number on LC Phone; call forwarding and voicemail set
- Email: LC Email with a dedicated sending domain
- Custom values for anything reused: booking link, address, review link, forms link
- Business hours and holidays set so after-hours workflows fire correctly

### Custom fields

| Field | Type | Why |
| --- | --- | --- |
| Lead type | Dropdown: buyer, seller, both, renter | Routes to the right agent and script |
| Timeline | Dropdown: 0-30, 30-90, 90+ days | Hot vs. nurture |
| Price range | Dropdown | Agent matching |
| Pre-approved | Yes / No / Not sure | Lender referral |
| Areas of interest | Multi-select | Listing alerts |
| Lead source | Hidden field from UTM or portal | Attribution and ROI by source |

Group fields in folders (Qualification, Attribution, Ops). Create fields before building forms so forms map to them.

### Tag naming convention

| Prefix | Use | Examples |
| --- | --- | --- |
| src: | Where the lead came from | src:fb-ads, src:google-lsa, src:organic-ig |
| int: | What they want | int:buyer |
| status: | Lifecycle state | status:hot, status:nurture, status:dnd |
| wf: | Workflow control | wf:no-show, wf:reactivation-sent |
| ai: | AI agent state | ai:handoff, ai:booked |

Tags trigger and filter workflows; fields store data. If you need to report on it, use a field. If it starts or stops automation, use a tag.

### Smart lists to create

- Hot leads not contacted in 24 hours
- Booked this week
- No-shows last 30 days
- No activity 180+ days (reactivation)
- DND / opted out (never message)

3

## Pipelines

A pipeline shows where every deal stands. Each stage is a point where something happens, and each move can start automation.

### Client pipeline: buyer and seller leads

**New lead** Portal, ad, sign call or site lead

**Engaged** Two-way conversation

**Appointment set** Buyer consult or listing appointment booked

**Met** Appointment held

**Active client** Buyer agreement or listing agreement signed

**Under contract** Offer accepted

**Closed** Deal closed

**Long-term nurture** Timeline over 90 days

| Stage | Enters when | Automation on entry |
| --- | --- | --- |
| New lead | Portal, ad, sign call or site lead | Text and call within 60 seconds; AI qualifies |
| Engaged | Two-way conversation | Ask timeline, price range, financing |
| Appointment set | Buyer consult or listing appointment booked | Confirmation + reminders |
| Met | Appointment held | Agent logs outcome |
| Active client | Buyer agreement or listing agreement signed | Client updates workflow |
| Under contract | Offer accepted | Transaction milestones |
| Closed | Deal closed | Review request + past-client nurture |
| Long-term nurture | Timeline over 90 days | Monthly market email; check-in every 30 days |

### Your agency sales pipeline

**New lead** Form, ad, DM or call came in

**Contacted** Two-way conversation started

**Audit booked** Calendar booking confirmed

**Audit done** Showed and got the audit

**Proposal sent** Price and scope sent

**Won** Signed and paid

**Lost** No, not now, or no-show x2

| Stage | Enters when | Automation on entry |
| --- | --- | --- |
| New lead | Form, ad, DM or call came in | Speed-to-lead workflow fires |
| Contacted | Two-way conversation started | Stop the follow-up sequence |
| Audit booked | Calendar booking confirmed | Reminders + pre-call video |
| Audit done | Showed and got the audit | Proposal task for the owner |
| Proposal sent | Price and scope sent | Proposal follow-up: day 1, 3, 7 |
| Won | Signed and paid | Onboarding workflow + snapshot install |
| Lost | No, not now, or no-show x2 | Lost reason required; 90-day nurture |

### Pipeline rules

- 5 to 8 stages. More stages means more stale cards.
- Every stage has an owner and a next action.
- Opportunity value filled in so the dashboard shows pipeline value.
- Lost reason is required; review lost reasons monthly.
- Use the "Opportunity status changed" and "Pipeline stage changed" triggers instead of manual follow-up.
- Separate pipelines for separate sales motions (new leads vs. reactivation vs. referrals), not for each lead source.

4

## Forms and surveys

### Form vs. survey

| Use | When |
| --- | --- |
| Form | Short capture: 3 to 5 fields, one screen. Lead magnets, contact page, ad landing page. |
| Survey | Multi-step qualification with logic: skip questions, disqualify, route to different calendars. |
| Calendar booking form | Fields asked at booking; keep to 2 or 3 extra questions |
| Facebook / Google lead form | Sync into GHL with the native integration; map every question to a custom field |

### Build rules

- Map every field to a custom field. Unmapped answers are lost for automation.
- Hidden fields capture utm\_source, utm\_campaign, gclid and fbclid for attribution.
- Phone field validated; email optional on mobile-first pages.
- Redirect to a thank-you page with the calendar embedded: booking rate jumps when the next step is right there.
- Every form triggers a workflow. A form without a workflow is a dead end.

### A2P-ready form example

**Get my Lead Response Audit** First nameMobile phoneEmailLead typeSelect

I agree to receive marketing text messages from [Team Name] at the number provided. Message frequency varies. Message and data rates may apply. Reply HELP for help, STOP to opt out. Privacy Policy · Terms

I agree to receive appointment reminders and account notifications by text. Reply STOP to opt out.

*Submit*

### SMS consent rules for A2P approval

- Two separate checkboxes: marketing and non-marketing (reminders, notifications).
- Both unchecked by default and optional; the form must submit without them.
- Consent text names the business, the message type, frequency, rates, HELP and STOP.
- Links to a public Privacy Policy and Terms of Service that say mobile numbers are not shared or sold.
- HighLevel now reviews your form and policies with AI before you submit ([HighLevel](https://gohighlevelassist.freshdesk.com/support/solutions/articles/155000007604-ai-powered-a2p-compliance-validation)); fix every flag before submission.

The consent text above is an example. Use the wording HighLevel and your carrier review require, and have counsel review it for your client.

5

## Calendars

| Calendar type | What it does | Best for |
| --- | --- | --- |
| Personal | One team member, one booking link | Solo owner, doctor or agent |
| Round Robin | Distributes bookings across a team, by availability or equal distribution | Sales teams, multi-provider offices |
| Collective | Needs several team members free at the same time | Two-person consults |
| Class | One host, many attendees, seat limits | Workshops, webinars, seminars |
| Service | Multiple services with their own durations and staff | Clinics and multi-service businesses |

HighLevel added the Personal type for one-on-one bookings; it has the same features as Round Robin, limited to one team member ([HighLevel](https://gohighlevelassist.freshdesk.com/support/solutions/articles/155000005153-how-to-set-up-a-personal-booking-calendar-with-highlevel)). Round Robin can optimize for availability or for equal distribution ([distribution logic](https://actionera.freshdesk.com/support/solutions/articles/69000865069-appointment-distribution-logic-for-round-robin-calendars)).

### Calendars for a real estate team

| Calendar | Type | Why |
| --- | --- | --- |
| Buyer consult | Round Robin | Distributes buyer leads across agents |
| Listing appointment | Personal | Listing agent; longer slot and travel buffer |
| Showing request | Round Robin | Showing agents; address collected at booking |
| Agency audit | Personal | Your audit calls with team leads |

### Settings that protect show rate

| Setting | Recommended start | Why |
| --- | --- | --- |
| Slot duration and interval | Match the real appointment; 15 or 30 minute interval | No awkward gaps |
| Buffer before and after | 10 to 15 minutes | Room to prepare and run late |
| Minimum scheduling notice | 2 to 4 hours (0 for emergency calendars) | Avoids surprise bookings |
| Date range | Next 14 days | Close dates show more often |
| Max bookings per day | Set per provider | Protects production time |
| Confirmation | Auto-confirm, then workflow reminders | Fewer manual steps |
| Sync | Google or Outlook two-way sync for every user | No double booking |

### Reminder cadence

- Instant confirmation by text and email with calendar invite
- 24 hours before: text with confirm or reschedule
- 2 hours before: short text with address or meeting link
- No-show: text 15 minutes after start with rebook link

Turn off the calendar's built-in notifications if you send reminders from workflows, or contacts get duplicates.

6

## Automations and workflows

Workflows are the engine. Build these first; they cover most of the revenue a CRM install creates.

| Workflow | Trigger | Actions | Goal |
| --- | --- | --- | --- |
| Speed to lead | Portal lead, Facebook lead form, site form or sign call | Text and email in 60 seconds, AI qualifies timeline and price, round robin assigns agent, call task | First reply under 60 seconds |
| Missed call text back | Inbound call missed, busy or no answer | Text: "Sorry I missed you, are you calling about a home?"; notify agent | Every missed call answered by text |
| Appointment confirmation and reminders | Appointment booked | Confirm; remind 24 hours and 2 hours before with address or meeting link | Show rate up |
| Long-term nurture | Timeline 90+ days | Monthly market update email, check-in text every 30 days, listing alerts | Stay top of mind |
| New listing / price drop alerts | Tag matches area and price range | Email and text with the listing link | Re-engage buyers |
| Under contract milestones | Opportunity moved to Under contract | Inspection, appraisal, closing reminders to client and agent | Fewer missed deadlines |
| Past client and review | Opportunity Closed | Review request at day 3; home anniversary text yearly; referral ask at 6 months | Referrals and reviews |
| Agent accountability | Lead not contacted in 5 minutes | Reassign via round robin and alert team lead | No lead left behind |

### Speed-to-lead flow

**Trigger** Form or lead ad

*→*

**0 sec** Create opportunity; assign owner

*→*

**30-60 sec** Text from owner's name

*→*

**2 min** Email + call task

*→*

**If reply** AI or human takes over; stop sequence

*→*

**No reply** Day 1, 2, 4, 7 touches, then nurture

### Missed call text back

Two ways to build it: the native setting under Phone System > Voice > Voicemail & Missed Call Text Back, or a workflow with a call status trigger. The native feature texts every missed call, even repeated calls in a short window ([HighLevel](https://help.gohighlevel.com/support/solutions/articles/48001239140-where-and-how-to-configure-the-missed-call-text-back-feature)). Use the workflow when you need tags, after-hours versions or routing, and turn the native one off so callers do not get two texts.

### Build rules

- Name workflows "[Area] Purpose v1", for example "[Leads] Speed to lead v2". Keep them in folders.
- Add goal events ("Contact replied", "Appointment booked") so contacts leave sequences once they act.
- Set "Allow re-entry" deliberately; off for sequences, on for alerts.
- Respect quiet hours with wait steps or time windows: no marketing texts at night.
- Test every workflow with your own phone and email before go-live, then check the execution log.
- One workflow per job. Huge all-in-one workflows break silently.

7

## SMS and A2P 10DLC

### Step 1: Register A2P 10DLC

1. Go to **Settings > Phone System > Trust Center**  and start A2P registration.
2. Brand: legal business name, EIN, address and website exactly as registered with the IRS. Sole Proprietor brand only for businesses without an EIN.
3. Campaign: pick the use case (Marketing, Mixed, or Customer Care), write a clear description, add 2 to 5 sample messages with the business name and STOP language.
4. Opt-in: give the live form URL (or a hosted screenshot) with the unchecked consent checkboxes from section 4.
5. Wait for carrier approval; fix and resubmit any rejection reason exactly as stated.

HighLevel walks through brand and campaign setup and rejection fixes in its Trust Center guides ([A2P overview](https://help.gohighlevel.com/support/solutions/articles/155000002380-what-is-a2p-10-dlc-brand-and-campaign-registration), [campaign registration](https://help.gohighlevel.com/support/solutions/articles/155000004539-a2p-campaign-registration-step-by-step-guide), [approval best practices](https://help.gohighlevel.com/support/solutions/articles/48001229784-a2p-10dlc-campaign-approval-best-prac)). Registration and carrier fees pass through LC Phone.

### Step 2: Consent and timing rules

| Rule | What to do |
| --- | --- |
| Consent | Marketing texts need prior express written consent. The FCC one-to-one consent rule was vacated by the Eleventh Circuit in January 2025, but the existing written-consent standard still applies. |
| Opt-out | Honor STOP, END, CANCEL, UNSUBSCRIBE and QUIT right away; GHL sets DND automatically. Never text a DND contact. |
| Quiet hours | Federal telemarketing rules bar calls and texts before 8 a.m. or after 9 p.m. recipient local time; some states are stricter (for example 8 a.m. to 8 p.m.). Schedule marketing texts 9 a.m. to 7 p.m. |
| Identify yourself | Business name in the first message of every conversation. |
| Content | No URL shorteners like bit.ly (carriers filter them), no all caps, no SHAFT content (sex, hate, alcohol, firearms, tobacco). |

Sources: [Morrison Foerster on the Eleventh Circuit ruling](https://www.mofo.com/resources/insights/250130-eleventh-circuit-vacates-fcc-s-tcpa-one-to-one-consent-rule), [Foley on what still applies](https://www.foley.com/insights/publications/2025/01/federal-communications-commissions-one-one-consent-rule/), [47 CFR 64.1200](https://www.law.cornell.edu/cfr/text/47/64.1200).

### Step 3: Message templates

Speed to lead · 224 characters

> Hi {{contact.first\_name}}, {{user.first\_name}} here with {{location.name}}. Saw you were looking at homes in {{contact.areas\_of\_interest}}. Are you hoping to move in the next 3 months or just browsing? Reply STOP to opt out.

Missed call · 108 characters

> Sorry I missed your call! Are you asking about a specific home? Text me the address and I will send details.

Reminder · 137 characters

> Reminder: we are meeting tomorrow at {{appointment.start\_time}}. Address: {{appointment.address}}. Reply C to confirm or R to reschedule.

- Under 160 characters where possible; longer messages bill as multiple segments.
- Send from a person's name, not "the team".
- One question per text. Questions get replies; replies improve deliverability.
- Use custom values for links so you change them once.

This is a summary for marketers, not legal advice. Texting law changes; confirm with counsel, especially for state rules.

8

## Email in GHL

GHL email covers two jobs: transactional messages (confirmations, reminders, receipts) and marketing (newsletters, nurture). Both send best from a dedicated domain on LC Email.

1. Set up a dedicated sending subdomain under **Settings > Email Services > Dedicated Domain**  ([HighLevel](https://help.gohighlevel.com/support/solutions/articles/48001226115)).
2. Add SPF, DKIM and the MX records GHL shows; add DMARC yourself on the root domain.
3. Warm up the domain before sending to the full list ([HighLevel warm-up guide](https://gohighlevelassist.freshdesk.com/support/solutions/articles/155000001021-email-sending-guide-email-best-practices-email-warm-up)).
4. Build templates in the email builder: one header with logo, one column, one button, footer with address and unsubscribe.
5. Use workflows for sequences and Marketing > Emails for one-off campaigns with A/B testing.

| Email | Trigger | Send |
| --- | --- | --- |
| Confirmation | Appointment booked | Instantly, with calendar invite |
| Reminder | Appointment booked | 24 hours before |
| Welcome / nurture | Opt-in form | Day 0, 2, 4, 7, 10 |
| Review request | Job won or visit completed | Same day |
| Newsletter | Campaign | Weekly or monthly |
| Reactivation | No activity 180 days | One email, then sunset |

Commercial email must follow CAN-SPAM: accurate headers, honest subject, postal address and a working opt-out ([FTC guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)).

Full domain setup, warm-up schedule and A/B testing live in the Email section of the Organic Playbook.

9

## Landing pages and funnels

### Landing page wireframe

**ListingPilot AI** Get my Lead Response Audit

#### The first agent to reply wins the client.

AI replies to every new lead in 60 seconds, qualifies them and books the appointment on your calendar.

Get my Lead Response Audit★★★★★ Proof bar: logos, review count, result

Problem
What it costs themHow it works
3 stepsProof
Case study, video

Offer
What they get freeFAQ
5 objectionsFinal CTA
Form or calendar

### Section order

1. Hero: outcome headline, one-line subhead, one button, proof bar
2. Problem: the cost of doing nothing, in numbers
3. How it works: 3 steps
4. Proof: case study, video testimonial, reviews
5. Offer: what the free audit includes
6. FAQ: top 5 objections
7. Final call to action: form or embedded calendar

### Funnel steps

**Ad or post** One promise

*→*

**Landing page** Form: name, phone, email

*→*

**Thank-you page** Calendar embedded + 60-second video

*→*

**Confirmation page** What happens next + add to calendar

### Build checklist

- Custom domain or subdomain connected under Settings > Domains, with SSL active
- Mobile first: test on a phone before desktop
- Page loads under 3 seconds; compress images to WebP under 200 KB
- Meta pixel and Conversions API, Google tag and GA4 installed once (see the Meta and Google playbooks)
- UTM parameters passed into hidden form fields
- One goal per page; remove the menu on ad landing pages
- Privacy Policy and Terms linked in the footer (needed for A2P)
- Chat widget with Conversation AI on the page

Use GHL Funnels for ad and offer pages, and GHL Websites for the full multi-page site. Both use the same builder and forms.

10

## Conversation AI and Voice AI

| Agent | What it does | Where |
| --- | --- | --- |
| Conversation AI | Replies on SMS, web chat, Facebook, Instagram, WhatsApp; answers questions, qualifies and books | AI Agents > Conversation AI |
| Voice AI | Answers inbound calls, qualifies, books on the calendar, transfers to staff | AI Agents > Voice AI |
| Workflow AI actions | Classify replies, summarize calls, draft follow-ups inside workflows | Automations > Workflows |

Conversation AI is managed from the AI Agents area, with bot training, goals, instructions and logs ([HighLevel](https://help.gohighlevel.com/support/solutions/articles/155000001335-conversation-ai-bot-explained)). Voice AI works only on LC Phone or Twilio numbers ([HighLevel](https://help.gohighlevel.com/support/solutions/articles/155000003911-voice-ai-agents-overview)).

### Agent script outline for a real estate team

1. Greet, ask if they are buying, selling or both
2. Ask timeline, area, price range and pre-approval
3. Hot (0 to 90 days): book the consult with the round robin calendar
4. Nurture (90+ days): tag, add to long-term nurture, set a follow-up task
5. Never comment on neighborhood demographics, schools quality or safety; stick to listing facts (fair housing)

### Guardrails

- Train on a knowledge base you control: services, hours, prices you are allowed to share, policies, FAQs.
- Set a handoff rule and a human owner for every handoff.
- Start in suggestive mode (AI drafts, human sends) for the first week, then switch to auto-pilot.
- Review 20 conversations a week; add missing answers to the knowledge base.
- Disclose the agent is AI when asked; never let it pretend to be a named human.

11

## Dashboards and KPIs

### Dashboard widgets

- New leads by source (this week vs. last)
- Speed to lead: median minutes to first reply
- Appointments booked, showed, no-show
- Pipeline value by stage
- Won revenue and close rate
- Missed calls and how many got a text back
- AI agent: conversations, bookings, handoffs

### CRM KPIs and how to read them

| KPI | Formula | Practitioner target | If it is off |
| --- | --- | --- | --- |
| Speed to lead | Time from lead to first reply | Under 60 seconds automated; under 5 minutes human call | Check the workflow trigger and staff alerts |
| Contact rate | Leads with a two-way conversation ÷ leads | 60%+ | Better first text, call faster, add AI |
| Booking rate | Booked ÷ contacted | 30% to 50% | Offer fewer, closer slots; embed the calendar |
| Show rate | Showed ÷ booked | 70% to 85% | Add the 2-hour reminder; confirm by reply |
| Close rate | Won ÷ showed | Varies by niche; track the trend | Sales process and follow-up |
| Cost per booked appointment | Ad spend ÷ booked | Set from customer value | Fix booking rate before raising spend |
| Missed-call recovery | Missed calls that replied to the text ÷ missed calls | 25%+ | Shorter, friendlier text; add booking link |
| AI containment | Conversations resolved or booked by AI ÷ AI conversations | 60%+ | Expand the knowledge base |
| Reactivation rate | Old leads who booked ÷ leads messaged | 5% to 15% | Stronger offer; better list hygiene |

Targets are practitioner starting points. Set the client's baseline in week 1 and report change, not industry averages.

12

## Snapshots and go-live QA

### Save the build as a snapshot

1. Build in a template sub-account with placeholder custom values (business name, booking link, review link).
2. Agency view > Snapshots > create a snapshot from the template sub-account.
3. Load the snapshot into each new client sub-account; replace custom values, connect phone, domain and calendars.
4. Version the snapshot (v1.0, v1.1) and keep a change log.

### Go-live QA checklist

- A2P approved; test text delivered to two carriers
- Email domain verified; test email lands in inbox at Gmail and Outlook
- Every form submits and maps fields; hidden UTM fields filled
- Every calendar books, syncs and sends one confirmation (not two)
- Speed-to-lead text arrives in under 60 seconds
- Missed call text arrives once
- Pipeline stages move with automation
- AI agent tested with 20 real questions, including off-topic and angry ones
- Pixel and conversions fire once per event
- Dashboard shows the test data
- Client staff trained on the mobile app and conversations inbox

13

## Compliance

- SMS: A2P 10DLC registered, written consent for marketing texts, STOP honored, quiet hours respected (section 7).
- Email: CAN-SPAM footer and working unsubscribe (section 8).
- Calls: Voice AI and outbound calling follow TCPA consent rules; record calls only where consent laws allow.
- Data: least-privilege user roles, MFA on, export and delete on request.
- Landing pages and ads for housing carry the Equal Housing Opportunity logo and the brokerage name (see the Brand Guidelines playbook).
- AI agents and nurture copy never steer: no comments on neighborhood demographics, schools quality or safety.
- Portal and IDX data stay within the portal and MLS display rules.

This summary is for marketers, not legal advice.

14

## HighLevel MCP and Claude

HighLevel runs an official MCP server, so Claude can read and act on GHL data: contacts, conversations, calendars, opportunities and more ([HighLevel MCP server](https://help.gohighlevel.com/support/solutions/articles/155000007981-highlevel-mcp-server-connect-ai-agents-to-highlevel-tools)). Claude connects through HighLevel's connector with OAuth; other clients use a Private Integration Token with scopes ([setup guide](https://help.gohighlevel.com/en/support/solutions/articles/155000005741)).

### Prompts to try

| Job | Prompt |
| --- | --- |
| Pipeline review | "List opportunities stuck in the same stage for 7+ days, with owner and last activity." |
| Speed audit | "For leads created last week, how long did the first reply take? Show the slowest 10." |
| No-show recovery | "Find no-shows from the last 14 days without a rebooked appointment and draft a rebook text for each." |
| Calendar check | "Show tomorrow's appointments and flag any without a confirmation reply." |
| Client report | "Summarize this month: new leads by source, booked, showed, won, and pipeline value." |

### Guardrails

- Read-only scopes first; add write scopes once the team trusts the results.
- Never let an AI client bulk-message contacts without a human approving the list and copy.
- Use one token per client sub-account; revoke tokens when a client leaves.

S

## Sources

HighLevel ships changes weekly. Recheck the help center before each new client build.

### HighLevel official

- [A2P 10DLC: brand and campaign registration](https://help.gohighlevel.com/support/solutions/articles/155000002380-what-is-a2p-10-dlc-brand-and-campaign-registration)
- [A2P campaign registration guide](https://help.gohighlevel.com/support/solutions/articles/155000004539-a2p-campaign-registration-step-by-step-guide)
- [A2P campaign approval best practices](https://help.gohighlevel.com/support/solutions/articles/48001229784-a2p-10dlc-campaign-approval-best-prac)
- [AI-powered A2P compliance validation](https://gohighlevelassist.freshdesk.com/support/solutions/articles/155000007604-ai-powered-a2p-compliance-validation)
- [Missed call text back](https://help.gohighlevel.com/support/solutions/articles/48001239140-where-and-how-to-configure-the-missed-call-text-back-feature)
- [Personal booking calendar](https://gohighlevelassist.freshdesk.com/support/solutions/articles/155000005153-how-to-set-up-a-personal-booking-calendar-with-highlevel)
- [Class booking calendar](https://help.gohighlevel.com/support/solutions/articles/155000003554-how-to-create-a-class-booking-calendar-seats-capacity-availability-explained)
- [Round Robin distribution logic](https://actionera.freshdesk.com/support/solutions/articles/69000865069-appointment-distribution-logic-for-round-robin-calendars)
- [Conversation AI explained](https://help.gohighlevel.com/support/solutions/articles/155000001335-conversation-ai-bot-explained)
- [Voice AI overview](https://help.gohighlevel.com/support/solutions/articles/155000003911-voice-ai-agents-overview)
- [Dedicated email sending domains](https://help.gohighlevel.com/support/solutions/articles/48001226115)
- [Email best practices and warm-up](https://gohighlevelassist.freshdesk.com/support/solutions/articles/155000001021-email-sending-guide-email-best-practices-email-warm-up)
- [HIPAA compliance with HighLevel](https://help.gohighlevel.com/en/support/solutions/articles/48000983084)
- [HighLevel MCP server](https://help.gohighlevel.com/support/solutions/articles/155000007981-highlevel-mcp-server-connect-ai-agents-to-highlevel-tools)
- [MCP setup guide](https://help.gohighlevel.com/en/support/solutions/articles/155000005741)

### Law and compliance

- [Eleventh Circuit vacates one-to-one consent (Morrison Foerster)](https://www.mofo.com/resources/insights/250130-eleventh-circuit-vacates-fcc-s-tcpa-one-to-one-consent-rule)
- [One-to-one consent vacated (Foley)](https://www.foley.com/insights/publications/2025/01/federal-communications-commissions-one-one-consent-rule/)
- [47 CFR 64.1200 (TCPA rules)](https://www.law.cornell.edu/cfr/text/47/64.1200)
- [FTC CAN-SPAM compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)

Built by RepStack for AI & automation agencies. Example brand names (ListingPilot AI), message templates and targets are illustrations; replace them with your own. GHL menus change often; paths are as of December 2026. Not legal advice.
