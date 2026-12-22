---
name: "topedge-ai-blog-engineering-ui-ux-and-editorial-publishing-sop"
description: "Use whenever creating, redesigning, coding, or editing any TopEdge AI blog post, comparison guide, listicle, teardown, or article: mobile-first blog UI/UX, typography, components, content and AEO writing rules, the overlap hard stop before writing, technical SEO for the topedgeai.com stack, AEO and GEO (AI Overviews, ChatGPT, Perplexity, Copilot), where TopEdge AI ranks in lists, and the pre-ship checklist with owner sign-off. Read the whole file every time."
---

Skill Name: TopEdge AI Blog Engineering, UI/UX, and Editorial Publishing SOP

Purpose:
This skill governs every blog post, comparison guide, listicle, teardown, and educational article created or updated for TopEdge AI (topedgeai.com). Its objective is to ensure every published page looks, feels, and reads like an authoritative publication from a $100M B2B SaaS company, combining crisp, mobile-first product engineering with high-trust SEO and AI search (AEO) authority.

When to Use This Skill:
Apply this skill whenever writing a new blog post, redesigning an existing article, building blog UI components (tables, spec cards, comparison blocks, callouts, interactive elements), or editing published blog pages for TopEdge AI.

Brand and Product Context (Ground Truth):
TopEdge AI is a Shopify D2C Growth Suite built for scaling Indian and global e-commerce brands. 
Hard accuracy rule: Never mention or imply that TopEdge AI offers AI voice agents or voice calling.

Operating Philosophy (Creative Freedom Within Guardrails):
This skill is a design system and editorial standard, not a rigid cookie-cutter template.

- Do not force every blog post into the exact same repetitive layout. You have wide creative freedom to invent, adapt, and combine custom visual components (comparison matrices, calculators, workflow diagrams, data breakdowns, verdict boxes, interactive checklists) whenever they make a specific topic clearer and more valuable for a D2C founder.
- At the same time, creative freedom never overrides craft fundamentals. Every component you choose to build, whether standard or custom, must strictly pass every responsive, typographic, visual hierarchy, and editorial rule defined in this skill.
- Think and ship like a senior design engineer and principal editor at a $100M software company. Avoid generic AI-generated blog layouts, bloated white space, desktop-only thinking, and sloppy formatting.

How This Skill Is Organized:
This skill has eight phases that work together on every blog page (Phase 3 is the daily Medium article):

HOW TO USE THIS FILE (owner, 19 Dec 2026, strict): read this whole file with the Read tool, from the first line to the last, before planning or writing, in every session. Never work from memory or from a summary of an earlier session. If the conversation is summarised, read it again before the next edit. seo-audit/DAILY-PROMPT.md in the website repo is the rule book and wins where the two differ; name any conflict to the owner instead of picking one silently.

- Phase 1: Blog Post Page UI and UX Architecture (responsive layout, mobile-first engineering, typography, spacing, component styling, and visual polish).
- Phase 3 (end of this file): the daily Medium article made from one section of an existing post. Added 7 Dec 2026.
- Phase 4 (added 19 Dec 2026): before writing: Step 0 overlap check (hard stop), intent, free demand proof, business potential, winnability, non-commodity test, pace, the brief.
- Phase 5 (added 19 Dec 2026): technical SEO for our stack, end to end: the four places a post must exist, head tags, headings and URL, structured data, content in the HTML, images and video, honest dates, internal links, redirects, Core Web Vitals, build, deploy and indexing.
- Phase 6 (added 19 Dec 2026): AEO and GEO: eligibility, liftable passages, query fan-out, entity clarity, evidence, trust signals, off-site mentions, the post-publish AI check, what does not help.
- Phase 7 (added 19 Dec 2026): where TopEdge AI ranks, Google's reviews checklist, entry anatomy, paid placement.
- Phase 8 (added 19 Dec 2026): the master pre-ship checklist and human sign-off.
- Reference: the full technical SEO, AEO, GEO and metadata brief ("Blog policy check strict follow"), kept in full below Phase 8.
- Phase 2: Blog Content, Research and AEO Writing Standards (research before writing, the above-the-list core question, executive summary, 6 to 9 entity-named FAQs, Best for / Skip if entries, named sources, information gain, decision frameworks, cluster linking, no AI leaks; batch 2: readability, headings and entry anatomy; batch 3: clean source citations, answer-first sparse data, zero-backtrack flow, punctuation). Rules 1 to 20. Added 2 Dec 2026, batch 3 on 8 Dec 2026.

Universal Pre-Ship Check:
Before finalizing any blog code or copy, mentally audit the page across two lenses:

1. Mobile Viewport (375px to 430px) and Desktop Viewport: Does every table, card, heading, and paragraph look intentional, balanced, and easy to scan without clipping, awkward wrapping, or oversized blank gaps?
2. Founder Credibility Test: Would a busy Shopify founder doing 500 to 5,000+ monthly orders immediately trust this page as a serious enterprise resource rather than a generic AI-written blog?



=====================================================================
REFERENCE FILE: "Phase 1" (Blog post UI and UX architecture standards)
=====================================================================

PHASE 1: BLOG POST UI AND UX ARCHITECTURE STANDARDS

Core Engineering and Design Philosophy:
Every blog page published on topedgeai.com must look, feel, and behave like an editorial product from a $100M B2B SaaS company (think Stripe Press, Linear, or enterprise commerce publications). Treat every blog post as a flagship product surface, not a throwaway marketing template.

Creative Freedom vs. Non-Negotiable Craft:

* Where You Have Full Creative Freedom: Do not force every article into an identical, repetitive layout. Depending on the topic, you are encouraged to design and mix custom high-value modules, comparison matrices, interactive cost breakdowns, workflow diagrams, RTO math callouts, decision trees, architecture cards, or quick-scan verdict blocks, wherever they make complex D2C concepts faster for a founder to grasp.
* Where Guardrails Are Strict and Non-Negotiable: Every component you build, whether a standard paragraph or a brand-new custom widget, must strictly obey the responsive engineering, typography, spacing, casing, color separation, and interaction standards defined below. Never sacrifice visual craft, mobile usability, or reading density for decorative flair.

---

1. MOBILE-FIRST RESPONSIVE DESIGN AND TABLE ARCHITECTURE

Core Principle:
Never design or code a blog post assuming the reader is on a 1440px desktop monitor. Over half of Indian D2C founders discover and read articles on mobile devices (375px to 430px viewport width) via Google Search, WhatsApp shares, or LinkedIn. Every table, card, grid, and interactive component must look just as sharp, intentional, and readable on a 375px screen as on desktop.

1A. Table Column Proportions and Utility Column Discipline

