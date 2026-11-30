# Niche scan: finding an animated, AI-producible niche nobody is serving

**Researched:** 2026-11-30. Follows `research/youtube-competitors.md`, which found the price-breakdown idea already crowded with clones.
**Goal:** a niche with (1) proven audience demand, (2) little current supply, (3) a *story* format, and (4) visuals our Remotion + ElevenLabs pipeline can make.

> **Method.** I scanned 52 candidate niches with `yt-dlp`; scripts are in `research/tools/`. For each niche I measured:
> - **All-time demand:** median views of the top 20 results for the niche's search phrase.
> - **Current supply:** how many videos uploaded *this calendar year* (Jan–Nov 2026) passed 100K and 1M views.
> - **Gap score:** demand ÷ (supply + 5). High means people watch this topic, but few people made winning videos of it this year.
>
> I stress-tested the top niches with alternative search phrasings, then checked the incumbents' subscriber counts and recent performance. Caveats: search results vary by phrasing; YouTube search is personalized and noisy; "this year" uses YouTube's upload-date filter; view counts are as of today.

---

## Verdict

**Recommended niche: the true stories behind everyday foods and food brands, animated.** Each episode tells one surprising origin story with a human at its centre:
- "A dying soldier invented Coca-Cola"
- "Doritos were born in Disneyland's trash"
- "Fanta was invented in Nazi Germany"

**Why this one:**
1. **Huge, proven demand.** Animated food-history videos are some of the most-watched explainers on YouTube: TED-Ed's cheese video has 22M views, its chocolate video 11.2M; Sam O'Nella's sushi video has 9.7M; Great Big Story's potato-chip story has 11.0M.
2. **The supply has dried up.**
   - **Great Big Story** shut down its original format; it now posts Route 66 food guides with a 32K median.
   - **Hook** (801K subs) made the big origin hits (Hot Cheetos 5.7M, Coca-Cola 5.0M, Doritos 2.7M), then pivoted to business stories; its recent median is 29K.
   - **Weird History Food** (787K) is the only dedicated incumbent, and it's plateauing: a 151K median on long-form, about 16K on Shorts.
   - **Tasting History** (4.5M) is a live-action cooking show, a different product.
3. **A fresh breakout proves the audience is hungry *right now*.** **Steve Talks Food** started on 2026-10-21. In about 6 weeks it has 9 faceless videos, **12.9M views** and only 22.5K subscribers, a median of 631K per video. Its format is listicles of dangerous food products ("The Deadliest Candy Ever Sold", 6.0M). The single-story origin format is still open next to it.
4. **The Shorts lane is empty.** The few dedicated food-origin Shorts (Mumblepast, Stick History, Professor Hoot) have near-zero views. Meanwhile, one-off food-origin Shorts on general channels explode: Rom's "How Hot Cheetos Were Invented" has 56M and FactoHolic's "Oreo is FAKE" 192M, both from our earlier Chrome research.
5. **It fits the pipeline.** Packaging cut-outs, maps, period illustrations, timelines and dates are all things Remotion's 2D animation does well. A neutral narrator voice suits it, and it needs no presenter on camera.

**Is it unused?** Not 100%; no niche with demand is. What's genuinely unclaimed is the **single-story, animated, Shorts-first** version with a strong visual identity. The one newcomer trying a dry version, **Crumb Lore** (37K subs, started July 2026), averages about 6K views with titles like "The History of Mead —". That shows the difference between a dry "history of X" and a story with a protagonist and a twist.

**Runner-ups:** (2) **the story of money and currency**, with a 2.0M demand median and only 11 videos over 100K this year; (3) **micronations and tiny countries**, with a 924K median and 10 videos over 100K this year. Both are thinner than food. Money history is also close to the niche you're leaving.

---

## 1. Niche scan: top of the ranking

Full results for all 52 niches are in the scratch data. These are the top gap scores, plus the two control niches.

