# Creative production: images and video

## Images: always ask first

Before you write any image prompt or generate any ad creative, ask:

> "Which platform do you want to use for the ad images? Here's what each one is best at:"

| Platform | Best for | Watch out for |
|---|---|---|
| ChatGPT Images (GPT Image 2) | Best all-rounder. Strong at layouts and readable text. Edit by chatting | Paid plans get more generations |
| Google Gemini (Nano Banana Pro, Nano Banana 2) | Photo-real scenes, lighting, keeping the same product or person consistent across a set. Generous free tier | Fine text can still slip, so add headlines in Canva |
| Ideogram 4 | Statics where the headline is part of the image | Less photo-real than the two above |
| Canva (AI + brand kit) | Final assembly: exact logo, brand fonts, colors, and resizing to every placement | Its own generator is weaker than the specialists |
| Midjourney | Striking, art-directed looks | Weak at text. Do not use for headline images |
| Higgsfield | Turning a still into a short motion ad | Built for video more than statics |

**Recommendation to give:** generate the base image in ChatGPT Images or Gemini with no text in it, then add the headline, logo and CTA in Canva with the brand fonts. Text stays exact and on brand, and one image resizes to every placement.

### Check the connection

1. Check whether the chosen platform is available in this conversation (a connector, an app or a built-in image tool).
2. If it is not connected, tell the user how to connect it, then wait:
   - Claude: Customize > Connectors, search the platform (for example Canva or Higgsfield), connect, then come back.
   - ChatGPT: image generation is built in. For Canva and other apps, connect them from the Apps or Plugins page.
   - Gemini, Ideogram or Midjourney with no connector: you write the prompts, the user pastes them into the platform and uploads the results.
3. Never skip the question. Never pick a platform for the user without asking.

### What to deliver per static ad

| Field | Content |
|---|---|
| Placement and size | Feed 1080x1350 (4:5), Stories and Reels 1080x1920 (9:16), square 1080x1080 |
| Hook | The headline that goes on the image (in Canva) |
| Image prompt | Subject, setting, lighting, camera angle, mood, brand colors, "no text in image" |
| Layout | Where the headline, logo and CTA sit. Keep the top 14% and bottom 35% of 9:16 clear of text for platform UI |
| Primary text, headline, CTA button | The ad copy |
| Compliance check | Dental: no before-and-after promises, no patient details. Real estate: no protected-class language. Meta: no "you" statements about personal attributes |

## Video: the filming-day loop

Every video asset in the 30-day calendar carries a hook and a script. On the day a video ad or Reel is scheduled, open with:

> "Filming day: your [Meta ad / Reel] runs with this hook: '[hook]'. Have you recorded it? Upload the raw clip and I'll cut it into a short-form ad and a Reel."

When the user uploads a clip:
1. Trim dead air and the first second before they speak. The hook must start at 0:00.
2. Make a 9:16 version for Reels, TikTok and Shorts, plus 4:5 for the Meta feed.
3. Burn in captions and put the hook as on-screen text in the first 3 seconds.
4. Keep ads under 30 seconds and show the result by second 5.
5. Add an end card with the CTA and logo.
6. Deliver the files and log the asset in the matching campaign tab.

In Claude with code execution you can edit the clip directly (ffmpeg: trim, crop, captions, end card). Where you cannot edit video, give an exact cut list with timestamps and recommend an editor: CapCut (fastest for captions and Reels), Descript (edit by editing the transcript) or Canva (brand templates).

If the user does not want to film, offer AI video: animate the best static in Higgsfield or another image-to-video tool, using the same "ask the platform, check the connection" steps as images.
