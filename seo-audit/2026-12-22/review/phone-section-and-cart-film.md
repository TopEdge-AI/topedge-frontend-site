Approved: Moksh Patel (owner), 24 December 2026, in chat, as one approval for all 54 rows of the sign-off queue. Recorded by Claude on the owner's instruction.

# Review: phone section and 3D cart film (22 December 2026)

Not live yet. On branch `claude/youthful-curie-pnb3vn`, waiting for the owner's go-ahead. The owner asked for a phone mockup section like Kanal's on the feature pages, and for one feature film rebuilt in 3D.

## Pages that change
- / : new section "What your shopper sees on WhatsApp", six chats; new film in the Cart recovery tab
- /features : new cart film
- /features/journeys, /features/cod-confirmation, /features/campaigns, /features/opt-in-tools, /features/flow-builder, /features/intent-detection, /features/ai-brain : new section "What your shopper sees on WhatsApp", two or three chats each, different on every page

Titles, descriptions, H1s, FAQs and schema are unchanged on all of them.

## Please check
- All copy is in `src/marketing/data/phoneScenarios.ts`. The store (Urban Thread), the shopper (Priya), the orders and the offers are samples, the same ones the films use.
- Every product claim repeats something its own page already says. The ones to read closely:
  - Cart recovery: "Three steps, and they stop once she orders." The three steps are on /features/journeys; the stop is from the existing cart film ("Reminders stop on their own").
  - COD to prepaid: "On the Growth and Scale plans" (page FAQ).
  - Intent detection: "without using AI tokens", "5 to 10 real phrases" (page copy).
- Image alt text: "Pale blue linen shirt on a wooden hanger". The photo is cut from our own launch film.
- Film: checkout 7:44, message 8:09, paid 8:10; order #1042, Sky Linen Shirt M, ₹2,419. All sample data.

## Not run
- The claude-seo plugin was not available in this session, so its plan, verify and drift phases were skipped. The repo's own build and dist checks were run.
