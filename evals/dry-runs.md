# Dry runs (simulated non-coder users)

Two intake walk-throughs run against v1.0.0 while it was being written, with the gaps they exposed and the fixes made.
Use them as examples of expected behaviour.

## 1. New build, Bangla, Guided

**User:** আমার টিউশন সেন্টারের জন্য একটা অ্যাপ আছে, ওটার একটা ওয়েবসাইট বানাও।

**Agent (round 1):**
> বুঝলাম: টিউশন সেন্টার চালানোর জন্য একটা অ্যাপ (ছাত্র, ক্লাস, ফি-এর হিসাব?)। ভুল হলে বলবেন।
> তিনটা ছোট প্রশ্ন ("তুমি ঠিক করো" লিখলেও হবে):
> 1. অ্যাপের নাম কী, আর এটা কি এখন চালু, বেটা, নাকি এখনো লঞ্চ হয়নি? *(এটা দিয়েই মূল বাটন আর দাম দেখানো হবে কিনা ঠিক হবে)*
> 2. ভিজিটর মূলত কী করুক? **১) ফ্রি তে শুরু · ২) ডেমো বুক · ৩) ওয়েটলিস্ট** · তুমি ঠিক করো
> 3. কতগুলো প্রশ্ন করব? **১) অল্প · ২) দরকারি, ২–৩ ধাপে (সাজেশন) · ৩) বিস্তারিত**

**User:** নাম পড়াশোনা, চালু আছে। বাকিটা তুমি ঠিক করো।

**Agent:** treats "বাকিটা তুমি ঠিক করো" as You decide for Q2 and Q3 → Guided level, main action "Start free" (live product,
assumed free trial, which it asks to confirm because a free trial is a *fact*), round 2: sites you like · logo/colours · pages proposal.

**Gaps found → fixed**
- The question bank had no *stage* question, but the defaults depend on stage → M1 now asks name + stage; "you decide" = not launched (safest).
- The handover didn't tell a non-coder **how to open** the result → SKILL.md Step 7 now says "how to see it".
- No logo → no favicon/OG image → `a11y-perf-seo.md` now says to make temporary ones from a text wordmark.
- "Free trial" looked like a choice but is a fact → covered by the facts rule; the agent asks.

## 2. Redesign, English, only a link

**User:** Can you redesign my site? https://example-saas.com. It looks dated. I don't code.

**Agent:** runs `audit-site.mjs` (read-only), screenshots the current site, then:
> I looked at your site: 6 pages, a contact form that sends to Formspree, Google Analytics, and no phone layout issues,
> but the homepage doesn't show the product. I'll only read your live site and work on a separate copy.
> 1. Where was the site made? **1) A builder like Wix / Webflow / WordPress / Framer · 2) Custom code (I can share the files) · 3) Not sure**
> 2. What must stay exactly the same? ☑ my words ☑ page addresses ☑ logo + colours ☐ page order ☐ layouts *(I'll also keep your form and Google Analytics working)*
> 3. How big a change? **1) Refresh · 2) Rebuild (recommended) · 3) Reimagine · You decide**

**User:** Webflow. Keep everything, you decide.

**Gaps found → fixed**
- `redesign.md` assumed the code was available. Added **"Only a link, no code here"**: for builder sites, design a working
  preview here and give click-by-click steps for the builder (recommended), or rebuild as code and move hosts later as a
  separate step. Never ask for the builder password.
- M4 now asks the follow-up "files or builder?" when only a link is given.

## Checks both runs passed
≤3 questions per message · why-line + recommended + You decide on each · same language as the user · no hex/font/framework
questions · nothing invented · playback before building · no password requests.