| Niche (search phrase) | All-time median (top 20) | All-time ≥1M | This year ≥100K | This year ≥1M | Gap score |
|---|---|---|---|---|---|
| **Food origin story** | **3.3M** | 19 | **2** | 2 | **469** |
| Engineering disaster story | 1.8M | 17 | 5 | 4 | 180 |
| Weird lawsuit story | 1.9M | 16 | 6 | 2 | 174 |
| Shipwreck story | 3.1M | 25 | 16 | 6 | 146 |
| Weird medical history | 2.8M | 21 | 15 | 9 | 141 |
| Costliest mistake in history | 1.4M | 12 | 5 | 3 | 140 |
| Micronation story | 694K | 7 | 0 | 0 | 139 |
| Con artist story | 3.9M | 28 | 31 | 8 | 107 |
| History of money story | 2.3M | 14 | 17 | 3 | 105 |
| Aviation story | 4.4M | 41 | 40 | 18 | 98 |
| Mythology (crowded) | 7.5M | 36 | 113 | 49 | 64 |
| Psychology experiments (crowded) | 5.8M | 35 | 104 | 55 | 53 |
| Heists (crowded) | 3.7M | 24 | 142 | 36 | 25 |
| Cults (crowded) | 3.4M | 33 | 188 | 60 | 18 |
| *Control: animated history* | 2.2M | 27 | 138 | 49 | 15 |
| *Control: price breakdown* | 18K | 0 | 21 | 5 | 1 |

### Stress test with other phrasings

Rows marked ✗ collapsed into crowded niches when phrased differently. Rows marked ✓ held up.

| Phrasing | All-time median | This year ≥100K | This year ≥1M | Holds? |
|---|---|---|---|---|
| history of pizza | 2.1M | 14 | 1 | ✓ |
| origin of chocolate story | 1.2M | 6 | 2 | ✓ |
| dark history of food | 2.3M | 21 | 9 | ✓ (moderate) |
| who invented ketchup | 142K | 2 | 0 | weak phrasing |
| court case explained (lawsuits) | 4.6M | **177** | 128 | ✗ crowded |
| worst engineering failure | 2.2M | **111** | 51 | ✗ crowded |
| bridge collapse explained | 2.4M | **137** | 41 | ✗ crowded |
| ship sinking explained | 4.3M | **85** | 18 | ✗ crowded |
| greatest con artist | 3.9M | **182** | 108 | ✗ crowded |
| worst medical treatments in history | 2.8M | **93** | 57 | ✗ crowded |
| history of medicine weird | 1.1M | 16 | 9 | mixed |
| most expensive mistake ever | 2.9M | 17 | 5 | ✓, but owned by listicle/reaction channels (BE AMAZED, Underworld, Beast Reacts) |
| history of money | 2.0M | 11 | 2 | ✓ runner-up |
| smallest country in the world story | 924K | 10 | 2 | ✓ runner-up |

---

## 2. Competitor map: food origin stories

