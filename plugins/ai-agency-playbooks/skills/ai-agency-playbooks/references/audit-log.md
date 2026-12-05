# Campaign audit log: setup, check-ins and memory

Two workbooks ship in `assets/audit-log/`:

| File | Use |
|---|---|
| `Campaign Audit Log - Example.xlsx` | Sample data for a fictional agency (Relayline AI, owner Alex Morgan). Shows what a live log looks like. Never give it to the user as their working file |
| `Campaign Audit Log - Template.xlsx` | The blank log the user runs. One TEMPLATE tab per platform |
| `Code.gs` | Optional Google Apps Script: "Campaign Audit" menu, new campaign tabs, Meta auto-fill, urgent email alerts |

The user imports the Template into Google Sheets (File > Import) or opens it in Excel.

## Structure

| Tab | Holds |
|---|---|
| Settings | Agency name, **agency owner name**, client business, track, niche, check-in cadence, report email |
| Campaigns | One row per campaign tab: spend, results, cost per result, URGENT and Fix counts, next check-in |
| One tab per campaign | Named `Channel - Campaign name`. Rows every check-in. Formulas set Health and a Suggested to-do |
| Change Log | Every change, why, who made it, and whether it worked 3 days later |
| Learnings | Proven lessons. **This is the AI's memory** |
| Benchmarks | Thresholds behind every flag |
| TEMPLATE tabs | Meta Ads, Google Search, YouTube Ads, Instagram, Facebook, LinkedIn, TikTok, YouTube Organic, Email, SMS |

### Metrics tracked per platform

| Platform | Inputs | Calculated |
|---|---|---|
| Meta Ads | Spend, impressions, reach, link clicks, 3-sec views, ThruPlays, leads, booked calls, platform issue | Frequency, CTR, CPC, CPM, hook rate, hold rate, lead conversion, CPL, booked rate, cost per booked call |
| Google Search | Cost, impressions, clicks, conversions, booked calls, impression share, share lost to budget and rank, Quality Score, issue | CTR, CPC, conversion rate, CPA, booked rate |
| YouTube Ads | Cost, impressions, views, 25% and 100% watched, clicks, conversions, booked calls, issue | View rate, CPV, retention, completion, CTR, CPA |
| Organic (5 platforms) | Format, pillar, hook, reach, views, watch time, length, likes, comments, shares, saves, profile visits, follows, DMs, issue | Engagement rate, watch %, sends per 1,000, leads per 1,000 |
| Email | Sent, delivered, opens, clicks, replies, unsubscribes, bounces, spam complaints, bookings, issue | Delivery, open, click, click-to-open, reply, unsubscribe, bounce, spam and booking rates |
| SMS | Sent, delivered, failed, replies, clicks, opt-outs, bookings, carrier issue | Delivery, reply, click, opt-out and booking rates |

### Health levels

| Level | Meaning | Response time |
|---|---|---|
| **Urgent** | Money burning or an account at risk: 3x target spent with zero results, cost over 2x target, CTR collapse, rejected ad, restricted account, spam rate 0.3%+, opt-outs 3%+, carrier filtering | Within 24 hours. Raise it at the top of every reply until it is fixed |
| Fix | Over 1.5x target or a key metric failing | Before the next check-in |
| Watch | Slightly above target | Recheck in 3 days |
| Learning | Under 3x target spend | Do not touch |
| On track | At or under target | No change |
| Winner | Organic post with high reach and engagement | Repurpose as a paid ad |

## Setup (during the 30-day launch or the first campaign)

1. Ask for the agency owner's name if you do not have it. Put it in Settings. Never leave a name from the example in the user's file.
2. Fill Settings: agency, client (blank for their own agency), track, niche, cadence, report email.
3. For each campaign, duplicate the matching TEMPLATE tab, rename it `Channel - Campaign name`, fill row 5 (campaign, objective, offer, start date, budget, target cost).
4. Type each tab name in column A of the Campaigns tab.
5. If the user has a Google Sheets connector, create the sheet in their Drive and fill it for them. Otherwise send the Template and the exact values to type.

## The check-in procedure ("Run my 3-day check-in")

1. **Read memory first.** Read the Learnings tab and the last 10 rows of the Change Log. Apply what they say.
2. **Get the numbers.**
   - Connectors available (Meta Ads, Google Ads, GHL, Google Sheets): pull the last 3 days per ad set, ad group, post, email or text and write one row each.
   - No connectors: ask the user to paste or screenshot the numbers, then write the rows.
   - Set Data source to where the numbers came from.
3. **Read the flags.** Use the Health and Suggested to-do the sheet calculates. Do not override the formulas. Add your context in AI notes.
4. **Report in this order:**
   1. URGENT items, each with the exact fix.
   2. Fix items.
   3. Winners to scale or repurpose.
   4. Everything else in one line.
5. **Get approval** for each change. Log approved changes in the Change Log: date, tab, unit, change, the metric that triggered it, who made it (owner name or AI), the metric watched, whether lower is better, the before value.
6. **Close the loop.** At the next check-in, fill "After" for every Pending change.
7. **Write learnings.** When a change improves its metric, or a pattern holds across two or more check-ins, add one line to Learnings: category, what we learned, evidence, confidence, use next time.

## Memory rules

- Read Learnings before writing any new campaign, hook bank, creative or check-in report.
- Prefer hooks, angles, formats and audiences with High-confidence learnings. Avoid what Learnings says failed.
- Keep one audit log per agency or client. Every campaign gets its own tab, run the same way.
- When the user starts a new conversation without the sheet, ask them to share or connect it before planning new campaigns.
