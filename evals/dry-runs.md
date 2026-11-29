# Dry runs (simulated non-coder users)

Intake walk-throughs. v1.3+ uses **one question batch** after Look (not multi-round drips).

## 1. New build, Bangla, Guided

**User:** আমার টিউশন সেন্টারের জন্য একটা অ্যাপ আছে, ওটার একটা ওয়েবসাইট বানাও।

**Agent (Look → one batch):**
> বুঝলাম: টিউশন সেন্টার চালানোর জন্য একটা অ্যাপ (ছাত্র, ক্লাস, ফি-এর হিসাব?)। ভুল হলে বলবেন।
> নিচের প্রশ্নগুলো একবারে — যেগুলোতে উত্তর দিতে চান দিন; বাকিটা আমি এই প্রোডাক্টের জন্য ঠিক করব:
> 1. অ্যাপের নাম কী, আর এটা কি এখন চালু, বেটা, নাকি এখনো লঞ্চ হয়নি?
> 2. ভিজিটর মূলত কী করুক? **১) ফ্রি তে শুরু · ২) ডেমো বুক · ৩) ওয়েটলিস্ট** · তুমি ঠিক করো
> 3. কতটা আমি নিজে ঠিক করব? **১) অল্প প্রশ্ন · ২) দরকারি সব একবারে (সাজেশন) · ৩) বিস্তারিত**
> 4. কোন সাইটের ফিল ভালো লাগে? লিংক + এক লাইন — অথবা তুমি ঠিক করো
> 5. লোগো/রঙ আছে? **১) দিচ্ছি · ২) এখনো নেই** · তুমি ঠিক করো
> 6. পেজ সাজেশন: Home, Product, About, Privacy, Terms (+ Pricing শুধু দাম দিলে)। **ঠিক আছে · বদলাও · তুমি ঠিক করো**

**User:** নাম পড়াশোনা, চালু আছে। বাকিটা তুমি ঠিক করো।

**Agent:** treats unanswered items as You decide → Guided, main action "Start free" (live product; free trial is a
*fact* so confirm or `[[CONFIRM]]`), no second intake round → Brief + modern composition recipe → build.

**Gaps found → fixed (historical)**
- Stage in M1; handover "how to see it"; temporary favicon/OG; free trial is a fact.

## 2. Redesign, English, only a link

**User:** Can you redesign my site? https://example-saas.com. It looks dated. I don't code.

**Agent:** runs `audit-site.mjs` (read-only), screenshots, then **one batch**:
> I looked at your site: 6 pages, Formspree contact, GA, weak product-in-hero. I'll work on a separate copy.
> 1. Where was the site made? **1) Builder · 2) Custom code · 3) Not sure**
> 2. What must stay? ☑ words ☑ addresses ☑ logo+colours ☐ order ☐ layouts *(forms + GA kept)*
> 3. How big a change? **1) Refresh · 2) Rebuild (recommended) · 3) Reimagine · You decide**
> 4. Sites you like / dislike? or You decide
> 5. Deadline? **This week (recommended) · This month · No rush · You decide**

**User:** Webflow. Keep everything, you decide.

**Gaps found → fixed (historical)**
- "Only a link, no code" path in `redesign.md`; never ask builder passwords.

## Checks both runs passed
One intake batch after Look · why-line + recommended + You decide · unanswered → decide for this product ·
same language · no hex/font/framework questions · nothing invented · playback before building · no password requests ·
composition recipe named before build (v1.3+).