| Channel | Subs | Format | Recent performance (last 12 uploads) | Status |
|---|---|---|---|---|
| **Steve Talks Food** ⚠️ outlier | 22.5K | Faceless, product cut-outs on a dark grid, one-word thumbnails ("poison.", "not for kids.") | 9 videos since 2026-10-21; median 631K; 12.9M total | Breakout. Listicles of dangerous or controversial products |
| Weird History Food | 787K | Illustrated narration, listicles and explainers | Long-form median 151K; Shorts median 16K | Only dedicated incumbent; plateauing |
| Tasting History with Max Miller | 4.54M | Live-action cooking + history | Long-form median 1.30M; Shorts 284K | Strong but different product (presenter, cooking) |
| Hook | 801K | Animated origin stories (Hot Cheetos 5.7M, Coca-Cola 5.0M, Doritos 2.7M, Spam 2.6M) | Median 29K; now does business stories | **Left the food lane** |
| Great Big Story | 6.28M | Micro-docs (Ketchup 5.1M, Potato chip 11.0M, Instant ramen 4.9M, Dippin' Dots 18.3M) | Median 32K; now Route 66 food guides | **Original format gone; audience orphaned** |
| OTR Food & History | 341K | Food travel + history | Median 148K | Drifted into travel |
| TED-Ed | n/a (giant) | Animated lessons (cheese 22M, chocolate 11.2M, tea 7.5M, bananas 3.4M) | Occasional | Not a dedicated food channel |
| Crumb Lore | 37.4K | Dry "The History of X —" narration | Median ~6K | New (July 2026), failing: a warning about dry titles |
| Food-history Shorts (Mumblepast, Stick History, Professor Hoot, A Moment Before) | tiny | AI-style animated Shorts | ~0–1K views | No one owns the Shorts lane |

**Outliers** (under 50K subs with a video over 500K): **Steve Talks Food**. "The Deadliest Candy Ever Sold" has 6.0M, "Deadliest Snacks" 2.9M, "Deadliest Fast Food Items" 1.4M, "Deadliest Halloween Candy" 815K and "Most Dangerous Breakfast Cereals" 631K, all within 6 weeks of launch.

---

## 3. Format: what to make

- **Story, not list.** One food, one protagonist, one twist. The title names the person and the contrast. These winning titles prove the pattern:
  - "A Dying Soldier Invented Coca-Cola" (5.0M)
  - "How Doritos Were Made from Disneyland Trash" (2.7M)
  - "A 4th Grade Drop Out Invented Flamin' Hot Cheetos" (5.7M)
  - "The Fishy Origins of Ketchup" (5.1M)
  - "Why Coca-Cola Invented Fanta In Nazi Germany" (3.7M)
- **Shorts first (45–60s):** a 3-second hook with the twist, then the story in four beats: the world before, the person, the accident or scandal, the empire today. End on a punchline fact.
- **Long-form (8–14 min):** themed bundles ("Foods Invented by Accident", "Foods Born in War", "Snacks Invented by Kids"), or deep single stories for the biggest brands (Coca-Cola, Kellogg's, Oreo).
- **Visual identity:** use the parked risograph "print" style kit (`studio/src/style-kit/`): paper texture, two-ink offset type, receipt-tape captions. Combine it with printed-looking product and period cut-outs, maps and date stamps. That's distinct from Steve's dark grid and Weird History's cartoon illustrations.
- **Sources on screen** for each claim (patent dates, company histories), as a trust signal over AI clones.

---

## 4. 30 story topics with proof of demand

| # | Story angle (working title) | Proof video | Channel | Views |
|---|---|---|---|---|
| 1 | A dying soldier's morphine cure became Coca-Cola | The Disturbing History of Coca-Cola / A Dying Soldier Invented Coca-Cola | MagnatesMedia / Hook | 7.7M / 5.0M |
| 2 | Ketchup started as fermented fish sauce, then medicine | The Fishy Origins of Ketchup | Great Big Story | 5.1M |
| 3 | The potato chip "invented to spite a customer" (myth vs truth) | The Accidental Invention of the Best Snack Food Ever | Great Big Story | 11.0M |
| 4 | A janitor and Flamin' Hot Cheetos (the legend and the dispute) | A 4th Grade Drop Out Invented Flamin' Hot Cheetos | Hook | 5.7M (+ Rom Short 56M) |
| 5 | Doritos were born in Disneyland's trash | How Doritos Were Made from Disneyland Trash | Hook | 2.7M |
| 6 | Fanta: Coca-Cola's Nazi Germany workaround | Why Coca-Cola Invented Fanta In Nazi Germany | Business Insider | 3.7M |
| 7 | Nutella was born from WWII chocolate rationing | Evolution of Nutella / Nutella: The Miracle of WW2 | BlackHeartData / Business Casual | 727K / 384K |
| 8 | Kellogg's cornflakes were meant to stop "impure thoughts" | Meet the Psycopath Who Invented Your Breakfast | Thoughty2 | 2.2M |
| 9 | Fortune cookies are Japanese, not Chinese | Where Do Fortune Cookies Actually Come From? | Tasty | 1.7M |
| 10 | Nachos were named after a waiter called Ignacio | All Hail the Creator of Nachos | Great Big Story | 478K |
| 11 | An 11-year-old invented the popsicle by accident | The Frozen Treat History / How the popsicle was invented | Peekaboo Kidz / TED-Ed | 6.8M / 491K |
| 12 | Instant ramen: one man's answer to post-war hunger | How Instant Ramen Became an Overnight Success | Great Big Story | 4.9M |
| 13 | Oreo was a copy of a cookie that came first (Hydrox) | Food Theory: The DARK Secret of Oreos | The Food Theorists | 10.2M |
| 14 | M&Ms were made for soldiers | Food Theory: The Disturbing Lore of M&Ms | The Food Theorists | 8.9M |
| 15 | Bananas toppled governments; the banana we ate went extinct | The Banana Republics / The dark history of bananas | Sam O'Nella Academy / TED-Ed | 14.6M / 3.4M |
| 16 | Sushi began as fermented fish fast food | A Brief History of Sushi | Sam O'Nella Academy | 9.7M |
| 17 | Twinkies: the snack that "survived" bankruptcy | The Rise And Fall Of Twinkies | Business Insider | 4.5M |
| 18 | Tabasco: an empire built on one small island | Tabasco: The Hot Sauce Empire Built On A Small Island | Business Insider | 7.4M |
| 19 | Dr Pepper is older than Coca-Cola, and who the "doctor" was | Who Was the Doctor Behind Dr Pepper? | Weird History Food | 485K |
| 20 | The chocolate chip cookie "accident" myth | The History of the Chocolate Chip Cookie | Tasting History | 1.8M |
| 21 | Caesar salad was invented in Mexico | Traditional 1924 caesar salad | Adam Ragusea | 1.3M |
| 22 | Chewing gum: from Mayan chicle to Wrigley's empire | Who Invented Gum? | Colossal Cranium | 3.1M |
| 23 | Coffee: dancing goats, bans and revolutions | How humanity got hooked on coffee | TED-Ed | 3.3M |
| 24 | Tea: the smuggling that started a war | The history of tea | TED-Ed | 7.5M |
| 25 | Cheese: an accident in a stomach-lining bag | A brie(f) history of cheese | TED-Ed | 22.0M |
| 26 | Ice cream: ancient snow, emperors and kings | Who Invented Ice Cream? / How did ancient civilizations make ice cream? | Colossal Cranium / TED-Ed | 5.8M / 2.9M |
| 27 | Salt: the stuff "salary" and wars came from | How Salt Shaped Society / When Did Salt Stop Being Expensive? | OTR Food & History / SideQuest | 1.4M / 838K |
| 28 | Sugar: how a spice enslaved the world | How Sugar Enslaved the World | The Present Past | 1.9M |
| 29 | Peanut butter: a health food for people with no teeth | The Original PB&J from 1901 | Tasting History | 4.1M |
| 30 | The hamburger: who really invented it? | The Incorrect History of Burgers | Ted Nivison | 1.8M |

Reserve topics: chicken nuggets ("The World's 7 Tastiest Origin Stories", Colossal Cranium, 1.6M), Spam (Hook, 2.6M), bread ("How Bread Built Civilization", OTR, 1.5M), Pringles (inventor buried in a can; factory video 4.6M shows the brand pulls views), orange carrots (Infographics Show, 177K).

---

## 5. Risks and how to handle them

- **Myths vs facts.** Several famous origin stories are disputed: the potato chip, Flamin' Hot Cheetos, the chocolate chip cookie. Make "the legend vs. what the records show" part of the format. It adds a twist and protects credibility.
- **Brand names and logos.** Commentary and history about brands is normal on YouTube. But don't use official ads or footage, and don't imply endorsement. Draw packaging in the house style rather than pasting product photos.
- **Health claims.** Stick to history; don't give diet advice.
- **The "AI" label and clone fatigue.** Viewers punish dry, generic AI narration (see Crumb Lore). Fact-checked scripts, a consistent visual identity and on-screen sources are the defence.
- **Steve Talks Food could expand into origin stories.** Moving first on Shorts plus a distinct visual style is the hedge.

---

## 6. Next steps

1. Pick a channel name (check that it isn't taken, as "Follow the Dollar" was).
2. Build a story-Short template on the riso style kit: hook card, four story beats, "legend vs. records" stamp, punchline.
3. Produce 3 pilot Shorts: Coca-Cola (#1), Doritos (#5), Fanta (#6). Measure the first 48 hours before scaling.