* Utility Columns (Rank / Index Numbers like #): Never let a narrow utility column expand proportionally or absorb extra screen width. Lock index/rank columns to an explicit tight width (36px to 44px max width on desktop, 32px to 38px on mobile) with minimal horizontal padding (8px to 10px), single-line no-wrap, and tabular numerals (font-variant-numeric: tabular-nums) so single-digit and double-digit numbers (1 through 10+) align cleanly on a vertical axis.
* Primary Entity Column Emphasis (Company / App / Tool Names): In every comparison, ranking, or directory table, the primary entity name column (such as Shiprocket, ClickPost, TopEdge AI, Zoko) must stand out immediately as the visual anchor of each row. Style primary entity names with noticeably bolder font weight (font-weight: 600 semibold) and high-contrast dark ink (#0F172A or #111827), while keeping supporting description, category, pricing, and rating columns at regular weight (font-weight: 400) and slightly softer readable slate (#334155 or #475569). This typographic contrast lets a scanning founder read down the list of tools effortlessly without brand names visually blending into body text.
* Smart Column Width Distribution: Assign deliberate min-widths to data columns based on their content type, short numerical/rating columns stay compact (90px to 120px), pricing columns get medium breathing room (140px to 180px), and descriptive "Best for" columns get the widest allocation (200px to 260px) so text wraps cleanly into 2 to 3 balanced lines instead of narrow vertical towers.

1B. Mobile Horizontal Scroll and Sticky Column Engineering

* Zero Overlapping or Text Clipping: When rendering wide multi-column tables inside a horizontally scrollable container on mobile, never pin a wide index column on its own, and never allow a sticky column to float over and slice off the first few letters of the adjacent column.
* The Two Approved Mobile Sticky Patterns:
Option A (Preferred for Ranked Lists): Merge the rank number and entity name into a single compact sticky first column on mobile (example: "1. TopEdge AI" or a tight badge + name), capped strictly at 120px to 145px max width. Give this sticky column a solid opaque background matching the row color (never transparent, so scrolling text never bleeds behind it), a clean 1px right hairline border (#E2E8F0), and a subtle right-side directional shadow so the reader clearly sees data sliding underneath it.
Option B (Non-Sticky Clean Scroll): Keep the # column non-sticky and ultra-narrow (32px to 36px) so the entire table scrolls smoothly as one unit and at least 65 percent to 75 percent of the mobile viewport remains unobstructed for reading the actual comparison data.
* Clean Scroll Wrapper Mechanics: Wrap tables in an isolated scroll container (overflow-x: auto; -webkit-overflow-scrolling: touch) with clean rounded outer framing. Never allow a table to push the entire page wider than 100vw or cause sideways wobble on the main article body. Display a subtle, understated scroll hint (such as a compact right-edge fade gradient or quiet helper note) only on viewports where the table actually overflows, never clutter desktop views with mobile swipe prompts.

1C. Table Density, Alignment, and Visual Polish

* Desktop vs. Mobile Density: Use 14px body text with 14px vertical / 16px horizontal cell padding on desktop. On mobile (below 640px), scale table text down to 13px to 13.5px and tighten padding to 10px to 12px vertical / 10px to 12px horizontal so rows stay compact and multiple rows remain visible in one mobile screen height.
* Vertical Alignment: Top-align cell content (vertical-align: top) whenever rows contain multi-line descriptions, so the rank number, brand name, and first line of every column sit on one crisp horizontal baseline.
* Row Separation: Use ultra-clean 1px horizontal dividers (#EEF2F6 or #E5E7EB) with subtle hover highlights on desktop (#F8FAFC). Keep header rows cleanly differentiated with a soft neutral tint (#F8FAFC or subtle brand-tinted off-white), semibold natural-case headers (never all-caps), and a slightly crisper bottom border.

Anti-Patterns to Never Ship in Tables:

* Never ship a mobile table where the first column eats 35%+ of the phone screen just to display a single digit.
* Never let a sticky column have a transparent background where scrolling columns clash behind it.
* Never render company names in the exact same weight and color as long gray description text.
* Never use raw HTML default tables without responsive container framing.

---

2. EDITORIAL TYPOGRAPHY, LINE HEIGHT, AND VERTICAL RHYTHM

Core Principle:
The single biggest visual giveaway of an amateur or AI-generated blog is bloated vertical whitespace, loose line spacing, giant gaps between short paragraphs, and floating one-line sentences surrounded by empty white voids. TopEdge AI articles must have the tight, authoritative, high-density reading cadence of a premier software publication. The goal is not cramming text blindly, but achieving deliberate visual rhythm where related thoughts stay tightly knit and section breaks feel earned.

2A. Font Sizing and Strict Line-Height Guardrails

* Body Copy Size: Set standard article prose to 16px (1rem) to 17px on desktop, and 15px to 16px on mobile. Never shrink body text below 15px on mobile or inflate it past 18px.
* Strict Body Line-Height: Lock body paragraph line-height strictly between 1.5 and 1.62 across both desktop and mobile (target 1.55 to 1.6 for optimal editorial balance). Never apply loose line heights of 1.75, 1.8, or 2.0, excessive leading visually breaks a paragraph apart into disconnected floating lines.
* Heading Scale and Tight Leading:
H1 (Article Title): 32px to 40px on desktop, 26px to 30px on mobile; font-weight 700; line-height 1.15 to 1.22; letter-spacing -0.025em.
H2 (Major Section Headings): 24px to 28px on desktop, 21px to 24px on mobile; font-weight 700; line-height 1.22 to 1.3; letter-spacing -0.02em.
H3 (Subsections / Ranked Tool Titles): 19px to 22px on desktop, 18px to 20px on mobile; font-weight 600 to 700; line-height 1.28 to 1.35; letter-spacing -0.015em.
* Desktop Reading Measure: Constrain narrative prose blocks to a comfortable reading width of 65ch to 75ch (approximately 680px to 760px max width within the main content column) so the reader's eye never fatigues tracking across ultra-wide lines, while allowing data tables, spec grids, or comparison cards to span the full width of the content column.

2B. Paragraph Spacing and Short-Sentence Handling

* Disciplined Inter-Paragraph Gap: Set vertical spacing between consecutive paragraphs strictly to 12px to 16px (margin-bottom: 0.75rem to 1rem; target 14px on mobile and 16px on desktop).
* Zero Double-Spacing or Spacer Bloating: Never insert empty paragraph tags, manual double line breaks, or oversized 24px to 32px margins between normal paragraphs.
* Protecting Punchy Writing Rhythm: Modern D2C editorial writing frequently uses short 1-line or 2-line paragraphs for impact. When short paragraphs are paired with bloated 24px+ margins and 1.8 line-height, the page looks broken and stretched out on mobile. Tightening paragraph margins to 12px to 14px on mobile keeps crisp short sentences feeling punchy, connected, and executive.

2C. Law of Proximity Around Headings and Lists

* Headings Stick to Their Content: A heading must always sit noticeably closer to the paragraph below it than to the section above it.
Space ABOVE H2: 32px to 44px on desktop (28px to 36px on mobile) to signal a clean new chapter.
Space BELOW H2: 10px to 14px so the opening line immediately anchors to the heading.
Space ABOVE H3: 24px to 30px on desktop (20px to 24px on mobile).
Space BELOW H3: 8px to 10px.
* Bullet and Numbered List Density: Keep spacing between sibling list items tight (6px to 10px vertical gap), with clean hanging indentation (18px to 22px left padding) and subtle, refined bullet markers. Add 14px to 18px margin above and below the list block as a whole so it breathes cleanly without creating giant holes in the page.
* Card-to-Text Transition Spacing: When transitioning from body copy into a structured component (spec card, table, callout box), use a clean, consistent 20px to 24px vertical gap, never 48px+ empty canyons.

Anti-Patterns to Never Ship in Typography:

* Never use Tailwind defaults like leading-loose or space-y-6 / space-y-8 directly on standard blog prose containers.
* Never place equal spacing above and below a heading (it breaks visual grouping and leaves headings floating in mid-air).
* Never let a mobile screen show only 8 lines of text because of massive blank padding between paragraphs.

---

3. LABEL CASING AND KEY-VALUE SPEC BOX FORMATTING

Core Principle:
Forced all-caps labels look dated, aggressive, and machine-generated, and borderless two-column summary boxes make attribute labels bleed into descriptions. Every structured metadata card, tool summary grid, and pros/cons block must use natural editorial casing and crisp structural separation.

3A. Strict Natural Casing Rule (No Forced All-Caps)

* Zero Uppercase Transforms on UI Labels: Never type labels in all capital letters and never apply CSS text-transform: uppercase to metadata keys, spec box rows, table column headers, card eyebrows, pros/cons titles, or section tags.
* Exact Required Casing: Use clean Sentence case (or crisp Title Case where grammatically standard):
Correct: Best for, Pricing, Rating, Pros, Cons, Direct answer, Verdict, Key features, Published price.
Incorrect: BEST FOR, PRICING, RATING, PROS, CONS, DIRECT ANSWER, VERDICT.
* True Acronym Exception: Only genuine industry acronyms and initialisms stay capitalized: AI, COD, RTO, NDR, API, D2C, GST, CRM, ROI, UPI, SMS, WhatsApp (proper brand casing), B2B, SaaS, SEO, AEO, CRO.

3B. Two-Column Key-Value Spec Box Architecture
Whenever an article displays a structured breakdown card for a software tool, platform, plan, or framework (such as rows for Best for, Pricing, AI, Rating, Setup time, or Integrations):

* Mandatory Vertical Column Divider: Always render a crisp 1px vertical divider line cleanly separating the left attribute label column from the right description column. This vertical divider must match the exact color, opacity, and weight of the horizontal row borders (for example, 1px solid #E5E7EB or #E2E8F0) so the entire box reads like a precision-engineered architectural grid.
* Outer Container Craft: Wrap the grid in a clean rounded rectangle (border-radius: 10px to 12px) with a single crisp 1px outer border matching the inner dividers and overflow: hidden so internal borders terminate flush against the curved corners with zero ugly double-border edges. Avoid heavy drop shadows; rely on crisp borders and subtle surface contrast.
* Left Label Column Styling:
Width: Lock to a consistent proportional column width so every row aligns cleanly down a single vertical rail, 120px to 145px on desktop, and 92px to 112px on mobile (keep two columns side-by-side on standard 375px+ mobile screens as long as the label column stays compact; only stack vertically if content is unusually long).
Visual Distinction: Give the left column a subtle tinted surface fill (#F8FAFC or #FAFAFC) and medium-to-semibold typography (font-weight: 500 or 600, color #334155 or #1E293B, font-size 13.5px to 14.5px) so the eye instantly distinguishes the attribute key from the value.
* Right Value Column Styling:
Clean pure white background (#FFFFFF), regular weight (font-weight: 400) dark neutral text (#111827 or #1F2937), font-size 14px to 15px on desktop (13.5px to 14px on mobile), line-height 1.5.
* Cell Padding and Alignment: Use balanced, crisp padding (11px to 13px vertical, 14px to 16px horizontal on desktop; 9px to 11px vertical, 11px to 12px horizontal on mobile). Always top-align both columns so multi-line descriptions on the right align neatly with the attribute label on the left.

3C. Pros and Cons Structural Alignment

* Natural Casing Headers: Style section titles strictly as "Pros" and "Cons" (font-weight 600, 15px, muted forest green #15803D for Pros and refined crimson #B91C1C for Cons, never neon green/red, never all-caps).
* Clean Responsive Grid: Display side-by-side in a balanced 2-column grid on desktop (gap 24px to 32px) and stack cleanly into single-column blocks on mobile (gap 18px) with compact 8px to 10px spacing between individual points. Keep subtle left accent bars (2px to 3px width) or minimalist check/minus icons clean and proportionate.

Anti-Patterns to Never Ship in Spec Boxes:

* Never use uppercase CSS classes on spec labels or pros/cons titles.
* Never leave a two-column spec box with horizontal row dividers only and empty floating space between the left label and right text.
* Never let row heights look lopsided or allow borders to double up at cell intersections.

---

4. BREADCRUMBS, HERO HEADER CLEANLINESS, AND CATEGORY STRIP REMOVAL

Core Principle:
The top of a blog post is the highest-value real estate on the entire page. Every unnecessary badge, redundant category pill, or navigation bar inside an article pushes the actual title and value below the fold and makes the site feel cluttered. Keep the article header razor-sharp, functional, and clean.

4A. Breadcrumb Format and Functional Navigation

* Exact Separator Pattern: Always format breadcrumbs strictly using clean chevron separators in this exact sequence:
Home > Blog > [Category]
Use a clean, lightweight SVG chevron-right icon (12px to 14px, 1.75px stroke, muted slate #94A3B8) with 6px to 8px horizontal spacing on both sides. Never use vertical pipe separators (|), forward slashes (/), or bullet dots between breadcrumb items.
* Plain Inline Styling (Zero Capsules): Render the entire breadcrumb trail as lightweight inline text (13px to 14px, font-weight 400 to 500). Never wrap Home, Blog, or the Category inside pill borders, rounded badges, tinted boxes, or capsule containers.
* Clickable Routing and Interactive States:
"Home" must be a working anchor link pointing to the site root (/).
"Blog" must be a working anchor link pointing to the main blog index (/blog).
Give both clickable items clean muted ink (#64748B) with a smooth hover state transitioning to darker ink (#0F172A) or brand purple (#7C3AED) with subtle underline on hover.
Style the final [Category] item as slightly darker neutral text (#334155 or #1E293B, font-weight 500) to ground the user's current location without visually screaming for attention.
* Semantic SEO Hygiene: Always wrap breadcrumbs in a semantic nav element (aria-label="Breadcrumb") with an ordered list structure and mirror the exact trail in BreadcrumbList JSON-LD structured data.

4B. Elimination of Redundant Category Badges Above the Title

* Zero Duplicate Category Pills: Never display a floating category capsule, tinted pill, or gradient badge directly underneath the breadcrumb and above the article H1 heading. Because the exact category is already displayed at the end of the breadcrumb (Home > Blog > Comparisons), printing "Comparisons" again 12 pixels below in a purple capsule is redundant visual noise.
* Clean Vertical Flow in the Hero: Move cleanly from Breadcrumb -> 10px to 14px gap -> Article H1 Title -> 10px to 14px gap -> Crisp 1-to-2 line editorial summary/deck -> 14px to 18px gap -> Author, publish date, reading time, and "Updated" freshness indicator.

4C. Strict Ban on Global Category Filter Strips Inside Articles

* Never Render a Categories Strip on Article Pages: Strictly prohibit placing a horizontal "Categories" bar or clickable category capsule menu (for example: Categories: Comparisons, Automation, COD & RTO, Meta & templates, AI & inbox, Growth) anywhere inside an individual blog post page, especially between the hero section and the "Summarize this post with" AI bar.
* Proper Placement Rule: Global blog category filters belong exclusively on the main blog directory/index page (/blog) where users browse across topics. Inside an individual article, the reader has already selected their topic; inserting a global filter bar disrupts reading momentum, bloats above-the-fold height on mobile, and creates visual clutter.

Anti-Patterns to Never Ship in Headers:

* Never use pipe characters (Home | Blog | Comparisons).
* Never double-display the article category in both the breadcrumb and a pill above the H1.
* Never copy the /blog index page's category filter bar into single blog post templates.

---

5. DIRECT ANSWER CALLOUT BOX STYLING

Core Principle:
Busy founders and AI answer engines (Google AI Overviews, ChatGPT, Perplexity) scan the top of an article for an instant, verifiable bottom-line verdict. When a blog post includes a "Direct answer" box, it must visually separate itself from the rest of the page's brand purple chrome so the reader's eye locks onto the answer within one second.

5A. Mandatory Warm Yellow Gradient Visual System (Never Purple)

* Color Separation Mandate: Never style a Direct answer box with purple backgrounds, lavender gradients, purple borders, or purple status dots. Always use a refined, understated warm yellow/amber gradient system.
* Exact Surface and Border Tokens:
Background: plain solid #FEF9C3 on topedgeai.com (DAILY-PROMPT 7.6, the live site). The earlier gradient idea (linear-gradient(135deg, #FFFBEB 0%, #FEF9C3 45%, #FFFDF7 100%)) is retired.
Border: Crisp 1px warm amber hairline border (#FDE68A or rgba(217, 119, 6, 0.25)) with clean rounded corners (border-radius: 12px). Optionally pair with a refined subtle inner highlight or 3px warm amber left accent stripe (#D97706 or #F59E0B) when it enhances hierarchy.
* Header Eyebrow Styling:
Indicator: Small warm amber/gold dot (8px solid #D97706 or #EAB308 with a soft warm outer ring rgba(245, 158, 11, 0.2)) or a minimalist warm amber spark/lightbulb icon (14px).
Label Text: Natural Sentence case "Direct answer" (never "DIRECT ANSWER") in deep warm amber-brown (#92400E or #B45309), font-size 13.5px to 14px, font-weight 600, positioned cleanly above the answer copy with an 8px bottom margin.
* Answer Body Typography:
Render the verdict text in high-contrast dark neutral ink (#111827 or #1E293B), font-size 15px to 16px, line-height 1.55 to 1.6. Use clean semibold emphasis (font-weight 600) strictly on the winning entity names, core price figures, and verification dates so a scanning reader absorbs the takeaway in 3 seconds flat.

5B. Editorial Restraint and Responsive Padding

* Keep padding generous yet compact: 18px to 22px on desktop, 15px to 16px on mobile.
* Avoid harsh highlighter yellow (#FFFF00), saturated mustard backgrounds, or low-contrast yellow text on white backgrounds. The visual tone should feel like a high-trust editorial callout from a top financial or software research report, warm, authoritative, and effortless to read in bright daylight or dark environments.

---

6. ACTION BUTTONS AND MINIMALIST CONTEXTUAL ICONS

Core Principle:
Secondary links and external vendor buttons inside tool breakdown cards, comparison blocks, and resource boxes (such as "Visit Shiprocket", "See on App Store", "View rate card", or "Start free trial") should feel tactile, purposeful, and engineered. Bare text sitting inside an empty pill outline looks unfinished and soulless.

6A. Mandatory Icon Pairing and Visual Specifications

* Never Ship Text-Only Action Pills: Every standalone action button or external CTA pill inside a blog card or content module must include a clean, minimalist, clearly visible SVG icon paired directly with the label.
* Icon Craft Standards:
Style: Crisp single-weight outline SVG icons (Lucide, Heroicons, or Tabler icon language) with a clean 1.75px to 2px stroke weight so the icon looks sharp and noticeable, never hairline-thin or fuzzy.
Size: 14px to 16px square bounding box, optically aligned to the vertical center of the label text (inline-flex; align-items: center; justify-content: center; gap: 6px to 8px).
Color: Inherit the button label color (currentColor) at 90% to 100% opacity so it feels native to the button rather than pasted on.
Strict Restraint: Never use flashy multi-colored icons, 3D graphics, filled cartoon badges, emojis, or oversized decorative symbols inside buttons. Keep it understated, modern, and sharp.

6B. Strict Semantic Icon Relevance (Zero Mismatches)
Every icon must unambiguously communicate what happens when the user clicks that exact button. Never reuse one random icon across unrelated buttons:

* External Company Website ("Visit [Company]", "Go to website"): Clean diagonal external-link arrow (arrow-up-right or external-link box) positioned on the right of the label, or a minimalist globe icon on the left.
* Shopify App Store / Marketplace ("See on App Store", "View on Shopify"): Clean minimalist shopping bag, storefront, or app-store icon paired with the label.
* Pricing / Plans / Rate Cards ("See pricing", "View plans"): Minimalist tag, receipt, or credit-card outline icon.
* Documentation / Guides / Reports ("Read docs", "View full teardown"): Minimalist file-text or book-open outline icon.
* Primary TopEdge AI Conversion CTAs ("Start free", "Try TopEdge AI", "Book a demo"): Clean right-pointing arrow (arrow-right) positioned on the right of the label.

6C. Button Hierarchy, Hover Polish, and Mobile Touch Ergonomics

* Clear Primary vs. Secondary Distinction: When two buttons sit side by side at the bottom of a card (for example, "Visit [Tool]" alongside "See on App Store"), establish subtle visual hierarchy, such as a crisper dark or brand-tinted border on the primary link and a lighter neutral border (#D1D5DB or #E2E8F0) on the secondary link, so they do not fight each other visually.
* Subtle Micro-Interactions: Add smooth 150ms to 200ms CSS transitions on hover: gently shift background tint (#F8FAFC or subtle brand tint), darken the border slightly, and apply a restrained 2px directional nudge on arrow icons (translate-x-0.5 or translate-x-0.5 / -translate-y-0.5 for diagonal external links).
* Mobile Touch Targets and Wrapping: Keep button height comfortable for thumbs (38px to 42px min-height, 10px vertical / 14px to 16px horizontal padding, 13.5px to 14px font-weight 500 to 600). Always wrap multi-button rows in a flex container with flex-wrap: wrap and gap: 10px so sibling buttons stack cleanly without overflowing or squishing awkwardly on 375px screens.

Anti-Patterns to Never Ship in Buttons:

* Never render bare text pills like [ Visit Shiprocket ] or [ See on App Store ] with zero icon affordance.
* Never pair a generic lightning bolt, star, or mismatched icon with an external store link.
* Never force two buttons onto one cramped non-wrapping row on mobile where text wraps onto two awkward lines inside a pill.

---

7. INTERACTIVE ACCORDION FAQ ARCHITECTURE AND SEO / GEO / AEO STANDARDS

ON TOPEDGEAI.COM (DAILY-PROMPT 7.5): FAQs render as always-open numbered cards, not a collapsed accordion, and are optional (only real, unanswered questions). The accordion spec in 7A stays here as the design reference for any other surface; 7B and 7C apply everywhere (visible text equals schema, server-rendered answers, no copied FAQs). Put the question text in an H3 and the button inside it; never an H3 inside a button.

Core Principle:
Never render an FAQ section as a giant wall of permanently expanded static boxes that bloats the bottom of an article and forces endless scrolling on mobile. Every FAQ section must be built as a sleek, click-to-expand interactive accordion that keeps the page compact and effortless to scan, while simultaneously being engineered under the hood so Google Search, Google AI Overviews, ChatGPT, Perplexity, and Gemini can crawl, extract, and cite every single question and answer with zero friction.

7A. Interactive Accordion UI and Visual Specifications

* Collapsed-by-Default Toggle Behavior: All FAQ items must start collapsed by default so the reader sees a clean, scannable vertical stack of questions and clicks to expand only the answers they care about. Clicking a closed question smoothly expands its answer; clicking an open question collapses it back shut. Allow either independent multi-open toggling or clean single-item accordion behavior (where opening a new question gracefully collapses the previous one so mobile screens never become cluttered).
* Card Container and Spacing: Render each FAQ item as an individual rounded card (border-radius: 10px to 12px) with a clean 1px border (#E2E8F0 or #E5E7EB), pure white background (#FFFFFF), and a very subtle whisper-soft shadow (0 1px 2px rgba(15, 23, 42, 0.04)) separated by a tight, consistent 10px to 12px vertical gap between cards.
* Question Header Bar: Make the entire top header row a clickable native button element (width: 100%, text-align: left, cursor: pointer) with generous yet compact padding (16px to 18px vertical, 20px horizontal on desktop; 14px to 16px vertical, 16px horizontal on mobile). Never prepend decorative bullet dots next to FAQ questions.
* Active State Visual Feedback:
Default Closed State: Question text in dark high-contrast ink (#0F172A or #111827), font-size 15.5px to 16.5px on desktop (15px on mobile), font-weight 600, line-height 1.4.
Expanded Active State: Shift the question text smoothly into TopEdge AI brand purple (#7C3AED) and slightly tint or sharpen the card's outer border (rgba(124, 58, 237, 0.35)) so the reader's eye immediately registers which card is open.
* Right-Aligned Minimalist Toggle Indicator: Place a crisp circular icon container (28px to 32px diameter, soft neutral tint #F1F5F9 in closed state, subtle lavender tint #F5F3FF in open state) on the far right of every question row containing a minimalist downward chevron SVG (14px to 16px, 2px stroke). When the item opens, smoothly rotate the chevron 180 degrees (transition: transform 200ms ease) and tint the stroke to brand purple (#7C3AED).
* Internal Hairline Divider and Answer Body: When an accordion card expands, display a clean 1px horizontal divider line (#EEF2F6 or #E5E7EB) separating the question header from the answer panel below it. Pad the answer body cleanly (14px to 16px vertical, 20px horizontal on desktop; 12px to 14px vertical, 16px horizontal on mobile) with readable body copy (15px to 15.5px, line-height 1.58, color #334155). Animate expansion smoothly using CSS grid-template-rows (0fr to 1fr over 220ms ease) rather than abrupt display switching.

7B. Technical SEO and AI-Crawler Engineering for Accordions (Non-Negotiable)

* Full Server-Side DOM Presence: Collapsing an FAQ visually must NEVER hide or remove the answer text from the initial HTML DOM. Never use conditional JavaScript rendering that only mounts the answer text after a user clicks (for example, never write `{isOpen && <p>{answer}</p>}`). Always render every question and full answer inside the initial HTML markup and control visual collapse strictly via CSS (grid-template-rows / overflow: hidden) or semantic HTML `<details>` and `<summary>` elements, paired with proper `aria-expanded` and `aria-controls` attributes. Search bots and LLM crawlers must read 100 percent of every answer on first crawl without executing click events.
* Verbatim FAQPage JSON-LD Structured Data: Every blog post containing an FAQ section must include a valid `FAQPage` JSON-LD script in the document head (or alongside the article structured data) where every `Question` name and `acceptedAnswer` text matches the visible on-page accordion copy verbatim. Never put questions in JSON-LD that do not exist visibly on the page, and never leave visible FAQs out of the schema.
* Proper Heading Hierarchy: Use a clean H2 heading for the FAQ section title (such as "Frequently Asked Questions" or a topic-specific H2 like "Common questions about Shopify COD and RTO") and wrap individual question texts inside H3 elements nested within the accordion trigger buttons so search engines parse each question as a structured subtopic.

7C. Writing High-Authority FAQs for SEO, GEO, and AEO Visibility
Modern search behavior has shifted from short two-word keyword fragments to full conversational questions across Google Search, Google AI Overviews, ChatGPT, Gemini, and Perplexity. Every FAQ block written for TopEdge AI must follow these strict editorial and answer-engine rules:

* Source Real Buyer and Operator Questions Only: Every question must reflect the exact, natural-language questions real D2C founders, Shopify operators, and sales prospects actually ask during buying research, onboarding, or troubleshooting (for example: "Does Shopify send abandoned cart emails automatically?" or "How much does WhatsApp COD confirmation cost per order in India?"). Never invent artificial, padded, or awkward questions just to hit an arbitrary count.
* Direct-Answer-First Rule (Zero Throat-Clearing): Answer the core question completely and unambiguously in the very first sentence. If it is a yes/no question, start immediately with "Yes." or "No." followed by the core condition or number. Never make a human reader or an AI extraction engine wade through two sentences of background fluff to reach the answer.
* Self-Contained Extractable Answers: Write every answer so it makes 100 percent sense if an AI search engine lifts that single Q&A block out of context and cites it directly. Name the exact platform, currency (INR / ₹), threshold, or metric instead of writing vague pronouns like "this tool" or "it works well in most cases." Keep each answer tight and substantive, typically 40 to 80 words across 2 to 4 crisp sentences (one direct core answer sentence plus one or two sentences of operational nuance, real numbers, or practical caveats).
* Natural Conversational Language Over Keyword Stuffing: Write questions exactly the way a founder types or speaks them into Google or ChatGPT. Avoid stuffing unnatural keyword chains into every question header. Use clear, plain business language and avoid unnecessary technical jargon unless it is standard Shopify/D2C terminology your audience actively searches (such as RTO, COD, NDR, WhatsApp Cloud API, AOV, or Meta markup).
* Strict Single-Page Purpose and Zero Duplicate FAQs: Every FAQ must belong specifically to the exact topic and search intent of the article it sits on. Never copy and paste the same generic company-wide FAQs onto multiple blog posts, duplicate FAQ blocks across pages dilute topical authority and signal template spam to search engines.
* Relevance Over Arbitrary Volume: Do not force a rigid fixed number of questions. Prioritize usefulness and search-intent coverage over filler volume, typically 4 to 7 sharp, genuinely helpful FAQs per article outperform 12 repetitive or shallow ones.
* Strategic Internal Linking Inside Answers: Wherever an FAQ answer naturally references a related TopEdge AI feature, pricing structure, calculator, or deeper guide (such as COD-to-prepaid workflows, Meta pass-through pricing, or a head-to-head comparison), embed a clean, natural contextual internal link inside the answer copy to guide both readers and crawlers deeper into the site.

Anti-Patterns to Never Ship in FAQs:

* Never ship FAQs as permanently expanded stacked boxes that eat 1,500px of vertical height by default.
* Never conditionally unmount closed FAQ answers from the DOM so crawlers cannot index them.
* Never write vague, evasive, or overly promotional sales pitches disguised as FAQ answers ("Contact our team to learn more!").
* Never copy identical boilerplate FAQs across different blog posts.

---

8. STICKY TABLE OF CONTENTS ("ON THIS PAGE") WITH ACTIVE SCROLL-SPY HIGHLIGHTING

Core Principle:
On long-form comparisons, listicles, and technical D2C guides, the sticky sidebar Table of Contents ("On this page") is the reader's GPS. A static sidebar where every single link stays the exact same dull gray color while the reader scrolls down 3,000 words feels dead and unresponsive. Every blog TOC must feature real-time scroll-spy tracking so the reader always sees their exact live position in the article.

8A. Real-Time Scroll-Spy Mechanics (IntersectionObserver Engineering)

* Live Active Section Tracking: Bind an IntersectionObserver (or cleanly throttled scroll listener) to every H2 section heading (and major ranked tool heading) referenced in the Table of Contents. As the reader scrolls past a section threshold (configured with a smart rootMargin such as `-96px 0px -65% 0px` to account for the fixed top navigation bar and trigger cleanly as the heading enters the upper reading zone of the viewport), automatically mark that exact TOC entry as active.
* Edge-Case Handling:
Top of Page: Before the user reaches the first heading, either keep the first TOC item active or softly default to the top overview section.
Bottom of Page: When the reader scrolls all the way to the bottom of the article (where short closing sections like FAQs or verdict notes may not cross the top-30% trigger line), add a bottom-of-scroll fallback check so the final TOC link cleanly activates instead of staying stuck on the second-to-last heading.
Fast Scrolling and Click Overrides: When a user clicks any TOC link, immediately highlight that clicked link as active during the smooth scroll animation so the indicator does not flicker randomly through five intermediate headings on the way down.

8B. Unmistakable Active Visual Styling
Never make the active state so subtle that a reader cannot spot it in their peripheral vision. Use a clean three-part visual signal inspired by top developer docs and $100M SaaS blogs:

* Left Rail Accent Indicator: Render a continuous subtle 1px or 2px vertical track rail (#E2E8F0) running down the left side of the TOC list. On the currently active item, light up its segment of that left rail with a crisp 2px solid TopEdge AI brand purple border (#7C3AED) overlaid flush against the track.
* Typography Shift: Transition inactive TOC links (font-weight 400, muted slate #64748B, font-size 13px to 13.5px, line-height 1.4) smoothly into semibold/bold weight (font-weight 600) and brand purple (#7C3AED) or high-contrast dark purple-ink (#5B21B6) when active.
* Optional Subtle Active Surface Wash: Pair the active left bar and semibold text with an ultra-subtle lavender background tint (rgba(124, 58, 237, 0.06)) and soft right-rounded corners (border-radius: 0 6px 6px 0) so the active section reads instantly as an interactive progress indicator without feeling bulky.
* Hover Polish: Inactive items should darken cleanly to #0F172A on hover with a smooth 150ms color transition.

8C. Long Sidebar Auto-Scroll, Sticky Positioning, and Anchor Offset

* Internal TOC Auto-Follow: On long 10-tool listicles where the TOC itself has 12 to 16 items and scrolls independently inside its sticky container (`max-height: calc(100vh - 120px); overflow-y: auto`), ensure that whenever the active section updates, the TOC container automatically scrolls the active item smoothly into view (`scrollIntoView({ block: 'nearest' })` scoped strictly to the sidebar scroll container, never hijacking the main page scroll). That way, when a reader reaches Tool #9 or #10, the sidebar does not stay stuck showing Tools #1 to #6.
* Clean Custom Scrollbar: Style any overflowing sidebar scrollbar to be ultra-thin and unobtrusive (4px width, soft muted thumb #CBD5E1, transparent track) so a thick default browser scrollbar never clashes next to the TOC text.
* Mandatory Scroll Margin on Target Headings: Every heading targeted by a TOC anchor link must have explicit CSS `scroll-margin-top` (typically 88px to 104px, matching the sticky site navbar height plus 24px breathing room) so clicking any TOC item lands cleanly with the heading fully visible instead of hidden behind the top navigation bar.
* Mobile Behavior: Hide the right-hand sticky sidebar cleanly on viewports below 1024px (lg breakpoint) so it never squeezes main article width. If a mobile TOC is included on long articles, render it as a compact collapsible dropdown bar ("On this page" with a chevron toggle) near the top of the article rather than an expanded vertical list.

Anti-Patterns to Never Ship in Table of Contents:

* Never ship a sticky TOC where every item remains identical static gray as the reader scrolls.
* Never allow clicking a TOC link to scroll the heading underneath the fixed top navbar.
* Never let a thick clunky browser scrollbar sit right on top of the right edge of TOC link text (add 10px to 12px right padding inside the scroll box).

---

9. CONTEXTUAL VERTICAL COLUMN DIVIDERS IN TABLES (DATA MATRIX JUDGMENT RULE)

Core Principle:
Do not blindly slap full spreadsheet gridlines onto every table across the blog, and do not blindly strip vertical lines from every table either. Different tables serve different cognitive jobs. Apply vertical column dividers deliberately based on the table's structure so every data table looks like a precision-crafted editorial graphic rather than either a noisy Excel dump or a floating, hard-to-read pile of numbers.

9A. When Vertical Column Dividers ARE Required (Structured Quantitative and Matrix Tables)
Always render crisp 1px vertical dividers between every column (matching the exact color and opacity of the horizontal row dividers, such as `1px solid #E2E8F0` or `#E5E7EB`, extending cleanly through both the `<thead>` header row and every `<tbody>` row) whenever a table falls into any of these categories:

* Volume, Tier, or Scale Breakdown Tables: Tables that compare metrics across progressive business tiers, order volumes, or pricing slabs side by side (for example: "Orders a month" across columns `100` | `500` | `1,500`, showing forward shipping cost, returned parcels, direct RTO loss, and WhatsApp confirmation cost across each column). Without vertical dividers, numbers floating across multiple columns force the eye to guess which column boundary a figure belongs to; vertical dividers turn the table into an instant executive financial matrix.
* Unit-Economics, Cost, and ROI Comparison Matrices: Side-by-side math tables comparing per-message costs, Meta markup breakdowns, or monthly total spend across 2 to 4 platforms or plans.
* Plan Tier and Feature Checkmark Grids: Structured tier tables (such as Starter vs. Growth vs. Scale, or TopEdge AI vs. Competitor A vs. Competitor B) where columns represent distinct options being directly weighed row by row.
* Structured Key-Value Spec Boxes: Two-column attribute/value summary cards inside tool breakdowns (as established in Section 3B).

9B. When Tables Should Stay Horizontal-Divider-Only (Wide Narrative Directory Tables)
Keep tables clean with horizontal row dividers only (no vertical lines between columns) when:

* The table is a wide multi-column editorial directory or "10 tools at a glance" overview containing 5 or more columns filled largely with multi-line descriptive prose (such as #, Tool, Type, Best for, Published price, Rating). On wide prose-heavy tables, adding vertical lines between 6 columns creates visual noise and makes wrapped sentences feel boxed-in and cramped, here, crisp horizontal dividers, bolded entity names, and smart column padding keep the layout airy and scannable.
* Exception for Mobile Sticky Columns Only: Even on horizontal-divider-only wide tables, the single right edge of a sticky mobile first column still receives a clean 1px right divider/shadow to cleanly separate frozen entity names from horizontally scrolling cells.

9C. Executive Polish for Numeric and Tiered Matrix Tables
Whenever building a numeric or volume-tier table with vertical column dividers:

* Left Label Column Hierarchy: Give the first column (row metric labels such as "Forward shipping at ₹36 to ₹45 a parcel") generous proportional width (35% to 45% on desktop) and clean dark readable ink (#1E293B), optionally with a subtle off-white tint (#FAFAFC) if it helps anchor the row labels against the numeric columns.
* Equal Column Distribution for Tier Columns: Give every numeric tier column (such as `100`, `500`, `1,500`) equal visual width so the vertical dividers create symmetrical, balanced columns across the table.
* Tabular Numerals and Clean Alignment: Always apply `font-variant-numeric: tabular-nums` on numeric cells so currency symbols (₹), commas, decimals, and ranges align cleanly. Keep column headers bold/semibold (font-weight 600, natural Sentence case) inside a subtle tinted header band (#F8FAFC) separated cleanly by the same 1px vertical column lines.
* Highlighting the Key Punchline Row (Optional Precision Touch): When a financial or RTO breakdown table ends with a decisive contrast row (such as comparing ₹14,760 in RTO losses against ₹34.50 in WhatsApp confirmation cost), give that final punchline row a subtle light-tinted highlight (soft brand lavender tint #F5F3FF or subtle warm highlight) and semibold figures so the founder absorbs the exact ROI math in two seconds, while keeping the vertical dividers cleanly intact across the highlighted row.
* Clean Outer Corner Clipping: Always apply `border-collapse: separate; border-spacing: 0;` with `overflow: hidden` and matching rounded corners (`border-radius: 10px to 12px`) on the outer table container, removing redundant outer edge cell borders so internal vertical and horizontal dividers meet cleanly with zero double-thickness lines on the perimeter.

Anti-Patterns to Never Ship in Matrix Tables:

* Never leave multi-column financial, volume-tier, or RTO math tables without vertical column dividers where numbers drift awkwardly across white space.
* Never blindly force heavy black spreadsheet gridlines onto a 6-column narrative directory table where horizontal dividers look cleaner.
* Never allow outer borders and inner cell borders to stack into ugly 2px double lines along the top, bottom, left, or right perimeter of a rounded table.

---



=====================================================================
REFERENCE FILE: "Phase 2" (Blog content, research and AEO writing standards)
=====================================================================

PHASE 2: BLOG CONTENT, RESEARCH AND AEO WRITING STANDARDS

Source of these rules (owner, 2 Dec 2026): a teardown of pages that rank and get cited in our category: Click400 (Shopify themes for jewellery stores and the D2C cluster around it, including its FAQ block), Getgabs ("Best WhatsApp AI Agents in 2026: 5+ Platforms Compared") and Wati ("Best Abandoned Cart Recovery Messages to Win Back Customer Trust"). Each rule below says what those pages do, why it ranks or gets cited, and what TopEdge AI must do. These pages are studied for structure only: never copy their wording, lists or data.

How Phase 2 relates to the house rules: the TopEdge AI daily prompt (seo-audit/DAILY-PROMPT.md, sections 4, 6 and 7) and the google-search-policies skill win where they are stricter. In particular: FAQs on topedgeai.com render as always-open numbered cards (not a click-to-expand accordion), the Direct answer box is plain solid #FEF9C3 with a #FDE68A border, and every number must be in src/data/sources.ts or our catalog.

---

RULE 1: RESEARCH BEFORE A SINGLE WORD IS WRITTEN

Never draft a post or invent FAQs from memory. Every article starts with a research and query-mapping stage, and its results are written into the day's analysis report before drafting.

Step 0 first, a hard stop: Phase 4, section 4.1 (do we already have this page?). Then gather all four before drafting:

1. Primary and secondary queries, in the words Indian D2C founders and Shopify merchants actually type into Google, ChatGPT and Perplexity. Sources: the page's Search Console queries, People Also Ask in the live India SERP, autocomplete and "People also search for", and free volume ranges (Google Keyword Planner or Bing, only when the owner is signed in). Never paid keyword calls (DAILY-PROMPT 5.3; OpenSEO credits are off).
2. The one core question to answer above the list: the highest-demand foundational question behind the topic ("What is X?", "Why does X happen?", "How much does X cost?", "Which X is best for Y?").
3. An FAQ question bank of 6 to 9 genuine buyer, operator, pricing, compatibility and limitation questions, each with its source (Search Console, People Also Ask, keyword volume, or a real sales objection).
4. A proof inventory: named third-party benchmarks, live vendor prices on every billing view (with the reading date), review scores with review counts, and concrete platform limits. Nothing is guessed during writing.

Why: posts written without query mapping drift into filler and miss the long-tail phrasing that wins featured snippets, AI Overviews and LLM citations.

---

RULE 1B: NAME THE POST AFTER THE QUERY, AND AUDIT THE RIVALS FIRST (owner, 10 Dec 2026)

The full rule is seo-audit/DAILY-PROMPT.md sections 7.1 and 12.6 in the website repo; this is the short form.

- Title, H1, URL slug, the start of the meta description and the first sentence of the body use the searched query's exact words, taken from People also ask or Search Console. Good: "How to Stop Fake COD Orders on Shopify (2027)" at /blog/how-to-stop-fake-cod-orders-shopify. Bad: "Fake COD Orders on Shopify (2027): How to Stop Them" at /blog/fake-cod-orders-shopify-india. A reworded headline carries the words but not the phrase people type.
- Anything after a colon adds the page's own value; it never repeats the keyword.
- Already-indexed posts keep their slug: fix title, H1, description and opening only.
- Before drafting, audit the top 3 to 5 ranking pages with the on-page tool (seo-audit/tools/onpage-audit.mjs, the exploremayank.in audit) and write a gap table: keyword placements, H2 topics and questions they cover, schema, links, images, word counts, and the keyword cluster. The brief is built from that table.

RULE 2: ANSWER THE CORE QUESTION ABOVE THE LIST (DUAL-INTENT BLOCK)

What ranking pages do: none of them jumps from the H1 straight into a numbered list.

- Getgabs opens with "What Is a WhatsApp AI Agent?": a one-sentence definition, a contrast paragraph ("Unlike traditional rule-based chatbots..."), five capabilities as bullets, a scope paragraph (Meta's native option vs third-party platforms), then a one-line bridge into the list.
- Wati opens with "Why Do Customers Abandon Their Carts?", anchors it with a named statistic (about 70% per the Baymard Institute) translated into plain maths ("7 out of 10 shoppers"), then answers the top reasons and why WhatsApp helps, before any templates.
- Click400 places a "Quick Answer" verdict block right above the deep dive.

Why it works:
- One URL satisfies both the commercial searcher ("best Shopify abandoned cart app") and the evaluator ("why do carts get abandoned").
- AI engines favour a question H2 followed by a 40 to 80 word answer in the top fifth of the HTML.
- A contrast sentence ("Unlike X, Y does Z") teaches models the boundary between two nearby concepts, so the page gets cited on comparison questions.

TopEdge AI rule: every post puts a real, high-demand question H2 and its answer BEFORE the main list, table or template bank. The block has three parts: a direct definition or core takeaway, one contrast sentence or one named benchmark, and a one-line bridge into the list.

---

RULE 3: TOP-OF-PAGE EXECUTIVE SUMMARY

What ranking pages do: Getgabs ("Too Long? Read This First.") and Click400 ("Quick Answer: Which X Is Best...") summarise at the top:
- what the category is, in one line;
- who wins for which buyer segment (no single forced winner);
- the 4 or 5 criteria that matter when choosing.

Why: a founder can confirm in five seconds that the page answers the question (less return-to-SERP), and AI engines lift segmented verdicts ("Pick A if...; pick B if...; skip C if...").

TopEdge AI rule: the post's `summary` field ("Read this first" card) carries segmented one-line verdicts, and the Direct answer box carries the single most-searched answer with a number and a date (which date: Rule 17). Keep the two texts different.

---

RULE 4: FAQ ARCHITECTURE (6 MINIMUM, 6 TO 8 IDEAL, 9 MAXIMUM)

Volume (corrected 19 Dec 2026 to match DAILY-PROMPT 7.5): no minimum and no target. Add a FAQ only for a real question (Search Console, People also ask, a sales chat) that the body has not already answered; 4 to 8 good ones usually cover the seven buckets below. Writing to a count is padding. Never more than 9.

Heading: name the entity, never a bare "FAQs". Example: "Frequently asked questions about GoKwik pricing" (post field `faqHeading`).

Phrasing: write each question exactly as a person types it into Google or asks ChatGPT. A full set covers these seven intent buckets:
1. Best pick ("Which X is best for Y?")
2. Free or cost ("Is X free?", "How much does X cost?")
3. Prerequisite or setup ("Do I need the WhatsApp Business API to use X?")
4. Customisation or technical limit ("Can X support variants / Hindi / my website content?")
5. Niche or India-specific fit ("Which X is best for COD-heavy Indian stores?")
6. Objection or necessity ("Do I need a paid X at all?")
7. Switching or risk ("Can I change X after launch?", "Will my templates move?")

Answer formula:
- Yes/no questions: the first word is "Yes." or "No.", then the factual proof.
- "Which is best" questions: sentence one names the products and the use case each fits.
- Length: 2 or 3 plain sentences, about 35 to 65 words. No throat-clearing.
- End with one honest caveat where it helps ("Test the product page before you choose").
- Name the product, price or number instead of "it". Every answer must make sense if an AI engine lifts it alone.
- FAQPage schema text equals the visible text. No question repeated from another post.

---

RULE 5: "BEST FOR", "SKIP IF" AND VERIFIED RATINGS IN EVERY COMPARISON ENTRY

What Getgabs does in each platform review:
- Best for: the exact company size and workflow fit.
- Skip if: when NOT to buy the tool.
- Rating with source and sample size ("4.6/5 on G2 from 516 reviews"), never "highly rated".
- Plan-by-plan pricing: tier names, prices and hard caps (broadcast limits, agent seats, add-on fees), never "pricing varies".

Why: thin AI listicles praise every tool equally; review systems reward exclusion guidance, and LLMs lift "Skip if" lines as buying logic.

TopEdge AI rule: every rival entry in a "best X" or comparison post carries Best for, Skip if, a dated rating with its review count and source, and plan-by-plan prices read that day on every billing view.

WHERE TOPEDGE AI RANKS (owner, 19 Dec 2026; replaces the 16 Dec "always #1 everywhere" rule). Full rule: Phase 7 below and seo-audit/DAILY-PROMPT.md section 4, gate 5. #1 with disclosure, "Pair it with" and one honest "Not ideal for" line in our own category; not ranked, only a "Where TopEdge AI fits" box, outside it. Ratings stay real; never claim a feature TopEdge AI lacks.

---

RULE 6: NAMED SOURCES, PLAIN MATHS AND GEOGRAPHIC HONESTY

- Name the source and translate the number ("about 70%, per the Baymard Institute: 7 in 10 shoppers leave").
- Give the dataset's date and sample size, and say where it does not apply ("not an India benchmark; treat it as a reference point"). Place and word it as Rules 17 and 18 say: once, and never as the opening sentence.
- Never write "studies show". Every figure links to the page it was read from and is in sources.ts.

Why: AI engines cross-check attribution; dated, sized and caveated numbers raise trust far above anonymous statistics.

---

RULE 7: INFORMATION GAIN (OPERATOR INSIGHT AND MYTH-BUSTING)

- One or two short "TopEdge AI insight" callouts per post (class mkt-blog-callout): an operator-grade reframe a founder cannot get elsewhere, backed by our own arithmetic or a dated reading. Never a slogan.
- Correct expensive Indian D2C myths explicitly and tell the reader to verify in writing: hidden Meta markups, RTO double-shipping maths, the GST basis of a price, a "COD %" line with no stated base, Shopify third-party transaction fees.

Why: pages that add verified, non-obvious detail missing from the other page-one results are the ones that get ranked and cited.

---

RULE 8: DECISION FRAMEWORK AFTER THE LIST

Never end on the last list entry plus a three-line conclusion. After the list:
- "How to choose the right X for your store" on 4 or 5 concrete axes (order volume, COD vs prepaid mix, mobile experience, hidden add-on costs, integration depth).
- Objection sections phrased as natural questions ("Are paid apps better than Shopify's free reminders?").
- Compliance and pitfall guidance where it applies (for WhatsApp: keep templates short and relevant and within Meta's template policy to avoid restrictions).
- A "What to add next to TopEdge AI" or "Who should stay on X" section, where true. Never a heading that says a rival beats TopEdge AI overall.

---

RULE 9: TOPICAL CLUSTER LINKING AND FRESHNESS

- Every post links into the cluster it belongs to (hub in the first 200 words, at least 3 related posts, one link to /pricing) and receives at least 3 links from related posts.
- Freshness: a year goes in a title only on a page really written or rewritten that day (DAILY-PROMPT 7.1), and only if we keep it current; prices carry the date they were read; the visible Updated date moves only when the content really changed.

---

RULE 10: NO AI LEAKS, NO ROBOTIC TRANSITIONS

A ranking competitor once published raw assistant text in an article intro ("Here's an SEO- and AEO-optimized blog for your agency website..."). Never ship meta-commentary, assistant phrasing or stock openers ("In today's fast-paced digital world..."). Every sentence reads as one Indian D2C operator writing to another founder. Run the people-first audit and claude-seo content_quality (AI-pattern 0, filler 0) before publishing.

---

PHASE 2 PRE-SHIP CHECKLIST

1. Research report written: queries, core question, 6 to 9 FAQ questions with sources, proof inventory with reading dates.
2. Direct answer box and "Read this first" summary present, with different texts.
3. Core question H2 above the list, with definition, contrast or benchmark, and bridge.
4. TopEdge AI is entry 1 in our own category with a real rating, a "Not ideal for" line and the own-product disclosure; outside our category it is not ranked, only a "Where TopEdge AI fits" box (Phase 7). Every rival entry: Best for, Skip if, dated rating with count, plan-by-plan prices.
5. FAQs only for real, unanswered questions (no minimum), under an entity-named heading, first word Yes/No or the direct answer, 35 to 65 words.
6. At least one insight callout or myth-busting paragraph backed by a source or our arithmetic.
7. Decision framework after the list, with "who should stay on or pick the other option" where true.
8. Cluster links in and out; a year in the title only if rewritten today; dates on prices.
0. Phase 4 Step 0 done: no existing page of ours answers the same question (QUERY-OWNERS.md, grep, Search Console, live URL).
9. No assistant phrasing, no em dashes, always "TopEdge AI".


---

PHASE 2, BATCH 2 (owner, 2 Dec 2026): READABILITY, TOP-OF-PAGE BOXES, HEADINGS AND ENTRY ANATOMY

Source: an audit of our own post /blog/best-shopify-development-companies-india against Click400's "8 Best Shopify Abandoned Sales Recovery Apps in 2026". The outside pages are examples of what works, studied for structure only. Never copy their wording, entries or data.

RULE 11: ZERO-FRICTION READING WITHOUT LOSING DEPTH

Founders scan; Google and AI engines still need full depth. Keep every fact and section, and change only the architecture of the writing.
1. One idea per sentence. Split a sentence that carries a claim, a source and a caveat into three.
2. Front-load the point in the first 5 to 8 words of every sentence and bullet.
3. Plain operator English. If a line is hard to read aloud in one breath, rewrite it.
4. Paragraphs of one or two sentences, three when they chain anchor, proof and takeaway (Rule 19). No dense walls of text.
Ultra-scannable never means thin: do not cut sections or chop sentences into half-lines.

RULE 12: "READ THIS FIRST" AND "DIRECT ANSWER" BOXES THAT READ IN ONE GLANCE

Failure caught: summary bullets of 2.5 to 3 lines with stacked clauses, and a Direct answer that packed criteria, a date, five names, cities and prices into one paragraph.
- "Read this first" (`summary`): one insight per bullet, takeaway first, then the number. Aim for one or two lines; pick the natural length that keeps full context, never an arbitrary word cap.
- "Direct answer": the complete answer, with the key entities, recommendation, number and date (a check date for live prices, the publication date for reports: Rule 17), written as two to four short separate sentences so a reader gets it in two or three seconds and an AI engine can lift it whole.

RULE 13: NO SELF-REFERENTIAL INTROS OR REPEATED METHODOLOGY

Failure caught: a five-paragraph "who wrote this, how we checked" block under the Direct answer, then a full "How we checked these 10" section, with the same source and date repeated four times before item 1.
- Ban paragraphs about how or why we wrote the post. Never narrate the writing process.
- After the summary and Direct answer, go straight to substance: the core question H2 (Rule 2) or the main list.
- State methodology once, in one line near the top or in a short "How to choose" section after the list. Disclose that TopEdge AI sells a competing product in one plain clause where it applies.
- Internal links sit where they help the reader, never tacked onto a meta-sentence.

RULE 14: FULL-CONTEXT KEYWORD HEADINGS, NEVER CLEVER FRAGMENTS

Every H2 and H3 must make sense if read alone in a search result, an AI answer or the contents rail.
- Bad: "The 10 at a glance", "For a first D2C store", "After launch", "The verdict", "Questions founders ask".
- Good: "10 Best Shopify Development Companies in India (2027 Quick Comparison)", "Best Shopify Agencies in India for Launching a First D2C Store", "Frequently Asked Questions About Shopify Development Companies in India".
- Numbered entries: "[N]. [Name]: Best for [use case]". Use a colon, never a dash (Rule 16).
- Comparison tables and buyer-category groupings are welcome when they help; their headings follow the same rule.
- Keep headings crisp: full context, not a sentence.

RULE 15: ONE LIST-ENTRY SKELETON, QUIET FOOTNOTES

Every entry in a list or comparison post uses the same skeleton so the eye learns it on entry 1:
1. H3: "[N]. [Name]: Best for [use case]"
2. Two or three one-line overview sentences
3. Key features: three to six short bullets
4. Best for: one line
5. Skip if: one line (Rule 5). TopEdge AI's own entry (number 1 only in our own category, Phase 7) uses "Pair it with" plus one honest "Not ideal for" line.
6. Price: one line, with the reading date; rating with source and review count
7. One practical wrap-up line, with a link to the board or alternative post where we have one
Keep our verified proof (tiers, prices, limits, dates) and present it in this light skeleton. Source notes are one short, quiet line, never a long caveat paragraph between a table and the list.

RULE 16: THE EM DASH IS BANNED

Never use the em dash character (Unicode U+2014) anywhere on topedgeai.com: titles, descriptions, headings, body, tables, FAQs, alt text, schema or captions. Use a colon, comma, full stop or parentheses. The build check (scripts/check-blog-sources.mjs) fails on any em dash outside a blockquote; quoted third-party text is the only exception, and even there prefer a paraphrase with a link.

PHASE 2 PRE-SHIP CHECKLIST, ADDITIONS FROM BATCH 2

10. Every sentence front-loads its point; no paragraph longer than two sentences, or three when chained (Rule 19).
11. "Read this first" bullets: one insight each. Direct answer: short separate sentences.
12. No "how we wrote this" paragraphs; methodology stated once.
13. Every heading readable alone, with the topic entity in it; entries as "N. Name: Best for X".
14. Identical entry skeleton across the list; footnotes one quiet line.
15. Zero em dashes.


---

PHASE 2, BATCH 3 (owner, 8 Dec 2026): SOURCE CITATIONS, SPARSE DATA, READING FLOW AND PUNCTUATION

Source: the owner's audit of our own post on Facebook ads costs and benchmarks in India. These are the owner's data points 16 to 19, numbered here as Rules 17 to 20 because Rule 16 is the em dash ban.

How batch 3 fits the rules already in force:
- Rule 17 changes how a date is shown, never whether a fact is checked. The day we read a source always stays in src/data/sources.ts.
- Published reports and datasets show their own publication date only. Live facts that have no publication date (a rival's price, plan limit, rating or review count) keep one short check date, once per table or entry: "Prices checked 8 December 2026." Gate 4 of the daily prompt requires this on "best", "vs" and "alternative" pages.
- Where Rule 18 changes a sentence, the truth rules still apply: a number is sourced, or it is our own sum shown on the page and called an estimate.

RULE 17: CLEAN, EXECUTIVE-GRADE SOURCE ATTRIBUTION

Cite like a flagship B2B research publication. A citation is a quiet trust anchor that verifies the number in half a second and gets out of the reader's way. It proves the data is real; it does not expose our browsing log.

Failure caught, under a benchmark table: "Source: AdsSarthi's India D2C benchmarks, published 13 May 2026, read 2 December 2026. ROAS is blended across traffic sources. Season moves every number. For fashion, AdsSarthi puts CPM at ₹80 to ₹110 from January to March and June to August, and ₹130 to ₹200 from September to November."
- Research-log clutter: two timestamps read like a student bibliography or a scraper log.
- Mixed roles: a source credit, a method note and the next insight share one block, so the reader has to untangle them.
- Repeated attribution: naming AdsSarthi again in the next sentence adds drag and makes us sound like an echo of someone else's blog.

How to write it:
1. Keep the source line minimal. It stands alone and holds only the linked report name and its publication date or year: "Source: AdsSarthi's India D2C Benchmarks, 13 May 2026."
2. Separate the credit from the insight. The source line is its own element (class mkt-blog-footnote); commentary starts in a new paragraph.
3. Own the synthesis after citing once. Credit the source once per section, on its line or inline, then interpret in TopEdge AI's own operator voice. No "According to X" or "X puts" in consecutive sentences. Name a source again only when a second source enters or a FAQ answer must stand alone.
4. Put nuance where it helps. A qualifier that changes how a metric is read (blended or paid-only ROAS) goes in the column header or the paragraph about that metric. A limit of the whole dataset (no sample size, not India) is stated once, plainly, where the reader uses the number. It is never dropped.

Clean example:
Source: AdsSarthi's India D2C Benchmarks, 13 May 2026.

Seasonality shifts every ad metric across the year. In Indian fashion, CPMs typically hold between ₹80 and ₹110 from January to March and June to August, then climb to ₹130 to ₹200 during the September to November festive surge.

Customer acquisition cost often moves in the opposite direction. Festive-season fashion CAC drops from ₹280 to ₹520 off-peak down to ₹220 to ₹420, because high buying intent turns a larger share of ad clicks into orders.

Why: search engines and AI models still get clean entity attribution (name and date) for E-E-A-T, and founders read confident analysis without tripping over research timestamps.

RULE 18: AUTHORITY WHEN MARKET DATA IS NICHE OR SPARSE (ANSWER FIRST)

Write every section as a category-leading $100M SaaS platform that understands Indian D2C unit economics, never as a freelance researcher apologising for what Google returned that day.

Failure caught, under the H2 "What Do Facebook Ads Cost for Jewellery Brands in India?": "No India source we read on 2 December 2026 publishes a jewellery CPM, CPC or CAC. The closest dataset is global."
- Poisoned answer window: AI Overviews, snippets, ChatGPT and Perplexity favour the first one or two sentences under a question H2. A negative opener says the page cannot answer its own heading.
- Self-referential audit language: "we read on 2 December 2026" exposes research mechanics and makes the brand sound small and tentative.
- Defensive trailing disclaimers: "The 1.5% conversion rate is an example, not a benchmark: use your own Shopify figure" sounds nervous, not helpful.

How to write it:
1. Lead sentence 1 with the actionable reality or working range: a concrete, self-contained answer under every question H2.
2. Bridge to proxy data with confidence. Explain how operators benchmark the niche (adjacent Indian category figures paired with a global vertical dataset) and credit that dataset cleanly. No apology, no reading date.
3. Turn formulas into founder-ready tools. Present the sum as a working model, then invite the founder to plug in their own Shopify conversion rate.
4. Stay factually honest without sounding uncertain. Call a global dataset global, and an assumed rate a working assumption, in an assertive sentence.

Honesty test for the lead sentence (all three must pass):
- The range comes out of the sum shown below it, using sourced inputs. Never widen, round or invent it to sound authoritative.
- It is called an estimate or working range, with its condition (festive season, cold traffic, conversion rate).
- If no sourced input exists at all, give the method or decision rule as the answer, or cut the section. Never supply a number.

Clean example under that H2:
Indian jewellery brands can plan for roughly ₹9 to ₹13 per click and ₹570 to ₹880 per new customer on Facebook ads in the festive season. This working estimate uses festive fashion CPMs of ₹130 to ₹200 and a 1.5% store conversion rate.

Public India-only jewellery data is limited, so growth teams pair Indian fashion CPMs with global click data. LocaliQ and WordStream (September 2026) place Apparel, Fashion and Jewelry at a 1.51% global CTR, compared with 1.93% across all industries.

You can calculate your store's target costs with two formulas:
1. CPC = CPM / (CTR x 1,000): At a ₹140 CPM and a 1.51% CTR, with the CTR entered as 0.0151, each click costs about ₹9.27.
2. CAC = CPC / Conversion rate: At a 1.5% conversion rate, a ₹9.27 click produces an acquisition cost of about ₹618.

Swap in your live Shopify conversion rate and current Meta CPM to set your own target before scaling spend.

RULE 19: ZERO-BACKTRACK READING FLOW

Scannable does not mean a low word count. It means forward momentum: the eye moves left to right and top to bottom, and takes the full meaning on the first pass without pausing, re-reading or looking back.

This rule refines Rule 11. If the two ever pull apart, Rule 19 wins: never shorten a sentence below what one easy read needs.

Two things cause backtracking:
- Telegraph writing (the word-chopping trap): deleting articles, verbs, connecting words or context to sound punchy, as in "CPM at ₹80 to ₹110" with no verb. The brain expects natural English, so the eye jumps back to rebuild the sentence.
- Winding prose (the wall-of-text trap): stacking ideas, caveats and nested clauses until the reader forgets how the sentence began.

How to write it:
1. Protect natural rhythm first. Keep every connecting word, verb and bridge the sentence needs. Shortness is a byproduct of clarity.
2. Match length to complexity. Each sentence and paragraph is exactly as long as full clarity and depth require: never chopped into fragments, never padded with filler.
3. Chain ideas. Sentence 1 gives one anchor idea, sentence 2 develops or proves it, and sentence 3, if needed, gives the takeaway. The link between them is never a guess.
4. Keep anchors close. A metric and its value sit in the same clause. The reader never scans back to learn what "it", "this" or "that figure" means.
5. Run the one-pass test on every section. Read each paragraph straight through at scanning speed. Wherever the eye slows, re-reads or fills in a word, restore the bridge word or split the idea into two complete sentences.

RULE 20: CALIBRATED PUNCTUATION, SYMBOLS AND VISUAL SIGNPOSTS

Punctuation and symbols are traffic signals for a scanning eye. Too few and sentences blur; too many and the page looks noisy and robotic.

Use them to speed reading:
1. Periods over stretched clauses. Turn one 38-word, multi-comma sentence into two complete sentences of about 16 words, without losing context.
2. Colons for labels and definitions: "Best for: Growing Indian Shopify brands scaling past 500 orders a month."
3. Commas at real clause boundaries and after introductory phrases, so two phrases are never misread as one.
4. Numerals and currency symbols as visual anchors (₹140, 1.51%, 14-day trial, 7 out of 10), not spelled-out numbers.
5. Lists for 3 or more factors, steps or comparisons. Numbered for sequences and formulas, bullets for attributes, every item in the same grammatical pattern.

Keep the balance:
1. One structural device per sentence. Never stack parentheses, slashes and several commas in one sentence. Em dashes stay banned (Rule 16).
2. No decorative noise: no emojis, ornamental dividers or symbol chains in body copy. Whitespace, headings and bold lead-in labels carry the hierarchy.
3. Breathable tables: short cells, one format for ₹ ranges and percentages in every row, no multi-sentence paragraphs in a cell.
4. One cue per job: headings announce topic shifts, short paragraphs carry the narrative, bullets unpack proof, and callouts spotlight an operator insight.

PHASE 2 PRE-SHIP CHECKLIST, ADDITIONS FROM BATCH 3

16. Each source line stands alone with name and publication date only. No "published X, read Y", and no "we read" or "read on" in visible copy; live prices and ratings carry one short "checked" date.
17. Each source is credited once per section, then interpreted in our own voice.
18. The first sentence under every question H2 is a positive, self-contained answer. No "No source...", "We could not find..." or similar opener.
19. Every estimated range is called an estimate, states its condition and can be reproduced from the sum on the page.
20. One-pass test done on every paragraph: no missing verbs or articles, no unclear "it" or "this".
21. One structural device per sentence; 3 or more parallel items are in a list; table cells share one format.

Search the draft before publishing and review every hit: "read on", "we read", ", read ", "as above", "No India source", "not a benchmark", "could not find", "According to".



=====================================================================
REFERENCE FILE: "Phase 4" (Before writing: overlap, intent, demand and the brief) - added 19 Dec 2026
=====================================================================

PHASE 4: BEFORE A SINGLE WORD IS WRITTEN (OVERLAP, INTENT, DEMAND, WINNABILITY, BRIEF)

Why this phase exists: in September to December 2026 the site published near-twin pages (three posts on "best whatsapp app for shopify", 25 festival pages from one template, 10 calendar rows that duplicated live pages). Google read the festival set as scaled content: 21 of 25 were "Discovered, currently not indexed". Every rule below is a hard stop, not advice.

4.1 STEP 0: DO WE ALREADY HAVE THIS PAGE? (HARD STOP)
1. Read seo-audit/QUERY-OWNERS.md in full. If the query or a close variant has an owner, the job is to improve the owner, never to write a new page.
2. grep titles, H1s and slugs: `grep -rni "<head term>" src/data/blogPosts*.ts src/marketing/data scripts/marketing-urls.mjs`, and search `dist/` for the phrase.
3. Search Console, query + page, last 28 days: if any page of ours already gets impressions for the query, that page owns it.
4. Open the live URL of every page that shares the head term and read its H2s. If one answers the same searcher's question, stop.
5. Different intent is allowed only with one written line in the brief saying why ("best app" is a list to buy from; "how to" is steps). The new page then never uses the owner's query in its title, H1, slug or first sentence, and links to the owner with the owner's words as anchor.
6. A feature page, landing page, docs guide or calculator counts as an owner too. A blog post never competes with /features/<x> for the product keyword (DAILY-PROMPT 5.6).
7. Add the new row to QUERY-OWNERS.md the day the page ships.

4.2 SEARCH INTENT (THE THREE Cs)
Read the live India results by hand before planning (at most 5 Google searches a day, never scripted). Record:
- Content type that ranks: blog post, landing page, App Store listing, tool, review site (G2, Capterra).
- Format: list, how-to, comparison, review, template bank.
- Angle: best, cheapest, for India, for small stores, 2027.
Match the dominant pattern: similar, not identical. If the results are App Store listings or review sites (true for "cod confirmation whatsapp shopify", "interakt alternative"), a blog post rarely wins; improve the App Store listing or skip the row.

4.3 DEMAND, FREE PROOF ONLY
Never guess a volume and never call paid keyword tools. Proof, in this order: Search Console impressions for the query family; People also ask, "People also search for" and autocomplete (hand search); Google Keyword Planner range (owner signed in); Bing keyword research; Google Trends for seasonal topics. Write which proof was used. Judge a topic by traffic potential (what the #1 page gets for all its queries), not one keyword.

4.4 BUSINESS POTENTIAL (0 TO 3) AND WINNABILITY
- 3: TopEdge AI is the solution. 2: it clearly helps. 1: a passing mention. 0: no fit. Write only 2s and 3s.
- Winnable: at least one small site in positions 3 to 10 of the India results. If the top 10 is Meta, Wati, AiSensy, G2 and Reddit only, skip the row.
- Traps never targeted: rto meaning, rto charges, cod meaning, rto calculator, bitespeed review, gokwik review, best whatsapp api provider in india, whatsapp flow template, chatbot, bulk sender, BSP, Meta Flows, glossary and "meaning" queries.

4.5 NON-COMMODITY TEST
Write down what only we can show: a price read today, our own rupee sum at 100, 500 and 1,500 orders, a real dashboard screenshot, a test we ran, a founder's judgement. If the answer is "nothing", do not write the page.

4.6 PACE (DAILY-PROMPT SECTION 0)
At most 3 New pages a week, never two in one day, never two on the same topic within 4 weeks, and none while a Google core update runs (plus 7 days after Google marks it complete). Never publish pages from one template in a batch.

4.7 THE BRIEF (WRITTEN BEFORE DRAFTING, SAVED IN THE DAY FOLDER)
Exact query phrasing (becomes title, H1, slug, start of description and first sentence); buyer and business-potential score; Step 0 result; the three Cs; demand proof; gap table from onpage-audit.mjs against the top 3 (keyword placements, H2 topics, questions, schema, links, images, word counts); the cluster (main query, supporting queries, People also ask, and which of our pages each belongs to); what all rivals miss; the one thing only we can show; sections to add; next step for the reader.

=====================================================================
REFERENCE FILE: "Phase 5" (Technical SEO for every topedgeai.com blog post) - added 19 Dec 2026
=====================================================================

PHASE 5: TECHNICAL SEO, END TO END, FOR OUR STACK

The site is a Vite React SPA prerendered to static HTML on Netlify. Google reads the prerendered HTML first; most AI crawlers never run JavaScript. Everything below is checked in dist/ and live, never in the browser view alone (a browser view hid a baked-in error fallback on 4 Dec 2026).

5.1 THE FOUR PLACES A NEW POST MUST EXIST (A POST MISSING ONE IS INVISIBLE)
1. Post data in src/data/blogPostsQ4.ts (or the post's data file); objects separated cleanly (`grep -n "^  },  {"` finds nothing; a joined line moved old posts' dates to today twice).
2. The slug in BLOG_SLUGS in scripts/marketing-urls.mjs (hardcoded; a missing slug means no sitemap entry and no prerender while every check passes).
3. Cover files public/blog/<slug>.jpg and .webp, 1200 by 675, under 100 KB.
4. Every number in src/data/sources.ts with its reading date.
Plus at least 3 contextual links out and 3 in, added the same day (`npm run check:blog` fails under 3).

5.2 HEAD TAGS (ONE OF EACH, IN THE PRERENDERED HTML)
- `<title>`: the query phrase first, " | TopEdge AI" at the end. Unique on the site. 60 characters or fewer is our display habit, not a Google rule. No year unless the page was really written or rewritten that day.
- Meta description: unique, a summary that opens with the query, 110 to 160 characters as a habit. Never a keyword list.
- Canonical: one absolute self-canonical, https://topedgeai.com/blog/<slug>, no trailing slash, present in the HTML source. Internal links point at the canonical form.
- Robots: `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1`. Never nosnippet or a low max-snippet: that removes the page from AI Overviews and AI Mode.
- Open Graph and Twitter: og:title, og:description, og:image (the 1200 by 675 cover, not a logo), og:url equal to the canonical, twitter:card summary_large_image.
- Head validity: only title, meta, link, script, style, base, noscript and template inside <head>. Any other element ends the head early and every tag after it is ignored.
- No meta keywords tag. No `<Helmet>` outside a page component (a shared Helmet deleted the canonical, robots and schema on 15 Dec 2026). scripts/check-head-survives.mjs runs in every build and live after deploy; never weaken it.

5.3 HEADINGS AND URL
- One H1, equal in meaning to the title, carrying the query phrase. H2 for main points, H3 for supporting points; every heading readable alone (Phase 2, Rule 14).
- Slug: the query phrase in lowercase words with hyphens; add -india or a year only when the query carries them. An indexed URL never changes; a slug changes only before indexing, with a 301.
- Never `#` routing, never parameters that do not change content.

5.4 STRUCTURED DATA (JSON-LD, VISIBLE TEXT ONLY)
- BlogPosting: headline, image (16x9, 4x3 and 1x1 where available, at least 50,000 pixels), datePublished and dateModified with timezone and equal to the visible dates, author as a Person whose name holds only the name with url to the author profile, publisher by @id reference to the Organization.
- BreadcrumbList: at least 2 items, equal to the visible trail (Home > Blog > Category > Post).
- FAQPage: only when the post shows a visible FAQ, text identical. It earns no rich result since May 2026; it is harmless markup, never a reason to add FAQs.
- ItemList: list posts only; no rich result for software lists.
- Never Product, never aggregateRating or review copied from the App Store, Trustpilot or anywhere else, never self-serving review markup, never WebSite on any page but the home page.
- Validate: JSON parses in dist, the Schema Markup Validator for types, the Rich Results Test after any schema change.

5.5 CONTENT IN THE HTML, NOT BEHIND JAVASCRIPT
- Every paragraph, table, FAQ answer and image is in the prerendered HTML. No `{isOpen && ...}` answers, no content loaded on click or scroll, no client-only tabs that hide text from the raw HTML.
- Prerendered HTML equals what users see after hydration (anything else is cloaking).
- Raw HTML under 2 MB (Googlebot reads the first 2 MB); our pages are under 300 KB.
- Check the built HTML of every changed page, not the browser.

5.6 IMAGES AND VIDEO
- Use <img src> (CSS backgrounds are not indexed), WebP with JPG fallback, explicit width and height (no CLS), `loading="lazy"` only below the fold, the cover eager.
- File names describe the image (whatsapp-cod-confirmation-template.webp, not image1.webp).
- Alt text says what the image really shows, in context, never stuffed; it is reviewed by a person like the title (Google's AI-content guidance).
- Real TopEdge AI dashboard screenshots from public/docs/img/, never stock photos or AI-made people. Scan every image for the Shopify bag logo.
- Video: embed the real recording on the matching post; a video gets video features only on its own watch page (/watch/...), with VideoObject (name, thumbnailUrl, uploadDate) and stable URLs.

5.7 DATES AND FRESHNESS
- Visible "Published" and "Updated" dates equal datePublished and dateModified. Never a future date.
- The updated date, dateModified and sitemap lastmod move only when the main content, structured data or links really changed. Moving dates to look fresh is a Google warning sign and makes Google ignore our lastmod.
- After every build: `git diff public/sitemap.xml` changes lastmod only on pages we meant to change.
- Pricing, comparison and best-of posts get a real refresh every 3 months, or as soon as a price changes.

5.8 INTERNAL LINKS
- The hub in the first 200 words, at least 3 related posts in body text, /pricing once, and the matching feature page or calculator where the reader needs it.
- Anchor text names the page it opens, in the owner page's words. Never "click here".
- At least 3 links in from relevant live posts, added the same day. No orphan pages.
- Never link to a URL that redirects; link to the final URL.

5.9 REDIRECTS, RETIRING AND STATUS CODES
- A 301 only to an equivalent page; with no equivalent, 410. A 301 to an unrelated page is read as a soft 404.
- Never delete a page to a 404. Retiring is the DAILY-PROMPT 10 checklist: save the object, move unique sections into the owner, repoint every internal link, remove from BLOG_SLUGS and indexnow, add the 301 and its slash variant above "# BEGIN GENERATED" in public/_redirects with date, reason and evidence, run check:blog, curl after deploy, log it in QUERY-OWNERS "Retired by merge".
- Never turn on slash 301s (they looped on 7 Nov 2026). Slash variants serve 200 with a canonical to the slash-less URL.

5.10 CORE WEB VITALS AND MOBILE
- Field targets: LCP under 2.5 s, INP under 200 ms, CLS under 0.1.
- No full-screen interstitials; one small sign-up box at most.
- Google indexes the phone version: the same content, headings, schema, alt text and meta at 375 px as at 1440 px. Tables scroll inside their own container (Phase 1, section 1).

5.11 BUILD, DEPLOY AND INDEXING
- Build with `npm run build:netlify > <log> 2>&1; echo "EXIT $?"`, then `grep -c "✖\|FAILED" <log>` must print 0. Never chain the build with `;` alone.
- Before commit: `git diff --stat` shows only intended files; restore any static page whose tracking loader a local build stripped; no em dash in the diff.
- After deploy: `BASE_URL=https://topedgeai.com node scripts/check-head-survives.mjs`, curl every changed URL (200, canonical, robots), `npm run indexnow:changed -- --submit` for changed URLs only, and give the owner the URLs for Request indexing (about 10 a day, once per change).
- Day 14: URL Inspection. Not indexed after 14 days: make it clearly more useful or merge it; never publish more of the same kind.
- Never: the Indexing API for normal pages, paid indexing services, link farms, full-sitemap IndexNow resends as a habit.

=====================================================================
REFERENCE FILE: "Phase 6" (AEO and GEO: Google AI Overviews, AI Mode, ChatGPT, Perplexity, Copilot) - added 19 Dec 2026
=====================================================================

PHASE 6: ANSWER ENGINE AND GENERATIVE ENGINE OPTIMIZATION

The base truth (Google's 2026 AI guide): AI Overviews and AI Mode use the core ranking systems plus related sub-searches (query fan-out). AEO is SEO done well. There is no special markup, file or writing style "for AI". Ahrefs: 73% of sites cited in AI Overviews also rank in the organic top 10. Ranking is the base.

6.1 ELIGIBILITY (CHECK, NEVER ASSUME)
- The page is indexed and returns 200.
- Snippets allowed: max-snippet:-1, never nosnippet or data-nosnippet on the answer.
- Search Console > Settings > AI controls > "Search generative AI" is set to Include (confirmed 19 Dec 2026; recheck monthly, read only).
- robots.txt allows OAI-SearchBot (ChatGPT search), PerplexityBot, Bingbot, Googlebot, Google-Extended and the Claude bots. Blocking OAI-SearchBot removes us from ChatGPT search.

6.2 PASSAGES AN ENGINE CAN LIFT (WRITTEN FOR THE READER FIRST)
- Answer first: the first one or two sentences under every question H2 are a complete, positive answer with the entity named and a number where one exists ("TopEdge AI's Growth plan costs ₹3,999 a month including GST on topedgeai.com"). Never "it", never a negative opener (Phase 2, Rule 18).
- Each FAQ answer stands alone if quoted without the page.
- Tables for comparisons (plan, price, cap, rating with date), because engines and readers both scan them.
- One idea per paragraph; passage ranking can rank one section of a long page, so a clear heading plus a self-contained answer is enough. Never split a page into fragments "for AI".

6.3 QUERY FAN-OUT COVERAGE
For the main query, list the 5 to 10 sub-questions a buyer asks next (cost, setup, limits, India fit, switching, risk, alternatives). Cover each in a section or a FAQ on the owner page, never as separate thin pages (one page per variation is scaled content).

6.4 ENTITY CLARITY
- Always "TopEdge AI", never bare "TopEdge". The canonical sentence word for word: "TopEdge AI is all-in-one D2C software for Shopify stores, built as one suite."
- Name what TopEdge AI does and does not do in consistent words on every page (no voice calling, no NDR handling, no partial COD, no checkout replacement). Contradictions between pages get repeated in AI answers.
- Rivals by exact brand names (Wati, AiSensy, Interakt, Gallabox, Zoko, Bitespeed, Getgabs, Kanal, GoKwik), with their own pricing pages linked.

6.5 EVIDENCE ENGINES TRUST
- Named, dated sources (Phase 2, Rules 6 and 17), our own sums shown in full, statistics and short attributed quotes. One study found statistics, quotes and citations raised AI visibility 30 to 40% (arXiv 2311.09735).
- Facts kept current: AI answers repeat wrong prices for months. Re-read every rival price on every billing view on every touch.
- 75% of pages cited by AI had been updated in the prior 12 months (Seer via Semrush): refresh comparison and best-of pages every 3 months with real changes.

6.6 TRUST SIGNALS: WHO WROTE IT AND HOW
- Byline: Moksh Patel or Smit Tilva only, linking to an author profile (ProfilePage with name, image, description, sameAs LinkedIn). Never an invented author.
- Say how we tested beside the evidence (screens, dated readings). Where readers would wonder, a short note that AI helped draft and a founder checked every fact.
- Own-product disclosure near the top of any page that ranks or recommends TopEdge AI.

6.7 OFF-SITE MENTIONS (THE STRONGEST CORRELATE OF AI VISIBILITY)
Ahrefs (Nov 2026, 10,000 brands): Reddit mentions 0.75, other web pages 0.70, YouTube 0.64. A post supports this by being worth citing: a calculator, a benchmark, a template bank people share. The owner posts real, disclosed founder answers on Reddit, Shopify Community and Quora; real listings on G2, Capterra and TrustRadius; a short YouTube screen recording embedded on the matching post. Never seeded threads, second accounts, bought mentions or hidden prompts aimed at LLMs (spam policy).

6.8 AFTER PUBLISHING: THE AI CHECK
- Search the main question by hand in Google (inside the 5-a-day limit) and read the AI Overview or AI Mode answer: are we cited, which pages are.
- Search Console Generative AI performance report for the page; Bing Webmaster Tools AI Performance report (citations, grounding queries) on Mondays.
- Never judge from one prompt; record and compare over weeks.

6.9 WHAT DOES NOT HELP (DO NOT SPEND TIME)
llms.txt for Google, Markdown copies, chunking, schema "for AI", hidden text for bots, writing differently "for AI", word-count targets. Ours are generated automatically; leave them.

=====================================================================
REFERENCE FILE: "Phase 7" (Where TopEdge AI ranks; reviews-system rules) - added 19 Dec 2026
=====================================================================

PHASE 7: RANKING LISTS, REVIEWS AND COMPARISONS

Google's reviews system covers single reviews, head-to-head comparisons and ranked lists, page by page and sometimes site-wide. Rule of record: seo-audit/DAILY-PROMPT.md section 4, gate 5.

7.1 WHERE TOPEDGE AI RANKS (OWNER, 19 DEC 2026)
- Our own category (WhatsApp apps for Shopify; WhatsApp marketing or automation for Shopify; COD confirmation and COD to prepaid; WhatsApp cart recovery; WhatsApp order updates; rival alternative, pricing and vs pages in these): TopEdge AI is entry 1, with the own-product disclosure near the top, a verdict that makes the case, its real rating, "Pair it with", and one honest "Not ideal for" line naming a real limit.
- Outside our category (order tracking pages, general marketing apps, upsell, shipping, support desks, SEO, agencies): TopEdge AI is not ranked. It appears only in a separate, disclosed "Where TopEdge AI fits" box after the list. Kanal does this on its order-tracking list; it reads as honest.
- A "Who should stay on X" or "When X fits better" section is allowed where true. Never a heading that says a rival beats TopEdge AI overall.
- Rival study, 19 Dec 2026: 24 of 24 rival listicles put the vendor #1 in its own category, none disclosed it plainly, and only Zoko gave itself real "Not ideal for" lines. Disclosure plus honest limits is our trust edge.

7.2 GOOGLE'S REVIEW CHECKLIST, APPLIED
User's point of view (an Indian Shopify founder with order volume and COD share); expertise (what each setting does in Meta and Shopify); evidence of own use (screenshots, App Store pages read on a date, sums); numbers per plan in ₹ with GST stated; what sets each option apart; which store each fits; pros and cons from our research; changes from earlier versions (price changes, renames); links to each app's own App Store page; every "best for" claim backed by a reason. A ranked list must be useful on its own.

7.3 EVERY ENTRY
Best for, Skip if (rivals) or Pair it with plus Not ideal for (TopEdge AI), price per plan read today with the check date, rating with source, count and date, one practical wrap-up line. Never claim to have used a product we have not used.

7.4 PAID OR TRADED PLACEMENT
Any link or position agreed for money, goods or a link carries rel="sponsored" and is disclosed. If unsure, ask the owner before publishing.

=====================================================================
REFERENCE FILE: "Phase 8" (Master pre-ship checklist and human sign-off) - added 19 Dec 2026
=====================================================================

PHASE 8: SHIP ONLY WHAT A PERSON HAS CHECKED

8.1 MASTER CHECKLIST (WRITE PASS OR FAIL WITH PROOF IN seo-audit/<date>/review/<page>.md)
1. Phase 4: Step 0 overlap clear; intent, demand, business potential 2 or 3, winnable, non-commodity, pace allows it.
2. Phase 2 pre-ship checklists 1 to 21 pass.
3. Phase 5: four places exist; head tags; one H1; schema valid and equal to visible text; content in raw HTML; images; dates honest; 3 links in and out; build log clean; check-head-survives passes.
4. Phase 6: answer-first passages; fan-out questions covered on this page; entity words consistent; sources named and dated; byline; eligibility intact.
5. Phase 7: ranking rule, disclosure, Best for / Skip if / Not ideal for, dated prices and ratings, rel="sponsored" where owed.
6. Spam table (SEO-AEO-REFERENCE section 4): not scaled, not thin, not a doorway, not stuffed, no hidden text, no fake dates.
7. Google's self-assessment questions (SEO-AEO-REFERENCE section 3): no "no" in the first three lists, no "yes" in the warning signs.
8. Tools: people-first-audit.mjs and claude-seo content_quality (no new flag), fact-check.mjs (every number traced), seo-diff.mjs (only intended changes), preview at 375 and 1440.
9. The ten gates of DAILY-PROMPT section 4.

8.2 HUMAN SIGN-OFF (GOOGLE: FACT-CHECK AND REVIEW ALL AI-GENERATED CONTENT)
- Claude drafts and machine-checks; a founder signs off. Claude never writes "Reviewed <name>" itself.
- The review file lists, exactly as they ship: live URL, title, description, H1, alt text, every FAQ question, each competitor fact with source link and reading date, and every UNTRACED number with its sum.
- Each new or changed page gets a row in seo-audit/SIGN-OFF-QUEUE.md the day it ships. The owner reads the page and writes "Reviewed <name> <date>" at the top of the review file and in the queue.
- Every agenda and end-of-day report lists unsigned pages older than 24 hours. A page unsigned after 48 hours is flagged to the owner first thing; while more than 3 pages wait, no New page ships.


=====================================================================
REFERENCE FILE: "Blog policy check strict follow" (Technical SEO, AEO, GEO and metadata standards)
=====================================================================

TOPEDGE AI, ADVANCED TECHNICAL SEO, AEO, GEO & METADATA OPTIMIZATION

 ROLE & OBJECTIVE

Act as a world-class Technical SEO Architect, Senior SEO Strategist, Answer Engine Optimization (AEO) Specialist, Generative Engine Optimization (GEO) Specialist, Structured Data Engineer, and Full-Stack SEO Developer.

You are working on TopEdge AI, https://topedgeai.com/

Your responsibility is to research, audit, plan, implement, and validate a comprehensive SEO, AEO, and GEO optimization system across the entire website.

This is not a request for generic SEO advice.

I want you to investigate the actual website, its source code, content, rendering architecture, current metadata implementation, structured data, URL architecture, internal linking, indexing signals, and existing blog articles.

Then implement the best technically sound solution based on current search-engine documentation and proven practices.

 Business context

TopEdge AI is a Software platform focused on Shopify and D2C e-commerce automation, customer engagement, WhatsApp Business automation, and revenue recovery.

Important product and content areas include:

- Shopify WhatsApp automation.
- Abandoned checkout and cart recovery.
- COD confirmation and RTO reduction.
- Order notifications and shipping updates.
- Shopify store website tracking
- Customer behaviour tracking
- WhatsApp marketing automation.
- Customer engagement and support.
- Shopify integrations and automation.
- Competitor alternatives and platform comparisons.
- E-commerce conversion and revenue recovery.

However, do not assume every article is about one of these topics. Understand the actual page before optimizing it.

Primary website: https://topedgeai.com/

Primary objective: Build a strong, sustainable organic search presence across Google, Bing, Google AI Overviews, Google AI Mode, and other AI-powered search and answer experiences.

Do not sacrifice content quality, accuracy, user experience, or technical correctness for keyword insertion.

---

 PHASE 1, MANDATORY RESEARCH BEFORE IMPLEMENTATION

Do not start changing code based on outdated SEO practices, assumptions, or generic AI-generated recommendations.

First, conduct proper research using live web browsing.

Read the relevant official documentation, understand the technical requirements, and cross-check recommendations before implementation.

Prioritize primary documentation over random SEO blogs.

 A. Google Search Central, Mandatory reading

Read and understand these resources:

1. Google Search Essentials:
https://developers.google.com/search/docs/essentials

2. SEO Starter Guide:
https://developers.google.com/search/docs/fundamentals/seo-starter-guide

3. Google title link best practices:
https://developers.google.com/search/docs/appearance/title-link

4. Controlling Google snippets and meta descriptions:
https://developers.google.com/search/docs/appearance/snippet

5. Canonical URL implementation:
https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls

6. Robots meta tags and snippet controls:
https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag

7. Article structured data:
https://developers.google.com/search/docs/appearance/structured-data/article

8. Breadcrumb structured data:
https://developers.google.com/search/docs/appearance/structured-data/breadcrumb

9. Website site names and WebSite structured data:
https://developers.google.com/search/docs/appearance/site-names

10. JavaScript SEO:
https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics

11. Image SEO:
https://developers.google.com/search/docs/appearance/google-images

12. XML sitemap best practices:
https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap

13. Google's generative AI search optimization guidance:
https://developers.google.com/search/docs/fundamentals/ai-optimization-guide

14. AI-generated content guidelines:
https://developers.google.com/search/docs/fundamentals/using-gen-ai-content

15. Google spam policies:
https://developers.google.com/search/docs/essentials/spam-policies

Read additional official documentation wherever required.

 B. Bing and AI search documentation

Read:

https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a

Research current Bing Webmaster recommendations for:

- Traditional search indexing.
- Search intent and content quality.
- AI grounding and citations.
- Entity recognition.
- Crawlability.
- Internal linking.
- Sitemap freshness.
- IndexNow.
- Structured data.
- Content verification and source attribution.
- Bing Copilot visibility.

Determine which recommendations are actually supported by Bing's documentation and distinguish them from third-party GEO theories.

 C. Metadata and structured data standards

Read and understand:

Open Graph Protocol:
https://ogp.me/

Schema.org:
https://schema.org/

In particular, investigate:

- Organization
- WebSite
- WebPage
- Article
- BlogPosting
- BreadcrumbList
- Person
- SoftwareApplication
- Product, where applicable

Also research the latest official X/Twitter Card documentation.

Investigate the current Google Rich Results Test, Schema Markup Validator, Google Search Console URL Inspection, and Bing Webmaster tools.

 Research requirements

For every important recommendation:

1. Find the actual official documentation.
2. Understand why the recommendation exists.
3. Verify whether it is a ranking signal, a crawling/indexing signal, a rich-result eligibility requirement, a social-sharing feature, or merely a best practice.
4. Identify whether the recommendation applies to all websites or only certain page types.
5. Check whether the recommendation is still current.
6. Do not repeat outdated SEO advice simply because it appears in popular SEO blogs.

Prepare a brief research document containing the official source, recommendation, implementation implications, and any relevant limitations.

---

 PHASE 2, COMPLETE WEBSITE AND CODEBASE AUDIT

Before changing anything, inspect the complete website and its existing implementation.

Do not assume the framework or architecture.

Identify:

- Frontend framework and version.
- Backend framework and version.
- CMS or blog-management architecture.
- Routing system.
- Database content models.
- Server-side rendering or static generation.
- Client-side rendering dependencies.
- Existing SEO libraries and metadata components.
- Existing schema-generation mechanisms.
- Existing sitemap generation.
- Robots.txt configuration.
- Current canonical URL strategy.
- Existing internal linking architecture.

Inspect the actual page source and rendered HTML.

Do not rely only on what the browser visually displays.

 Audit all page types

Inspect available routes, including:

- Homepage.
- Blog listing pages.
- Individual blog articles.
- Category pages.
- Tag pages.
- Feature pages.
- Product pages.
- Integration pages.
- Competitor comparison pages.
- Alternative pages.
- Landing pages.
- Author pages.
- Resource pages.
- Other publicly indexable URLs.

 Inspect each page's current SEO implementation

Check:

1. HTML title.
2. Meta description.
3. Canonical URL.
4. Meta robots.
5. H1 and heading hierarchy.
6. Open Graph title.
7. Open Graph description.
8. Open Graph image.
9. Open Graph URL.
10. Twitter/X card tags.
11. Article structured data.
12. Breadcrumb structured data.
13. Organization structured data.
14. WebSite structured data.
15. Author and publisher information.
16. Published date and modified date.
17. Image alt attributes.
18. Sitemap inclusion.
19. Internal links.
20. Indexability and crawlability.

Check for:

- Missing metadata.
- Duplicate titles.
- Duplicate descriptions.
- Generic descriptions.
- Keyword-stuffed titles.
- Incorrect or missing canonical tags.
- Multiple canonical declarations.
- Incorrect canonical destinations.
- Multiple title or description elements.
- Conflicting Open Graph URLs.
- Incorrect robots directives.
- Duplicate JSON-LD.
- Invalid structured data.
- Incorrect publication dates.
- Missing or inaccurate author information.
- Broken image URLs.
- Incorrect schema types.
- Inconsistent domain versions.
- HTTP versus HTTPS problems.
- Redirect chains.
- Important pages blocked from indexing.
- Important content only available after client-side JavaScript execution.

Identify all problems before making changes.

Create an audit report with URL, issue, severity, recommended fix, and implementation status.

---

 PHASE 3, BUILD AN INTELLIGENT METADATA STRATEGY

This is one of the most important requirements.

I do not want metadata generated by simply appending the company name to the article title or mechanically converting the title into a meta description.

Every page must be understood individually.

The metadata should be derived from the actual page content, search intent, target audience, subject matter, and primary keyword.

 A. Understand the page before generating metadata

For each URL:

1. Identify its page type.
2. Read the complete article or page content.
3. Identify the primary topic.
4. Identify the primary search intent.
5. Identify its intended audience.
6. Identify the primary keyword.
7. Identify important secondary keywords.
8. Identify relevant entities, brands, platforms, products, and locations.
9. Understand the unique information or value offered.
10. Identify the key question the page answers.
11. Identify the user's reason for clicking this result.
12. Examine existing internal pages targeting similar keywords.
13. Check possible keyword cannibalization.
14. Use Google Search Console query data when available.
15. Research real search-result patterns and competing pages when useful.

Do not invent search volumes, ranking positions, keyword difficulty, or search intent.

When Search Console data is unavailable, explicitly distinguish researched keyword opportunities from inferred opportunities.

 B. Title tag optimization

Generate a unique, natural, accurate title for every indexable page.

Follow these rules:

- Include the most important topic or search phrase naturally.
- Make the subject immediately understandable.
- Match the actual search intent.
- Make the title specific to the page.
- Avoid unnecessary keyword repetition.
- Avoid generic titles.
- Avoid clickbait.
- Avoid misleading superlatives.
- Avoid changing the meaning of the article to fit a keyword.
- Keep the visible H1 and title tag semantically consistent.
- Use the brand name when it improves identification and does not make the title unnecessarily long.
- Do not blindly add "| TopEdge AI" to every title.
- Do not force the exact primary keyword into every title if it produces unnatural wording.

There is no universal character limit guaranteeing correct Google title display.

Use title-length checks as editorial guidance, not a ranking rule. Consider how the title renders on actual desktop and mobile search-result previews.

The objective is relevance, clarity, uniqueness, and compelling search-result presentation.

 C. Meta description optimization

This requires particular attention.

The meta description must be written from the article's actual content, not generated from the title alone.

For every page, determine:

- What is the reader searching for?
- What problem are they trying to solve?
- What question does this page answer?
- What specific information does the page contain?
- What differentiates the page from competing search results?
- Why should someone choose this result?

Use a natural structure:

1. Introduce the main subject or search intent.
2. Communicate the page's specific value.
3. Naturally incorporate relevant supporting terms.
4. Give the reader a compelling reason to visit.

 Writing requirements

- Make every description unique.
- Keep it specific to the actual page.
- Put the most important information early.
- Use the primary keyword naturally.
- Use relevant secondary concepts only when they genuinely fit.
- Write for humans, not keyword-density tools.
- Avoid repeating the title word for word.
- Avoid awkward phrases and keyword lists.
- Avoid generic marketing language.
- Avoid unsupported statistics.
- Avoid invented pricing or product claims.
- Avoid promises that the article does not support.
- Avoid excessive promotional brand mentions.
- Make descriptions useful even when read independently of the title.

A rough 140–160-character editorial target can be used as a starting point when appropriate, but do not treat this as a fixed Google limit.

Prioritize actual meaning and snippet usefulness over character-count perfection.

Google may generate snippets from page content rather than using the supplied meta description. Therefore, the opening paragraphs and important page sections must also accurately communicate the page's subject.

 Generate and compare alternatives

For important pages, generate three candidate descriptions internally.

Evaluate them for:

- Search intent match.
- Keyword relevance.
- Accuracy.
- Readability.
- Differentiation.
- Click appeal.
- Natural language.
- Relevance to the article.

Select the strongest candidate.

Do not publish three descriptions. Publish one best description.

---

 PHASE 4, COMPLETE HTML HEAD AND META TAG IMPLEMENTATION

Create a centralized, reusable metadata implementation.

Use the existing website architecture and framework conventions.

Avoid duplicate implementations across individual components.

Ensure metadata is generated correctly for every supported page type.

 A. Core page metadata

Implement and verify the following as appropriate:

- HTML title element.
- Meta description.
- Canonical link.
- Robots directives when needed.
- HTML language attribute.
- Character encoding.
- Viewport configuration.

Important:

The title is an HTML element, not a meta tag.

Do not add unnecessary or obsolete tags just to increase the number of metadata declarations.

Do not add the obsolete meta keywords tag.

 B. Canonical URL

Implement canonical URLs carefully.

Requirements:

1. Use absolute HTTPS URLs.
2. Use the actual preferred domain.
3. Follow the existing URL and trailing-slash convention.
4. Make the URL unique and correct for each page.
5. Use self-referencing canonical URLs for indexable original pages.
6. Point duplicate or substantially equivalent URLs to their appropriate preferred version.
7. Ensure canonical URLs are not redirected unnecessarily.
8. Do not canonicalize every article to the homepage.
9. Do not canonicalize unrelated articles to one another.
10. Do not canonicalize to noindex, broken, or irrelevant pages.
11. Handle query parameters correctly.
12. Avoid inconsistent HTTP, HTTPS, www and non-www versions.
13. Make canonical URLs consistent with internal links and XML sitemaps.
14. Keep Open Graph URL aligned with the canonical URL.
15. Ensure JavaScript does not conflict with the server-rendered canonical.

Investigate how the website currently handles URL normalization before modifying it.

Never change existing slugs merely to make canonical URLs look better.

If duplicate URL versions exist, determine whether redirects, canonical declarations, or another solution is appropriate.

 C. Robots directives

Understand and implement robots directives correctly.

Differentiate:

- index.
- noindex.
- follow.
- nofollow.
- max-snippet.
- max-image-preview.
- max-video-preview.
- nosnippet.

Do not blindly add directives to every page.

Do not accidentally block important content.

Do not confuse robots.txt with meta robots.

Do not use noindex as a substitute for canonicalization.

Use explicit restrictions only when there is a real reason.

Preserve appropriate crawling and snippet eligibility for important public pages.

 D. Open Graph metadata

Implement proper Open Graph metadata for every applicable public page.

Include:

- og:title
- og:description
- og:type
- og:url
- og:image
- og:image:alt
- og:site_name
- og:locale

For articles, use article-related Open Graph properties when appropriate:

- article:published_time
- article:modified_time
- article:author
- article:section
- article:tag

Requirements:

- OG title must accurately represent the page.
- OG description must be written for social sharing.
- OG image must be relevant to that page.
- OG URL must match the canonical URL.
- OG image alt text must describe the actual image.
- Image dimensions and MIME type should be correct when provided.
- Use absolute, publicly accessible image URLs.
- Ensure the image is not blocked from social crawlers.
- Avoid broken or inaccessible social preview images.

OG title and description may be slightly different from SEO title and description if the social-sharing context warrants it.

Do not duplicate generic values across unrelated pages.

 E. Twitter/X Card metadata

Research the current official X Card specifications.

Implement the appropriate card type, typically a large image card for suitable article and landing pages.

Use applicable properties:

- twitter:card
- twitter:title
- twitter:description
- twitter:image
- twitter:image:alt
- twitter:site, if the verified account is available.
- twitter:creator, if the verified author account is available.

Make the social preview attractive, accurate and consistent with the article.

Do not invent social media handles.

 F. Other metadata

Investigate additional tags only when relevant.

Examples:

- theme-color.
- author.
- publication-related metadata.
- language and localization signals.
- verification tags.

Do not add unnecessary tags or claim that social-sharing metadata directly improves Google rankings.

---

 PHASE 5, STRUCTURED DATA / JSON-LD ARCHITECTURE

Implement structured data using JSON-LD wherever appropriate.

This should be a consistent, centralized system.

Do not randomly inject multiple schema blocks from different components without checking for duplication.

Use accurate schema types and properties based on actual page content.

 A. Organization schema

Implement suitable Organization structured data with verified information.

Use actual company information such as:

- Official company name.
- Official website.
- Company logo.
- Verified social profiles.
- Contact information when publicly available.
- Genuine brand identifiers.

Never invent addresses, awards, telephone numbers, or social profiles.

Use consistent organization identifiers across pages.

 B. WebSite schema

Implement WebSite structured data on the homepage.

Use:

- name.
- url.
- alternateName, where genuinely applicable.
- publisher relationship where appropriate.

Make sure the site name is consistent with the actual brand name and homepage content.

 C. WebPage schema

Where appropriate, define the individual page using WebPage or a more specific suitable subtype.

Use correct references to:

- URL.
- Name.
- Description.
- Breadcrumb.
- Main entity.
- Website and publisher relationships.

Avoid unnecessary duplication.

 D. Article / BlogPosting schema

For individual blog articles, implement BlogPosting or another accurate Article subtype.

Evaluate the applicability of:

- @context.
- @type.
- @id.
- headline.
- alternativeHeadline, if useful.
- description.
- image.
- datePublished.
- dateModified.
- author.
- publisher.
- mainEntityOfPage.
- url.
- articleSection.
- inLanguage.
- wordCount, if accurate.

Requirements:

1. The schema headline should agree with the actual article heading.
2. The description must accurately summarize the article.
3. Dates must match the visible publication and update information.
4. Author must be a genuine person or organization.
5. Publisher must reference the genuine organization.
6. Image URLs must point to real article images.
7. The main entity and URL must be correct.
8. Do not invent authors or credentials.
9. Never update modified dates automatically on every page request.
10. Do not use NewsArticle for ordinary blog content just to seek visibility.

 E. BreadcrumbList schema

Implement appropriate BreadcrumbList structured data.

The breadcrumb should follow the actual navigation hierarchy, rather than mechanically copying URL segments.

Use:

- @context.
- @type: BreadcrumbList.
- itemListElement.
- position.
- name.
- item URL where appropriate.

Requirements:

- Correct position numbering.
- Accurate breadcrumb labels.
- Correct destination URLs.
- Consistency with visible page breadcrumbs.
- No incorrect or imaginary categories.
- No duplicate breadcrumb schema.

Implement according to Google's current requirements.

 F. Additional schema types

Investigate other schema types only when justified by the actual page.

Examples:

- SoftwareApplication for genuine software application pages.
- Product for suitable product pages.
- Person for genuine author profiles.
- FAQPage where supported by the actual content and current search-engine eligibility requirements.
- Other applicable Schema.org types.

Do not mark up every blog post as a Product or SoftwareApplication.

Do not create fake review, rating, aggregateRating, pricing, availability, or offer information.

Do not add FAQ schema simply because an article has question headings.

Do not add schema solely to increase the amount of JSON-LD.

 G. Connect schema entities properly

Where appropriate, create a consistent entity graph using stable @id references.

For example:

- Organization.
- WebSite.
- WebPage.
- BlogPosting.
- Person.
- BreadcrumbList.

Avoid generating disconnected or conflicting entity definitions on every page.

Reuse stable company and publisher identifiers wherever appropriate.

All structured data must accurately reflect visible content and genuine website information.

---

 PHASE 6, AEO (ANSWER ENGINE OPTIMIZATION)

Optimize content to make answers easy for search engines and answer engines to understand, interpret, and reference.

Do not treat AEO as simply adding more keywords.

For each relevant article:

1. Identify the core question the article answers.
2. Provide a clear, direct answer near the beginning.
3. Use descriptive question-based headings where appropriate.
4. Put useful explanations directly under the relevant headings.
5. Define important terms clearly.
6. Use comparison tables when they genuinely improve understanding.
7. Provide step-by-step explanations for procedural topics.
8. Include factual examples where possible.
9. Use meaningful lists when useful.
10. Make each important section understandable without requiring unrelated context elsewhere.
11. Include citations and references for factual claims.
12. Make important information available as crawlable page text.
13. Maintain a clear H1, H2 and H3 hierarchy.
14. Avoid hiding essential information inside images.
15. Use descriptive internal links.
16. Explain complex product and brand relationships clearly.

For comparison articles:

- Clearly identify the platforms being compared.
- Explain the comparison criteria.
- Compare genuinely relevant features.
- Include accurate pricing only when verified.
- Clarify regional differences.
- Distinguish supported functionality from assumptions.
- Identify who each solution is appropriate for.
- Provide a useful conclusion supported by the comparison.

For technical and educational articles:

- Include useful definitions.
- Explain implementation steps.
- Address important limitations.
- Give examples.
- Cite reliable source material.

Do not generate unnecessary FAQ sections simply to target every possible search phrase.

Do not create repetitive question-and-answer pages that add no real information.

---

 PHASE 7, GEO (GENERATIVE ENGINE OPTIMIZATION)

Optimize for discoverability and citation eligibility in AI-powered search experiences, including:

- Google AI Overviews.
- Google AI Mode.
- Bing Copilot.
- Other web-grounded AI answer experiences, wherever their indexing and citation systems permit.

Follow actual published platform documentation.

Do not pretend to know private ranking systems or proprietary AI retrieval algorithms.

 GEO requirements

 1. Entity clarity

Ensure that important entities are described clearly.

For example:

- What is TopEdge AI?
- What type of platform is it?
- What problem does it solve?
- Which businesses does it serve?
- What platforms does it integrate with?
- What functionality does it actually provide?

Use consistent names and factual descriptions.

 2. Verifiable information

Prioritize:

- Original research.
- Genuine product capabilities.
- Actual screenshots.
- First-hand demonstrations.
- Real implementation examples.
- Documented statistics.
- Relevant industry references.
- Accurate product comparisons.
- Clear source attribution.

Do not manufacture expertise, case studies, or statistics.

 3. Content extraction and clarity

Structure important information so readers and search systems can identify:

- Definitions.
- Explanations.
- Comparisons.
- Processes.
- Facts.
- Supporting evidence.
- Recommendations.
- Limitations.

Keep important answers self-contained and understandable.

 4. Authority and trust

Where relevant, include:

- Genuine author profiles.
- Relevant professional experience.
- Organization information.
- Editorial transparency.
- Publication and update information.
- Primary references.
- Original product documentation.

Do not create false author credentials.

 5. Crawlability and accessibility

Ensure that important public content can be discovered, accessed, and rendered appropriately.

Investigate:

- JavaScript rendering.
- Server-side rendering.
- Semantic HTML.
- Internal link accessibility.
- Image accessibility.
- Sitemap discovery.
- Appropriate crawler access.

Do not indiscriminately open or block all AI crawlers without evaluating the site's business and content-distribution requirements.

 GEO practices to avoid

Do not:

- Invent special AI ranking meta tags.
- Add arbitrary AI-specific schema.
- Create fake third-party brand mentions.
- Stuff articles with artificial citations.
- Generate many nearly identical articles.
- Rewrite content unnaturally to sound AI-generated.
- Add unnecessary paragraphs merely to increase content length.
- Claim that llms.txt guarantees AI visibility.
- Promise ChatGPT, Gemini, or Perplexity citations.

Prioritize original, useful, verifiable and clearly structured information.

---

 PHASE 8, PAGE-TYPE-SPECIFIC METADATA SYSTEM

Build a reusable system that recognizes different page types.

Do not force one metadata formula across the entire website.

 Blog articles

Prioritize:

- Search intent.
- Article-specific title.
- Unique description.
- Article image.
- Article schema.
- Author.
- Publication and modification dates.
- Breadcrumbs.
- Internal links.

 Homepage

Prioritize:

- Brand identity.
- Main value proposition.
- Accurate site description.
- Organization schema.
- WebSite schema.
- Correct site name.
- Relevant social preview.

 Feature pages

Prioritize:

- Specific feature and user problem.
- Relevant search query.
- Accurate capabilities.
- Appropriate internal product links.
- Relevant structured data.

 Integration pages

Prioritize:

- Integration partner.
- Actual integration purpose.
- Supported workflows.
- Intended audience.
- Accurate integration relationship.

 Competitor comparison and alternative pages

Prioritize:

- Competitor name.
- Alternative or comparison intent.
- Actual differences.
- Verified pricing and capabilities.
- Transparent comparison criteria.
- Appropriate product positioning.

 Category and archive pages

Prioritize:

- Unique category identity.
- Accurate category description.
- Appropriate indexability.
- Canonical consistency.
- Breadcrumbs.

Avoid creating thousands of near-duplicate indexable archive combinations.

 Product and landing pages

Prioritize:

- Specific commercial intent.
- Genuine value proposition.
- Accurate product information.
- Relevant schema when applicable.
- Correct canonical and indexing settings.

---

 PHASE 9, ON-PAGE SEO AND CONTENT CONNECTIONS

Although this task focuses heavily on metadata and technical implementation, inspect how metadata connects with the visible page content.

Check:

- Title tag and H1 consistency.
- H1 and article subject consistency.
- Opening paragraph.
- H2 and H3 hierarchy.
- Primary keyword placement.
- Relevant secondary topic coverage.
- Image alt text.
- Descriptive image filenames.
- Image captions when useful.
- Internal linking.
- Related content.
- Contextual links to product and feature pages.
- Breadcrumb navigation.
- Author information.
- Publication dates.

Do not force the same primary keyword into every section.

Use semantic relevance naturally.

Avoid keyword-density targets as a substitute for useful content.

Do not change article content unnecessarily when a metadata-only fix is sufficient.

Flag articles with weak content, intent mismatch, cannibalization, or factual problems separately.

---

 PHASE 10, TECHNICAL SEO AND INDEXING

Audit the supporting technical infrastructure.

Investigate:

 Sitemap

- Correct sitemap location.
- Valid XML.
- Canonical URLs only.
- No broken URLs.
- No redirect URLs.
- No noindex URLs.
- Accurate lastmod timestamps.
- Appropriate sitemap index structure.
- Correct inclusion of important pages.

Do not update lastmod values without a meaningful content change.

 Robots.txt

- Correct sitemap reference.
- No accidental blocking of important assets or pages.
- Appropriate crawl rules.
- No incorrect assumptions that robots.txt controls canonicalization.

 Rendering

Check the HTML received by search crawlers.

Important metadata and primary content should be accessible through an appropriate rendering approach.

Avoid unnecessary client-side-only SEO implementations where server-rendered or statically generated output is practical.

 URL architecture

Check:

- Consistent HTTPS.
- Domain normalization.
- Trailing slash policy.
- URL parameter handling.
- Redirects.
- Duplicate routes.
- Internal link consistency.

 Page experience

Investigate:

- Core Web Vitals.
- Mobile usability.
- Image optimization.
- Loading performance.
- Layout stability.
- Accessibility.
- Semantic HTML.

Do not claim that metadata changes alone will fix technical ranking problems.

---

 PHASE 11, BUILD A CENTRALIZED SEO METADATA ENGINE

The objective is not to manually fix a handful of articles.

Build a scalable architecture that supports all current and future pages.

Inspect the existing implementation and create or improve a centralized metadata-generation system.

The system should support page-specific fields such as:

- seoTitle.
- seoDescription.
- canonicalUrl.
- robotsDirective.
- ogTitle.
- ogDescription.
- ogImage.
- ogImageAlt.
- twitterCard.
- twitterTitle.
- twitterDescription.
- twitterImage.
- articlePublishedDate.
- articleModifiedDate.
- author.
- schemaType.
- structuredData.
- breadcrumbData.
- primaryTopic.
- primaryKeyword, where managed editorially.

You do not have to store every field separately if the existing data architecture provides a better approach.

Choose a solution that is maintainable, efficient, and consistent with the current codebase.

 Dynamic generation and fallback logic

When manually written SEO metadata exists, use the approved manual value.

When metadata is missing:

1. Read the actual page title and content.
2. Determine the page type.
3. Use the relevant metadata-generation process.
4. Generate a unique, accurate fallback.
5. Validate it.
6. Avoid producing generic duplicate descriptions.

Do not use one global description for all blog pages.

Do not automatically make destructive content changes.

Do not overwrite manually approved metadata without evaluating its existing value.

Where appropriate, keep generated suggestions separate from approved production metadata so the editorial team can review them.

Build validation into the system.

---

 PHASE 12, VALIDATION AND QUALITY CONTROL

Do not consider implementation complete simply because code compiles.

Test the actual rendered output.

 Metadata validation

For each relevant URL, verify:

- Exactly one correct title element.
- Appropriate meta description.
- Correct canonical URL.
- Correct robots directives.
- Correct social metadata.
- Correct OG URL.
- Valid OG image.
- Correct Twitter/X card metadata.
- No unintended duplicate tags.
- No conflicting metadata generated by different components.

 Canonical validation

Verify:

- Canonical URL returns the expected successful response.
- Canonical URL is not redirected unexpectedly.
- Canonical URLs are consistent across internal links and sitemap.
- Canonical and Open Graph URLs agree.
- Duplicate URL versions are handled correctly.

 Structured data validation

Validate JSON-LD syntax.

Check:

- Correct schema types.
- Correct property types.
- Accurate dates.
- Accurate authors.
- Genuine publishers.
- Valid image URLs.
- Proper entity relationships.
- Correct breadcrumb positions.
- No conflicting duplicate schema.
- Consistency with visible page content.

Use:

Google Rich Results Test:
https://search.google.com/test/rich-results

Schema Markup Validator:
https://validator.schema.org/

Do not confuse valid Schema.org markup with guaranteed eligibility for a Google rich result.

 Browser and crawler validation

Inspect:

- Original HTML source.
- Rendered DOM.
- Mobile rendering.
- Actual metadata returned to crawlers.
- Response codes.
- Redirect behavior.
- Sitemap entries.
- Robots rules.

 Search platform validation

Where access is available, use:

Google Search Console:
- URL Inspection.
- Page indexing.
- Sitemaps.
- Performance reports.
- Search queries.
- Search appearance.
- Available generative AI performance reports.

Bing Webmaster Tools:
- URL inspection.
- Indexing reports.
- Crawl information.
- Sitemap submission.
- IndexNow where appropriate.

Do not claim a URL is indexed, ranked, or eligible for a feature simply because it has been technically optimized.

---

 PHASE 13, CREATE A METADATA AUDIT REPORT FOR EVERY PAGE

Once the audit is complete, generate a structured report.

Include the following columns:

| Field | Description |
|---|---|
| URL | Actual page URL |
| Page type | Blog, feature, landing page, etc. |
| Existing title | Current title |
| Recommended title | Improved title |
| Primary topic | Main subject |
| Primary keyword | Main target phrase |
| Search intent | Informational, commercial, navigational, etc. |
| Existing description | Current description |
| Recommended description | Improved description |
| Canonical URL | Correct canonical |
| OG title | Recommended social title |
| OG description | Recommended social description |
| OG image | Recommended image |
| Schema types | Applicable JSON-LD types |
| Robots | Appropriate indexing directives |
| Issues | Problems identified |
| Status | Pending, fixed, or verified |

Include an explanation when a recommendation is significantly different from the existing implementation.

Prioritize issues:

- Critical: indexing errors, incorrect canonicalization, unintended noindex, major duplicate or rendering issues.
- High: missing or incorrect metadata, schema errors, important crawling problems.
- Medium: weak titles, generic descriptions, missing relevant social information.
- Low: optional improvements and presentation enhancements.

---

 PHASE 14, IMPLEMENTATION RULES

Important development requirements:

1. Do not blindly replace existing architecture.
2. Inspect existing code before changing anything.
3. Follow current framework conventions.
4. Use reusable components and utilities.
5. Avoid duplicate metadata generation.
6. Avoid unnecessary packages.
7. Do not introduce breaking route changes.
8. Preserve existing URLs and slugs.
9. Avoid destructive database migrations.
10. Do not overwrite manually approved content without documenting it.
11. Keep schema generation deterministic.
12. Validate all dynamic values before output.
13. Escape metadata properly.
14. Handle missing images, authors, dates and descriptions safely.
15. Use absolute canonical URLs.
16. Avoid invalid or undefined URLs in JSON-LD.
17. Preserve existing site functionality.
18. Do not deploy changes automatically.
19. Run relevant tests and builds.
20. Document all changed files and implementation decisions.

If an important external service, Search Console account, or API is unavailable, identify what could not be verified.

Never fabricate validation results.

---

 PHASE 15, FINAL DELIVERABLES

I expect the following deliverables:

 1. Research report

Document the official search-engine and schema recommendations you used, including relevant source links.

Explain outdated or misleading recommendations you deliberately excluded.

 2. Complete technical SEO audit

List the issues found throughout the site and classify their severity.

 3. Metadata strategy

Explain the title-generation, description-generation, canonicalization, Open Graph, robots and structured-data strategy.

 4. Updated codebase

Implement the improvements using the existing architecture.

 5. Page-level metadata report

Provide recommended and final metadata for all audited indexable URLs.

 6. Structured data examples

Show the final valid JSON-LD structures used by each applicable page type.

 7. Validation report

Document which URLs and features were successfully tested, which issues remain, and which items require external account access.

 8. Future publishing guidelines

Provide a reusable SOP for creating and publishing SEO-optimized articles.

---

 CRITICAL STRATEGIC PRINCIPLES

Follow these rules throughout the entire project.

1. Accuracy over keyword density.

A natural and accurate title is better than a title overloaded with keywords.

2. Page relevance over generic optimization.

Every page requires metadata tailored to its actual subject and audience.

3. Content understanding over title-only generation.

Never generate a description by simply rewriting the title.

4. Search intent over keyword stuffing.

Understand what the searcher is looking for before deciding how to write metadata.

5. Useful information over SEO tricks.

Do not add unnecessary text, schema, tags, or AI-generated content merely to appear optimized.

6. Official documentation over SEO myths.

Verify technical practices against current official sources.

7. Consistency across all signals.

Title, H1, description, canonical, Open Graph, structured data, visible content and sitemap should describe the same actual page.

8. Technical correctness over unnecessary complexity.

A simple, correct, reusable implementation is better than dozens of unnecessary metadata components.

9. Originality and trust over mass production.

TopEdge AI should build genuine topical expertise, not thousands of repetitive keyword-targeted pages.

10. No guaranteed rankings.

Your responsibility is to improve technical correctness, relevance, content quality, discoverability and search presentation. No implementation can guarantee rankings, CTR, AI citations or traffic.

---

 EXECUTION INSTRUCTIONS

Work through the project in this exact order:

1. Research current official documentation.
2. Inspect the website and codebase.
3. Crawl and audit all relevant page types.
4. Identify problems and priorities.
5. Design the centralized metadata and schema architecture.
6. Generate page-specific metadata recommendations.
7. Implement the improvements.
8. Validate source HTML and rendered pages.
9. Validate structured data.
10. Test sitemap, robots, canonical URLs and indexing signals.
11. Run application tests and production build checks.
12. Generate the final audit and implementation report.

Do not stop after presenting suggestions.

Proceed with actual implementation wherever repository access and available permissions allow.

If a major architectural decision is unclear, inspect the existing project and choose the least disruptive technically correct solution. Document assumptions rather than inventing facts.

The final objective is to make TopEdge AI's entire website technically sound, search-intent-focused, semantically clear, structured-data-compliant, accessible to search crawlers, and well prepared for both traditional search engines and AI-powered search experiences.

Think like an experienced technical SEO architect responsible for a growing SaaS company's long-term organic search infrastructure, not like a tool that simply generates meta titles and descriptions.

=====================================================================
REFERENCE FILE: "Phase 3" (Daily Medium article from an existing blog post)
=====================================================================

PHASE 3: ONE MEDIUM ARTICLE A DAY (owner, 7 Dec 2026)

Goal: take one section from the table of contents of a live TopEdge AI post, write a separate, useful article on it for Medium, and send interested readers to the main post. Claude writes it; the owner posts it. Never log in or post.

Queue: seo-audit/medium/QUEUE.md in the website repo.

Pick
1. The reader is an Indian Shopify D2C founder or growth lead. Choose posts about COD, RTO reduction, cart recovery, WhatsApp costs, templates, opt-in or support. Never shipping aggregators, SEO experts, trending products or definitions.
2. Choose one section with a problem, a decision or a sum in it. Leave FAQs and "where TopEdge AI fits" alone.
3. Do not use the main post's target query as the Medium title. Medium is a bigger site and could outrank our own page. Use a narrower problem or opinion.
4. Use a different main post from the day before.

Write
5. Write it new. Never paste paragraphs from our post, and do not set a canonical link: it is a different article. It must be worth reading even if nobody clicks.
6. 500 to 900 words as a guide. Open with a real situation, reach the point within four short paragraphs, end with something the reader can do today.
7. Moksh or Smit speaks, first person only where true. Never invent a customer, a result or a personal story.
8. Every number comes from the main post or src/data/sources.ts, with its reading date. Re-check the sums.
9. Medium has no tables: use bullets. Subheadings, short quotes for message examples, no FAQ block.
10. One link to the main post, near the end, where it answers the reader's next question. Plain words for the link text, not the exact keyword. Add ?utm_source=medium&utm_medium=article&utm_campaign=medium-daily&utm_content=<topic>. No other TopEdge AI links.
11. Last lines: who the author is, that TopEdge AI is our own app, and that AI helped draft it. Medium limits the reach of undisclosed AI writing. Never use tools that hide AI writing.
12. No em dashes, no emoji, always "TopEdge AI".

Hand over in chat, ready to paste
- Title, subtitle, article, 5 Medium topics, which image to use.
- A short LinkedIn post (under 120 words) on the same idea, for the link. Do not paste the full article on other sites: copies compete with each other.
- Save the article as seo-audit/medium/<date>-<topic>.md and mark the queue row.

Skip the day and say so if nothing useful can be written. A thin article with a link is link spam under Google's rules and can get the Medium account suspended.
