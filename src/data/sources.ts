/**
 * Primary sources the blog is allowed to cite.
 *
 * The 2026-10-07 audit (seo-audit/issues.csv, TE-014) found 12 unique external
 * hosts across 101 pages, 26 of the external URLs pointing at our own
 * dashboard, and zero sources behind the RTO and COD statistics. An unsourced
 * number is the thing an AI engine will not repeat and a reader cannot check,
 * so it is also the cheapest citation signal to fix.
 *
 * Rules for this file:
 *
 *   1. First-party only. Meta's docs for Meta's rules, Shopify's docs for
 *      Shopify's behaviour, the publisher's own page for a statistic. A blog
 *      that restates the number is not a source.
 *   2. `verified` is the day a human opened the URL and read the claim off it.
 *      Re-verify before citing a number that has moved.
 *   3. `claim` is what the page actually says, in its own numbers. If a post
 *      states something this field does not support, the post is wrong, not
 *      the source.
 *
 * scripts/check-blog-sources.mjs fails the build if a blog post links to an
 * external host that is not listed here.
 */

export type Source = {
  id: string;
  url: string;
  /** Link text used in the post. */
  label: string;
  publisher: string;
  /** What this page actually states, as read on `verified`. */
  claim: string;
  verified: string;
};

export const SOURCES = {
  metaPricing: {
    id: 'metaPricing',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing',
    label: 'Meta’s WhatsApp Business Platform pricing documentation',
    publisher: 'Meta',
    claim:
      'Per-message pricing since 1 July 2025, charged on delivery, by message category (marketing, utility, authentication, service) and the recipient’s country calling code. Carries the live rate card and the volume tiers. Effective 1 October 2026 by messaging account timezone, every business phone number gets a free tier of 1,000 service messages a month and Meta charges from the 1,001st service message onward. Meta Business Agent moved to token billing on 1 August 2026 at $2.00 per million tokens. Utility and authentication volume tiers start at 25,000,000 and 750,000 messages a month, with the India utility rate falling to ₹0.1081 above the utility tier. India card: ₹0.8631 marketing, ₹0.1150 utility and authentication, ₹2.4971 authentication-international, all per delivered message. Re-read 16 November 2026: the page shows “Updated: Sep 30, 2026”, the free tier of 1,000 service messages and the INR deadline of 31 December 2026 for eligible customers, and the linked INR list-rates sheet (“effective October 1, 2026”) still lists India at ₹0.8631 marketing, ₹0.115 utility, authentication and service, ₹2.4971 authentication-international. Re-read 26 November 2026: the page now resolves to developers.facebook.com/documentation/business-messaging/whatsapp/pricing and shows “Updated: Nov 18, 2026”; the free tier of 1,000 service messages per business phone number a month (since 1 October 2026) is unchanged; eligible Indian businesses must migrate Messaging accounts to INR by 31 December 2026, after which Meta stops delivering messages of non-INR accounts. The INR list-rate file is an .xlsx download and was not opened that day. Re-read 30 November 2026: the page now dates Meta Business Agent as a pricing category to 1 July 2026 and no longer shows a 1 August 2026 date. Same reading, at developers.facebook.com/documentation/business-messaging/whatsapp/pricing (the old /docs/whatsapp/pricing/ URL 301s there): “Updated: Nov 18, 2026”; INR list-rate sheet (an .xlsx served from a .csv link) “effective October 1, 2026” lists India at ₹0.8631 marketing, ₹0.115 utility, authentication and service, ₹2.4971 authentication-international, Meta Business Agent $2.00 per million tokens; INR volume tiers: utility list rate to 25,000,000 then ₹0.1081, authentication list rate to 750,000 then ₹0.1081. Meta Business Agent: one global rate of $2.00 per million tokens, a message typically 20,000 to 25,000 tokens, about 4 to 5 US cents; Meta’s own comparison estimates a high-complexity third-party model at about 9 cents a message. Free entry point window: opened by a reply to a user who messaged from a click-to-WhatsApp ad on the Android or iOS app, may remain open for up to 7 days, no charge for marketing, utility, authentication or service messages, Meta Business Agent still charged. Pricing calendar: changes only on 1 January, 1 April, 1 July or 1 October, minimum one month’s notice for a rate card update; no India rate change listed for 1 January 2027. Re-read 4 December 2026: the page now shows “Updated: Dec 2, 2026” and publishes a new file, “INR rates effective Jan. 1, 2027”, which did not exist on 30 November. Read from that file (.xlsx) on 4 December 2026: India stays at ₹0.8631 marketing, ₹0.115 utility, authentication and service, ₹2.4971 authentication-international, so no India rate changes on 1 January 2027. Its volume-tier sheet keeps the India utility and authentication list rate to 25,000,000 messages a month then ₹0.1081, and adds deeper steps (₹0.1012 above 50,000,000, ₹0.0943, ₹0.0874 and ₹0.0805 above 300,000,000); marketing has no volume tiers. Meta has 47 markets on the rate card as of 1 October 2026. Utility templates in an open service window were free from 1 July 2025 and charged again from 1 October 2026. No payment method: service messages delivered only within the free tier. Re-read 12 December 2026: the page shows “Updated: Dec 11, 2026”. The INR list-rate sheet (“effective October 1, 2026”) still lists India at ₹0.8631 marketing, ₹0.115 utility, authentication and service, ₹2.4971 authentication-international, Meta Business Agent $2.00 per million tokens. The “INR rates effective Jan. 1, 2027” sheet lists India at the same five rates, and the page says “INR rate card: No change to rates for messages to India in INR”. Eligible Indian customers must migrate all Messaging accounts to INR by 31 December 2026; as of 1 January 2027 Meta no longer delivers messages of their non-INR accounts. Re-read 14 December 2026: the page still shows “Updated: Dec 11, 2026”; its section “Rate cards effective January 1, 2027” says “USD rate card: Rates decrease for messages to India and Indonesia” and “INR rate card: No change to rates for messages to India in INR”. The free entry point window “may remain open for up to 7 days”. Eligible Indian customers must migrate all Messaging accounts to INR by 31 December 2026. Re-read 15 December 2026 (“Updated: Dec 11, 2026”): first 1,000 service messages a month free per number; INR rate card effective 1 January 2027 shows no change for messages to India. Re-read 22 December 2026 (“Updated: Dec 15, 2026”) with Meta’s India price tool in INR: marketing ₹0.8631, utility and service ₹0.1150; utility volume tiers start above 25,000,000. Unchanged. Re-read 23 December 2026 (“Updated: Dec 15, 2026”) with Meta’s India price tool in INR: marketing ₹0.8631, utility, authentication and service ₹0.1150. Unchanged. Re-read 24 December 2026 (“Updated: Dec 15, 2026”) with Meta’s India price tool in INR: marketing ₹0.8631, utility and service ₹0.1150; first 1,000 service messages a month free per business phone number; no India change in INR on 1 January 2027. Unchanged. Re-read 28 December 2026 (“Updated: Dec 15, 2026”) with Meta’s India price tool in INR: marketing ₹0.8631, utility, authentication and service ₹0.1150. Unchanged. Re-read 1 January 2027: the page shows “Updated: Dec 15, 2026”. “INR rate card: No change to rates for messages to India in INR”; “USD rate card: Rates decrease for messages to India and Indonesia”, applied at 12am by WhatsApp Business Account timezone; messages from non-INR accounts of eligible Indian customers are no longer delivered as of 1 January 2027. Meta’s price tool in INR the same day: India marketing ₹0.8631, utility, authentication and service ₹0.1150.',
    verified: '2027-01-01',
  },
  metaTemplates: {
    id: 'metaTemplates',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview',
    label: 'Meta’s message template guidelines',
    publisher: 'Meta',
    claim:
      'Template fundamentals: how templates are categorised, reviewed and approved, and what gets a template rejected.',
    verified: '2026-10-21',
  },
  whatsappPolicy: {
    id: 'whatsappPolicy',
    url: 'https://whatsappbusiness.com/policy/',
    label: 'the WhatsApp Business Messaging Policy',
    publisher: 'WhatsApp',
    claim:
      'Businesses may message a person only where that person gave their number and gave opt-in permission to receive messages. The business is responsible for the opt-in method. Re-read 15 December 2026: WhatsApp may limit or remove access after significant negative feedback or policy violations. Re-read 25 December 2026: the page now shows “Last updated: January 1, 2026”; the opt-in rule and the negative-feedback wording are unchanged.',
    verified: '2026-12-25',
  },
  whatsappClickToChat: {
    id: 'whatsappClickToChat',
    url: 'https://faq.whatsapp.com/5913398998672934',
    label: 'WhatsApp’s click to chat help page',
    publisher: 'WhatsApp',
    claim:
      'Titled "How to use click to chat". States click to chat "allows you to begin a chat with someone without having their phone number saved". Format: "Use https://wa.me/<number> where the <number> is a full phone number in international format" and "Omit any zeroes, brackets, or dashes when adding the phone number in international format" (use https://wa.me/1XXXXXXXXXX, not https://wa.me/+001-(XXX)XXXXXXX). Pre-filled message: https://wa.me/whatsappphonenumber?text=urlencodedtext, and "To create a link with just a pre-filled message, use https://wa.me/?text=urlencodedtext". "Click to chat works on both your phone and WhatsApp Web."',
    verified: '2026-11-15',
  },
  shopifyAbandoned: {
    id: 'shopifyAbandoned',
    url: 'https://help.shopify.com/en/manual/promoting-marketing/create-marketing/abandoned-checkouts',
    label: 'Shopify’s own abandoned checkout documentation',
    publisher: 'Shopify',
    claim:
      'A checkout counts as abandoned when it stays incomplete for more than ten minutes after the customer has given their email. Recovery emails are available on the Online Store and Buy Button channels only. Re-read 24 November 2026 (now served at help.shopify.com/en/manual/promoting-marketing/create-marketing/abandoned-checkouts): the ten-minute rule after the email is given is unchanged. Re-read 24 December 2026: more than ten minutes after the customer has provided their email. Unchanged. Re-read 28 December 2026: the ten-minute rule is unchanged; abandoned checkouts older than three months are deleted automatically.',
    verified: '2026-12-28',
  },
  shopifyAbandonedApi: {
    id: 'shopifyAbandonedApi',
    url: 'https://shopify.dev/docs/api/admin-graphql/latest/queries/abandonedCheckouts',
    label: 'Shopify’s abandonedCheckouts GraphQL Admin API reference',
    publisher: 'Shopify',
    claim:
      'abandonedCheckouts returns a paginated list of abandoned checkouts, where a checkout counts as abandoned once a customer has given contact information and not completed the purchase. The list covers both abandoned and recovered checkouts. Arguments: first, after, last, before, query, reverse, savedSearchId, sortKey. Fields on the returned object include abandonedCheckoutUrl, billingAddress, completedAt and createdAt. A companion abandonedCheckoutsCount query returns a count with a precision value and an optional limit.',
    verified: '2026-10-30',
  },
  baymardCart: {
    id: 'baymardCart',
    url: 'https://baymard.com/blog/cart-abandonment-rate',
    label: 'Baymard Institute’s cart abandonment list',
    publisher: 'Baymard Institute',
    claim:
      '70.22% average documented online shopping cart abandonment rate, averaged across 50 published studies. Page last updated 22 September 2025. Re-read 2 December 2026 (page last updated 28 October 2026): 70.22% unchanged; 42% of US online shoppers have abandoned simply because they were browsing; excluding those, reasons are extra costs too high (shipping, tax, fees) 40%, delivery too slow 20%, did not trust the site with card details 19%, site wanted an account 18%, too long or complicated checkout 17%, site errors 17%, returns policy 13%, could not see total cost up front 12%, card declined 10%, not enough payment methods 9%. US survey data. Re-read 24 December 2026 (page updated 28 October 2026): 70.22%, 50 studies. Unchanged. Re-read 28 December 2026: 70.22%, 50 studies. Unchanged.',
    verified: '2026-12-28',
  },
  unicommerceRto: {
    id: 'unicommerceRto',
    url: 'https://unicommerce.com/india-d2c-report-2026-april/',
    label: 'Unicommerce’s India D2C Report 2026',
    publisher: 'Unicommerce',
    claim:
      'RTO of 39.2% at the November 2025 festive peak falling to 25.6% in January 2026 and 21.0% by March 2026 among brands running prepaid incentives, pincode-level courier routing and pre-dispatch address verification, built from 410M+ shipments across 6,000+ brands. Festive-quarter COD returns around 58% against under 15% for prepaid. Tier-2 and Tier-3 cities drove 66% of incremental order volume in FY26. Re-read 26 November 2026: 6,000+ brands, 410M+ shipments, FY2026; RTO 39.2% at the November 2025 festive peak, 25.6% January, 21.0% March 2026 for brands running all three changes (prepaid incentive at checkout, pin-code-level courier routing on delivery performance, address verification before dispatch); “During the festive quarter, COD orders returned at 58%. Prepaid orders? Under 15%.”; a prepaid incentive “converts 20 to 30% of COD intenders”; “66% of your next wave of customers lives outside a metro” (the Tier 2 and 3 finding itself is behind the report download). Re-read 29 November 2026: unchanged; the page frames 39% as where some brands still were (“21% RTO some brands reached by March. Others were still at 39%.”) and cites one brand that went from 39% in November to 21% in March, so 39.2% is not labelled a national average. Re-read 21 December 2026: 58% against under 15%, and “20 to 30% of COD intenders”, unchanged. Re-read 26 December 2026: unchanged on 39.2%, 25.6%, 21.0%, 58% against under 15%, 410M+ shipments, 6,000+ brands; the open text says Tier 2 and 3 cities “drove 66% of incremental order volumes in FY26”.',
    verified: '2026-12-26',
  },
  amazonShippingRto: {
    id: 'amazonShippingRto',
    url: 'https://shipping.amazon.in/blog/what-is-rto-how-to-reduce-return-to-origin',
    label: 'Amazon Shipping India’s RTO cost breakdown',
    publisher: 'Amazon Shipping India',
    claim:
      'One RTO parcel costs ₹180 to ₹240 in direct logistics: forward shipping ₹60 to ₹100, reverse logistics ₹50 to ₹80, repackaging and quality check ₹20 to ₹40, inventory holding in transit ₹10 to ₹20. That total excludes acquisition cost, and the page notes ₹450 to ₹680 spent acquiring a customer who then refuses at the door. Orders attempted within 1 to 2 days had 22% RTO, rising to 35% when attempted after 5+ days. Vadodara recorded the lowest city RTO at 18%. Re-read 26 November 2026: ₹180 to ₹240 logistics-only cost per RTO (forward, reverse, handling), labelled an illustrative industry estimate from bepragma.ai 2025; ₹450 to ₹680 acquisition cost for a buyer who refuses at the door; Shipway ShipNotes FY25: about 26% RTO on COD and non-prepaid orders against under 2% prepaid, as high as about 35% in some cohorts and cities; orders attempted within 1 to 2 days 22% RTO, 35% after 5+ days (Shipway). The Vadodara 18% line is no longer on the page. Re-read 29 November 2026 (page dated 12 June 2026): unchanged, and the Vadodara 18% line is in the FAQ answer “Which cities in India have the highest RTO rates?” with Patna, Srinagar, Jaipur, Varanasi, Ranchi, Jammu, Meerut, Guwahati, Visakhapatnam and Nashik among the higher rates (Shipway ShipNotes FY25). Also: orders of ₹500 to ₹1,000 see the highest RTO, 28%, against 25% below ₹500 and 24% above ₹1,000 (Shipway ShipNotes FY25); overall RTO rate = RTO orders ÷ shipped orders, tracked separately for COD and prepaid; an overall RTO persistently around 20% or more is a signal to review checkout, verification, first-attempt performance and NDR follow-up. Re-read 21 December 2026: 25%, 28%, 24%, 22% against 35% and ₹180 to ₹240 unchanged. Re-read 26 December 2026: (updated 15 June 2026) unchanged on every figure above, including the ₹180 to ₹240 total, order-value bands (25%, 28%, 24%) and the ~20%+ warning line.',
    verified: '2026-12-26',
  },
  amazonShippingTrueCost: {
    id: 'amazonShippingTrueCost',
    url: 'https://shipping.amazon.in/blog/true-cost-of-shipping-per-order-india',
    label: 'Amazon Shipping India’s true cost per order breakdown',
    publisher: 'Amazon Shipping India',
    claim:
      'Worked ₹799 women’s cotton kurta example. Packaging ₹13 (₹10 mailer, ₹2 tape, ₹1 label). Volumetric weight (32 x 25 x 5) / 5,000 = 0.80 kg billed at the 1 kg slab, so ₹85 national freight on a 300g product. COD remittance fee ₹30. Amortised RTO cost ₹38 (30% x ₹125 incremental reverse cost). Support time ₹13 (40% touch rate x ₹32 per interaction, being 20 minutes at ₹96/hr). Visible costs ₹128, true total ₹179 against the ₹85 the seller sees. Re-read 26 November 2026: unchanged, including the ₹32 per support interaction (20 minutes at ₹96 an hour for entry-level support at ₹20,000 a month) and the note that this cost falls near zero with automated tracking notifications and WhatsApp delivery confirmations; COD remittance ₹30 per parcel or 1.5% of product value, whichever is higher. Re-read 21 December 2026: ₹30 or 1.5%, ₹38 and ₹125 unchanged. Re-read 23 December 2026: ₹179 total and ₹38 RTO unchanged; each returned COD order put at ₹180 to ₹240. Re-read 25 December 2026: unchanged (₹179 worked example, ₹32 per interaction, 40% touch rate).',
    verified: '2026-12-25',
  },
  amazonShippingNdr: {
    id: 'amazonShippingNdr',
    url: 'https://shipping.amazon.in/blog/what-is-ndr-in-shipping-india',
    label: 'Amazon Shipping India’s NDR resolution guide',
    publisher: 'Amazon Shipping India',
    claim:
      'Nearly every failed delivery not resolved within 36 hours of the NDR being raised ends in cancellation and RTO. Indian courier SLAs typically allow 24 to 48 hours between delivery attempts, most couriers make two to three attempts, and the page advises contacting the buyer within 2 to 4 hours of the NDR. Re-read 26 November 2026: the 36-hour rule is now attributed to ClickPost’s NDR and RTO guide; contact the buyer within 2 to 4 hours; most couriers make two to three attempts; 24 to 48 hours between attempts. Re-read 29 November 2026 (page dated 13 August 2026): unchanged. Re-read 26 December 2026: (updated 17 August 2026) unchanged on 36 hours, two to three attempts and 24 to 48 hours between attempts.',
    verified: '2026-12-26',
  },
  firstResortReturns: {
    id: 'firstResortReturns',
    url: 'https://www.firstresort.in/blogs/research/fashion-ecommerce-returns-rto-india-2026',
    label: 'First Resort’s 2026 India fashion returns and RTO research',
    publisher: 'First Resort',
    claim:
      'Citing ClickPost: ₹150 to ₹300 direct logistics per RTO parcel and ₹450 to ₹900 fully loaded once written-off acquisition spend is counted. Category RTO bands: fashion and apparel 25% to 40%, beauty and personal care 18% to 25%, furniture and large goods 15% to 20%, electronics 10% to 15%, FMCG and consumables 8% to 12%. Citing GoKwik: COD RTO near 26% against prepaid under 2%, with 60% to 70% of RTOs stemming from low buying intent rather than logistics failure. Re-read 26 November 2026: GoKwik attributes 60-70% of RTOs to low buying intent and only 20-25% to genuine logistics issues; GoKwik puts India’s average RTO at 23.18% across 180M+ shoppers; COD RTO near 26%, prepaid under 2%; ClickPost estimates 58-65% of Indian e-commerce orders are still cash-paid; ClickPost ₹150-300 direct and ₹450-900 fully loaded per RTO parcel. Re-read 29 November 2026 (published 15 August 2026): unchanged; also Unicommerce FY23 COD returns 20.9% against 5.8% prepaid. Re-read 26 December 2026: unchanged (15 August 2026). Its category bands and ₹450 to ₹900 come from ClickPost’s guide to RTO tools, which calls the bands “commonly reported industry figures” and directional, not its own data. It does not say which payment methods they cover.',
    verified: '2026-12-26',
  },
  clickpostRtoStats: {
    id: 'clickpostRtoStats',
    url: 'https://www.clickpost.ai/blog/ecommerce-rto-statistics-india',
    label: 'ClickPost’s Ecommerce RTO Statistics India 2026',
    publisher: 'ClickPost',
    claim:
      'Read 26 December 2026 (updated 9 November 2026). ClickPost FY2026 D2C network, brands with 1,000+ COD shipments: COD RTO 37.51%, prepaid 5.28%. COD RTO bands by category: fashion and apparel 21% to 32% (top quartile below 21%), health, wellness and nutraceuticals 18% to 29% (below 18%), beauty and personal care 18% to 27% (below 18%), home and lifestyle 16% to 25% (no top quartile given). All payment modes, October and November 2025, 35.8 million orders: metro 6.6%, Tier 1 8.1%, Tier 2 11.5%, Tier 3 12.0%. Loaded cost of one RTO about ₹350 on a ₹1,200 order, range ₹285 to ₹490. 41% of orders prepaid in 2025. No band for electronics, furniture or FMCG. The network COD average is above every category band and the page does not explain it.',
    verified: '2026-12-26',
  },
  clickpostRtoTools: {
    id: 'clickpostRtoTools',
    url: 'https://www.clickpost.ai/blog/rto-reduction-tools',
    label: 'ClickPost’s guide to RTO reduction tools',
    publisher: 'ClickPost',
    claim:
      'Read 26 December 2026 (updated 20 November 2026). “The ranges below reflect commonly reported industry figures for 2026”, to be treated as directional: fashion and apparel 25% to 40%, beauty 18% to 25%, electronics 10% to 15%, FMCG 8% to 12%, furniture and large goods 15% to 20%. Direct logistics ₹150 to ₹300 per RTO, ₹450 to ₹900 with acquisition cost on a ₹1,000 order. Cash is roughly 58% to 65% of Indian ecommerce orders.',
    verified: '2026-12-26',
  },
  baseRtoCategories: {
    id: 'baseRtoCategories',
    url: 'https://base.com/en-IN/blog/rto-rate-by-product-category-india/',
    label: 'Base.com’s RTO rates by product category in India',
    publisher: 'Base.com',
    claim:
      'Read 26 December 2026 (published 3 December 2026). COD RTO by category: beauty and personal care 8% to 14%, branded fashion 20% to 30%, value fashion 30% to 40%, electronics 10% to 18%, FMCG 4% to 8%. Says the ranges are derived from Shipway FY25, Unicommerce, TrackVid/IBEF and Pragma, without saying which number came from which.',
    verified: '2026-12-26',
  },
  gokwikRto: {
    id: 'gokwikRto',
    url: 'https://www.gokwik.co/blog/what-is-return-to-origin-rto-in-ecommerce',
    label: 'GoKwik’s guide to RTO in ecommerce',
    publisher: 'GoKwik',
    claim:
      'Read 29 November 2026 (page dated 7 June 2026, by GoKwik’s Director of Product Program): “India’s average RTO rate is about 23.18%, according to GoKwik’s analysis and internal data (based on 180 Mn+ shoppers), tier III cities contribute to the maximum number of returns to origins. On a state level, shoppers from Bihar cause the highest number of RTOs, at about 34.06% annually.” Also: 60-70% of RTOs stem from low buying intent and only 20-25% from logistics issues. GoKwik sells a COD and RTO product suite, so these are vendor network figures. Re-read 26 December 2026: (page now dated 24 December 2026) unchanged: 23.18%, 180 Mn+ shoppers, Bihar about 34.06%, 60-70% low intent, 20-25% logistics.',
    verified: '2026-12-26',
  },
  adssarthiD2cBenchmarks: {
    id: 'adssarthiD2cBenchmarks',
    url: 'https://adssarthi.com/blog/d2c-performance-marketing-benchmarks-india-2026.html',
    label: 'AdsSarthi’s India D2C ad benchmarks 2026',
    publisher: 'AdsSarthi',
    claim:
      'Read 2 December 2026 (published 13 May 2026 by Rohtash Tiwari, founder of AdsSarthi, an agency). “Median ranges across Indian D2C brands spending ₹2L–₹50L/month on Meta and Google combined”; no brand count or sample size; no jewellery category. Annual averages (Meta): Fashion & Apparel CPM ₹90–140, CTR 1.3–2.0%, CPC ₹6–10, Meta ROAS 3.0–4.5x, blended CAC ₹260–490, AOV ₹900–1,800 (off-peak CPM ₹80–110, CAC ₹280–520; festival peak CPM ₹130–200, CAC ₹220–420). Beauty & Skincare CPM ₹110–180, CTR 1.6–2.4%, CPC ₹7–11, ROAS 3.2–5.2x, CAC ₹300–560, AOV ₹700–1,400. Health & Wellness CPM ₹95–145, CTR 1.4–2.1%, ROAS 2.8–4.2x, CAC ₹320–660. Food & Gourmet CPM ₹80–120, CTR 1.5–2.3%, ROAS 2.5–4.0x, CAC ₹190–420. Home Décor & Furniture CPM ₹95–145, CTR 1.0–1.6%, ROAS 2.8–4.4x, CAC ₹550–1,300, AOV ₹2,800–9,000. Consumer Electronics CPM ₹130–200, CTR 1.1–1.8%, ROAS 3.2–5.5x, CAC ₹750–1,900, AOV ₹2,500–10,000. Off-peak = Jan to Mar and Jun to Aug; peak = Sep to Nov. The author calls them “calibration anchors, not hard targets”; the FAQ gives some CPM ranges that differ from the tables.',
    verified: '2026-12-02',
  },
  nicoDigitalMetaCost: {
    id: 'nicoDigitalMetaCost',
    url: 'https://www.nicodigital.com/performance-marketing/meta-ads-cost-in-india-cpm-cpc-benchmarks/',
    label: 'Nico Digital’s Facebook ads cost in India by industry',
    publisher: 'Nico Digital',
    claim:
      'Read 2 December 2026 (dated 13 November 2026, by Aditya Kathotia, an agency founder). Compiles Paid Media World (Jan 2026), upGrowth (Sep 2026), Vgraple and Scalify Labs; “No third-party guide publishes a sample size”; ranges are “a planning band, not a quote”. Ecommerce / D2C (general): CPM ₹120 to 240, CPC ₹4 to 16, CPA ₹180 to 450 (up to ₹300 to 1,500 per purchase). Fashion and apparel D2C: CPM ₹80 to 140, CPC ₹4 to 11, CPA ₹280 to 480 (Paid Media World, Jan 2026). CPM by audience (Scalify Labs): broad India-wide ₹15 to 35, lookalike 1 to 3% ₹40 to 90, website visitors ₹50 to 120.',
    verified: '2026-12-02',
  },
  localiqFacebookBenchmarks: {
    id: 'localiqFacebookBenchmarks',
    url: 'https://localiq.com/blog/facebook-advertising-benchmarks/',
    label: 'LocaliQ and WordStream Facebook ad benchmarks',
    publisher: 'LocaliQ (WordStream)',
    claim:
      'Read 2 December 2026 (last updated 23 September 2026; data window, sample and geography not stated; not India-specific). Traffic campaigns, all industries: CTR 1.93% (prior year 1.71%), CPC $0.60 (prior $0.70). By industry: Apparel / Fashion & Jewelry CTR 1.51%, CPC $0.71; Beauty & Personal Care 2.73%, $0.50; Furniture 1.90%, $0.64; Health & Fitness 1.86%, $0.64; Home & Home Improvement 1.76%, $0.63; Restaurants & Food 2.68%, $0.45; Shopping, Collectibles & Gifts 1.88%, $0.59. Lead campaigns, all industries: CTR 2.70%, CPC $1.80, conversion rate 8.54%, cost per lead $27.39.',
    verified: '2026-12-02',
  },
  metaAdsPricing: {
    id: 'metaAdsPricing',
    url: 'https://www.facebook.com/business/ads/pricing',
    label: 'Meta’s Facebook and Instagram ads pricing overview',
    publisher: 'Meta',
    claim:
      'Read 2 December 2026: “The recommended practice is to start with at least $5 for your budget and to choose a duration over six days.” Also: “Set a sufficient budget to use over the course of at least seven days.” Cost factors named: campaign objective, budget, and “ad specifications (ad quality, bidding strategy, and performance goal)”; “there isn’t a one-size-fits-all answer”.',
    verified: '2026-12-02',
  },
  wittelsbachMetaBenchmarks: {
    id: 'wittelsbachMetaBenchmarks',
    url: 'https://www.wittelsbach.ai/blog/meta-ads-benchmarks-for-e-commerce-brands-2026/',
    label: 'Bach.ai’s Meta ads benchmarks for Indian ecommerce',
    publisher: 'Bach.ai',
    claim:
      'Read 2 December 2026 (published 14 May 2026, updated 2 October 2026). Publishes no category CPM, CPC, CPA or ROAS and says it found “no named public source” for them; only CTR from LocaliQ. Gives formulas: CPC = CPM ÷ (CTR × 1,000); break-even ROAS = 1 ÷ contribution margin, with the example that a 2.4x ROAS loses money at a 35% margin (break-even about 2.86x).',
    verified: '2026-12-02',
  },
  gokwikPricing: {
    id: 'gokwikPricing',
    url: 'https://www.gokwik.co/pricing',
    label: 'GoKwik’s pricing page',
    publisher: 'GoKwik',
    claim:
      'Read 2 December 2026 on all seven product tabs (the URL 307s to ?_gc=1). Kwik Checkout: Emerging, “Platform Fees ₹3000 / month, 0 - 2000 Orders/month”, “COD 3.5%”, “Applicable on all transactions”, “PA charges, as applicable”; features include one click checkout, RTO risk profiling, smart COD suite, address prefill, COD blocking and restriction, COD verification, partial COD, dynamic COD rules, prepaid nudges; Enterprise “Custom” for more than 2,000 orders a month. Kwik Engage: Growth “Starting ₹3.8K / month + usage charges” (WhatsApp marketing, broadcast campaigns, DIY automations, segmentation, smart retry, chat panel, DIY chatbot builder, email support); Pro “Starting ₹30K / month + usage charges” (adds Facebook + Instagram, SMS + email, KwikPass integration, Kwik Insights, AI chatbot, custom automations, RFM and cohort analysis, A/B testing, dedicated success manager); Enterprise Custom (adds AI Calling, custom events, live segments, app integrations, custom chatbot). Kwik Ads: Essential, Custom. Kwik Pass: Basic Free (5,000 login credits a month), Premium ₹2,000 a month (20,000 login credits), Scale Custom. GoKwik Cart (USD, 14-day trial): Essential $19.99 up to 500 orders, Grow $39.99 for 501 to 2,000, Pro $69.99 for 2,001 to 5,000, Scale $99.99 for 5,001 to 10,000, Enterprise $149.99 above 10,000. Return Prime (15-day trial): Grow ₹2,000 a month for 60 requests, ₹5,000 for 180, ₹10,000 for 450, $0.49 per additional request; Scale Custom above 450. Kwik AI Popups: Starter Free, unlimited visitors. No per-message Kwik Engage rate and no tax line anywhere on the page. Checkout card also lists “220M+ Shoppers network intelligence”. Footer: “Trusted by 20,000+ Brands”. Re-read 28 December 2026 on all seven tabs, with every GoKwik Cart order band and Return Prime request band clicked: every price above is unchanged.',
    verified: '2026-12-28',
  },
  gokwikTerms: {
    id: 'gokwikTerms',
    url: 'https://www.gokwik.co/terms',
    label: 'GoKwik’s terms of use',
    publisher: 'GoKwik',
    claim:
      'Read 2 December 2026. Kwik Checkout tab, effective 01/10/2025: “All fees are exclusive of applicable taxes, and GoKwik shall levy and collect such taxes on the fees as required under applicable law”; monthly invoices; disputes within ten days. Kwik Engage tab, section 3.4 Taxes: “You are responsible for all taxes (including without limitation for GST) associated with your use of the Service”. Kwik COD App tab, effective 5 May 2025: paid subscriptions approve a usage-charge cap in Shopify Billing; where Address Prefill is used and 50% or fewer of prepaid orders go through the GoKwik Prepaid Payments app, a usage charge of 2.5% of order value (post-discount) “may be applied” to prepaid orders not processed through it; the same test on COD orders gives 0.5% of order value; custom rates may override 2.5% and 0.5%. Re-read 28 December 2026: the tax lines of Kwik Checkout and Kwik Engage and the 2.5% and 0.5% address prefill clause of the Kwik COD App are unchanged.',
    verified: '2026-12-28',
  },
  kwikEngageAppStore: {
    id: 'kwikEngageAppStore',
    url: 'https://apps.shopify.com/kwikengage',
    label: 'KwikEngage on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 2 December 2026. “KwikEngage: Whatsapp Marketing” by GOKWIK COMMERCE SOLUTIONS PRIVATE LIMITED c/o Fineshift Software Inc., launched 13 January 2025, rated 4.8 from 304 reviews. “Growth - India ₹3,691.57 INR / month, 14-day free trial. India businesses, billed monthly. Additional channel charges per usage.” “Pro - UK, EU, RoW ₹24,918.09 INR / month”. INR figures are Shopify’s estimates at 1 INR = 0.0108 USD; billed in the store’s billing currency. Works with Gokwik Checkout, Klaviyo, Facebook, Instagram. Feature tags include cart recovery and COD verification. On 1 December 2026 the Growth estimate was ₹3,718.16. Re-read 28 December 2026: rated 4.8 from 326 reviews; “Growth - India ₹3,902.80 INR / month”, 14-day free trial, additional channel charges per usage; “Pro - UK, EU, RoW ₹30,200.25 INR / month”; estimates at 1 INR = 0.0108 USD.',
    verified: '2026-12-28',
  },
  kwikCheckoutAppStore: {
    id: 'kwikCheckoutAppStore',
    url: 'https://apps.shopify.com/kwikcheckout',
    label: 'Kwik COD & Checkout on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 2 December 2026. Kwik COD & Checkout by GoKwik Commerce Solutions Pvt. Ltd. c/o Fineshift Software Inc., launched 17 May 2024, rated 4.7 from 397 reviews (363 five-star, 11 four-star, 2 three-star, 0 two-star, 21 one-star). One plan, Emerging, $35 a month (Shopify estimate ₹3,230.12 at 1 INR = 0.0108 USD), “3.5% applicable on transactions by payment aggregator”; features COD management, RTO intelligence data, RTO interventions, block COD for unlimited pincodes, discount and gift card application, UI customisation, order notifications, address prefill. Re-read 16 December 2026 from India: rated 4.7 from 391 reviews; one plan, Emerging, ₹3,226.43 a month as Shopify’s estimate ($35 in the page HTML) plus “3.5% applicable on transactions by payment aggregator”; features list COD management, RTO intelligence, partial COD, COD fees and address prefill. Re-read 28 December 2026: rated 4.6 from 383 reviews (351 five-star, 10 four-star, 2 three-star, 0 two-star, 20 one-star); one plan, Emerging, ₹3,252.33 a month as Shopify’s estimate ($35 in the page HTML), “3.5% applicable on transactions by payment aggregator”.',
    verified: '2026-12-28',
  },
  aisensyPricing: {
    id: 'aisensyPricing',
    url: 'https://aisensy.com/pricing',
    label: 'AiSensy’s published pricing page',
    publisher: 'AiSensy',
    claim:
      'Read 12 November 2026 on the monthly, quarterly and yearly views. Per-message rates for Indian users, effective 1 October 2026 and the same on every paid plan: marketing ₹1.09, utility ₹0.145, authentication ₹0.145, service ₹0.145 after 1,000 free service messages a month. Against Meta’s India card of ₹0.8631 marketing and ₹0.1150 utility, that is about 26% above Meta on both lines. Plans billed monthly: Free Forever ₹0 (no broadcasting), Basic ₹1,500, Pro ₹3,200, Premium ₹9,100, Unlimited ₹45,000. Billed quarterly (save 5%): ₹1,425, ₹3,040, ₹8,645 and ₹42,750 a month. Billed yearly (save 10%): ₹1,350, ₹2,880, ₹8,190 and ₹40,500 a month. Basic lists 1 owner plus 5 agents and Shopify and WooCommerce integrations; Premium 1 owner plus 9 agents; Unlimited up to 200 agents. Extra agents ₹750 each a month; AI Chat Agent ₹1,350 a month for 1,000 AI messages; Chatbot Flows ₹2,500 a month. All billing is prepaid through WhatsApp Conversation Credits. The 7 November 2026 reading recorded the monthly view only. Per-message rates re-read 16 November 2026 on the default view: unchanged. Re-read 19 November 2026 on the monthly, quarterly and yearly views: plans, add-ons and per-message rates all unchanged. Re-read 24 November 2026 at www.aisensy.com/pricing: marketing ₹1.09, utility ₹0.145, service ₹0.145 after 1,000 free a month, unchanged. Plans read 24 November 2026, monthly view: Basic ₹1,500 (five agent logins, Shopify and WooCommerce integration), Pro ₹3,200, Premium ₹9,100, Unlimited ₹45,000; extra agents ₹750 a month; Chatbot Flows ₹2,500 a month add-on; AI ₹1,350 a month per 1,000 AI messages; ads (Click-to-WhatsApp, lead form, website traffic, sales) run from inside AiSensy. Re-read 27 November 2026 on the monthly, quarterly and yearly views: Basic ₹1,500, ₹1,425, ₹1,350; Pro ₹3,200, ₹3,040, ₹2,880; Premium ₹9,100, ₹8,645, ₹8,190; Unlimited ₹45,000, ₹42,750, ₹40,500 a month; marketing ₹1.09, utility, authentication and service ₹0.145, 1,000 free service messages; AI ₹1,350 a month, Chatbot Flows ₹2,500 a month, extra agents ₹750. Unchanged. Re-read 30 November 2026: marketing ₹1.09; utility, authentication and service ₹0.145 per message for Indian users; 1,000 free service messages a month, then ₹0.145. Re-read 1 December 2026 on the monthly, quarterly and yearly tabs: Basic ₹1,500 / ₹1,425 / ₹1,350, Pro ₹3,200 / ₹3,040 / ₹2,880, Premium ₹9,100 / ₹8,645 / ₹8,190, Unlimited ₹45,000 / ₹42,750 / ₹40,500 a month (quarterly charged ₹4,275, ₹9,120, ₹25,935, ₹1,28,250; yearly ₹16,200, ₹34,560, ₹98,280, ₹4,86,000); per-message rates, add-ons (Chatbot Flows ₹2,500 a month for 5 chatbots, AI Chat Agent ₹1,350 a month for 1,000 AI messages, extra seats ₹750) unchanged. New since 19 November: an Enterprise plan, “Custom”, recommended for 5 lakh+ messages a month, with custom message rates. Free Forever lists the API with no setup or procurement fee, a Blue Tick application, ₹50 sign-up conversation credits, 1,000 Meta ad credits and live chat; broadcasting is not available on it. Indian virtual number add-on ₹2,000 + GST a year. Plan cards print no tax line. Re-read 3 December 2026 (monthly view): Free Forever ₹0 (₹50 conversation credits, no broadcasting), Basic ₹1,500 and Pro ₹3,200 a month, a higher tier ₹9,100 a month; India rates marketing ₹1.09, utility ₹0.145, service ₹0.145 after 1,000 free a month; Basic includes one owner and five agent logins, extra agents ₹750 a month each; AI agent ₹1,350 a month for 1,000 AI messages; chatbot flows ₹2,500 a month, both bought separately. Re-read 9 December 2026 on the monthly, quarterly and yearly views: Basic ₹1,500 / ₹1,425 / ₹1,350, Pro ₹3,200 / ₹3,040 / ₹2,880, Premium ₹9,100 / ₹8,645 / ₹8,190 a month; marketing ₹1.09, utility, authentication and service ₹0.145, 1,000 free service messages a month; AI Chat Agent ₹1,350 a month for 1,000 AI messages (knowledge base Q&A, long-term memory, tool calling; more AI messages charged separately; AI replies count as service messages), Chatbot Flows ₹2,500 a month, extra agents ₹750. Unchanged. Re-read 11 December 2026 (monthly view): Basic ₹1,500 and Pro ₹3,200 a month; marketing ₹1.09, utility and service ₹0.145; AI ₹1,350 a month for 1,000 AI messages; Chatbot Flows ₹2,500; extra agents ₹750. Unchanged. Re-read 12 December 2026 (monthly view): marketing ₹1.09, utility, authentication and service ₹0.145 for Indian users from 1 October 2026, 1,000 free service messages a month per number, Basic ₹1,500 a month. Unchanged. Re-read 13 December 2026, monthly view: Free Forever ₹0, Basic ₹1,500, Pro ₹3,200 a month; India marketing ₹1.09, utility ₹0.145, service ₹0.145 after 1,000 free service messages a month (effective 1 October 2026); AI agent ₹1,350 a month for 1,000 AI messages; chatbot flows ₹2,500 a month; extra agent seats ₹750 a month. Re-read 14 December 2026: marketing ₹1.09, utility and authentication ₹0.145, service ₹0.145 after 1,000 free service messages a month for Indian users; Basic ₹1,500 a month. Unchanged. Re-read 15 December 2026 on the monthly, quarterly and yearly tabs: Basic ₹1,500 / ₹1,425 / ₹1,350, Pro ₹3,200 / ₹3,040 / ₹2,880, Premium ₹9,100 / ₹8,645 / ₹8,190, Unlimited ₹45,000 / ₹42,750 / ₹40,500 a month; message rates, add-ons, Free Forever (₹50 credits, no setup or procurement fee), virtual number ₹2,000 + GST a year and Enterprise unchanged. Re-read 22 December 2026: Basic ₹1,500, Pro ₹3,200 monthly; ₹1.09 marketing, ₹0.145 utility, authentication and service after 1,000 free. Unchanged. Re-read 23 December 2026 on the monthly, quarterly and yearly views: Basic ₹1,500, ₹1,425, ₹1,350; Pro ₹3,200, ₹3,040, ₹2,880; Premium ₹9,100, ₹8,645, ₹8,190; marketing ₹1.09, utility and service ₹0.145; AI ₹1,350 a month per 1,000 messages; Chatbot Flows ₹2,500 a month. Unchanged. Re-read 24 December 2026, monthly view: Basic ₹1,500, Pro ₹3,200, Premium ₹9,100, Unlimited ₹45,000; ₹1.09 marketing, ₹0.145 utility, authentication and service; Chatbot Flows ₹2,500, AI ₹1,350 per 1,000 messages, extra agents ₹750. Unchanged. Re-read 25 December 2026 on the monthly and yearly tabs: unchanged (Basic ₹1,500 or ₹1,350 yearly, Pro ₹3,200 or ₹2,880, Premium ₹9,100 or ₹8,190, Unlimited ₹45,000 or ₹40,500; ₹1.09 marketing, ₹0.145 utility, authentication and service). Re-read 27 December 2026 on the monthly and yearly views: Basic ₹1,500 or ₹1,350 yearly (₹16,200 a year), Pro ₹2,880 and Premium ₹8,190 yearly; marketing ₹1.09, utility, authentication and service ₹0.145; AI ₹1,350, Chatbot Flows ₹2,500, extra agents ₹750 a month; Shopify and WooCommerce integrations included. Unchanged. Re-read 29 December 2026: Free Forever ₹0 without broadcasting; Basic ₹1,500, Pro ₹3,200 monthly; marketing ₹1.09, utility ₹0.145; one owner and five agents; AI ₹1,350, Chatbot Flows ₹2,500. Unchanged. Re-read 1 January 2027, monthly view: marketing ₹1.09, utility ₹0.145; Basic ₹1,500, Pro ₹3,200. Unchanged. Re-read 2 January 2027: monthly, quarterly and yearly views unchanged (quarterly: Basic ₹1,425, Pro ₹3,040, ₹8,645 a month for the third plan); ₹1.09 and ₹0.145 unchanged. The Enterprise quarterly total was cut off on screen.',
    verified: '2027-01-02',
  },
  aisensyOfferPage: {
    id: 'aisensyOfferPage',
    url: 'https://combo.aisensy.com/india-growth',
    label: 'AiSensy’s India launch-offer page',
    publisher: 'AiSensy',
    claim:
      'Read 1 December 2026: the WhatsApp Marketing Plan (Basic) is offered at “₹1,425 + GST / mo” against a stated total value of “₹3,050 + GST”, with ₹1,550 of free credits. Shows that AiSensy quotes plan prices before GST. Re-read 15 December 2026: Year End Sale, quarterly ₹3,999 + GST for 3 months (“₹1,333/mo + GST”, against a stated ₹4,500) or yearly ₹14,400 + GST for 12 months (₹1,200 a month), both with the same features, 1 owner and 5 team members; one-time credits for new users ₹550 WhatsApp and ₹1,000 Meta Ads on quarterly, ₹2,000 and ₹3,000 on yearly; ends 31 December 2026, 11:59 PM. Re-read 25 December 2026: unchanged (₹3,999 + GST for three months, ₹14,400 + GST for a year, one owner and five team members, sale countdown ending 31 December). Re-read 1 January 2027: still headed “YEAR END SALE IS LIVE” with ₹3,999 + GST for three months (₹1,333 a month) and ₹14,400 + GST for a year (₹1,200 a month). The countdown target in the page is 31 December 2026, 11:59 PM, so it has ended and is hidden; no new end date is shown. Re-read 2 January 2027: the offer is still live with the same prices, ₹3,999 + GST for 3 months or ₹1,200 a month + GST yearly.',
    verified: '2027-01-02',
  },
  aisensyShopifyListing: {
    id: 'aisensyShopifyListing',
    url: 'https://apps.shopify.com/aisensy-whatsapp-marketing',
    label: 'AiSensy on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 12 November 2026 from India: rated 4.1 from 57 reviews (31 five-star, 10 four-star, 3 three-star, 13 one-star), launched 23 July 2024, priced as a ₹93.77 one-time charge (Shopify’s estimate at 1 INR = 0.0107 USD). The listing names automated abandoned cart notifications, COD confirmation notifications, order and shipping notifications and broadcasts. Re-read 19 November 2026: still 4.1 from 57 reviews, now shown as a ₹93.47 one-time charge; the feature list is unchanged and does not name COD-to-prepaid conversion. Re-read 24 November 2026: “$1 one-time charge”, billed in USD, rated 4.1 from 56 reviews (31 five-star, 13 one-star), lists automated COD confirmation notifications. Re-read 1 December 2026 from India: 4.1 from 56 reviews (31 five-star, 9 four-star, 3 three-star, 0 two-star, 13 one-star); priced as a ₹92.95 one-time charge (Shopify’s estimate at 1 INR = 0.0108 USD); feature list unchanged (abandoned cart, COD confirmation, order and shipping notifications, broadcasts). Re-read 5 December 2026: “AiSensy ‑ WhatsApp Marketing” rated 4.1 from 56 reviews on the Shopify App Store. Re-read 9 December 2026: rated 4.1 from 55 reviews, $1 one-time charge shown as ₹92.74 at 1 INR = 0.0108 USD; the listing names COD confirmation notifications to reduce RTO, order delivery and shipping notifications, broadcasts and abandoned cart recovery; the word prepaid does not appear. Re-read 15 December 2026: 4.1 from 54 reviews (30 five-star, 8 four-star, 3 three-star, 0 two-star, 13 one-star), one-time charge shown as ₹92.38 at 1 INR = 0.0108 USD. Re-read 18 December 2026: 4.1 from 54 reviews; one-time charge ₹92.11 (Shopify estimate). Re-read 23 December 2026 from India: 4.1 from 54 reviews, ₹92.38 one-time charge. Re-read 24 December 2026 from India: 4.1 from 54 reviews (30 five-star, 8 four, 3 three, 0 two, 13 one-star), ₹92.76 one-time charge (Shopify estimate). Re-read 25 December 2026: 4.1 from 54 reviews (30, 8, 3, 0, 13), ₹92.86 one-time charge. Re-read 2 January 2027: 4.1 from 54 reviews (30 five-star, 8 four-star, 3 three-star, 13 one-star), one-time charge ₹93.81.',
    verified: '2027-01-02',
  },
  gallaboxPricing: {
    id: 'gallaboxPricing',
    url: 'https://gallabox.com/pricing',
    label: 'Gallabox’s published pricing page',
    publisher: 'Gallabox',
    claim:
      'Read 19 November 2026 from India on both billing views; there is no monthly billing. Billed quarterly: Basic ₹2,999, Essential ₹6,999, Advanced ₹16,999 a month; Enterprise on request. Billed yearly (save 20%, the default view): ₹2,399, ₹5,599 and ₹13,599 a month. Basic: 3 users (hard cap), 500 AI credits a month, one WhatsApp, Instagram and web widget channel each, chatbot flows, catalog and payments, and an integration list that starts with Shopify, Razorpay, Cashfree, Shiprocket and Shipway. Essential: 6 users, ₹1,200 per extra user a month, 2,000 AI credits, CRM integrations including Zoho, LeadSquared, HubSpot, WebEngage, CleverTap and MoEngage. Advanced: 10 users, ₹1,500 per extra user, 8,000 AI credits. WhatsApp conversation fees are billed separately per the rate card; Enterprise is listed with a discounted markup. A popup offered 3 months free on yearly Essential and Advanced plans. Re-read 3 December 2026 on both billing views (no monthly billing): quarterly Basic ₹2,999, Essential ₹6,999, Advanced ₹16,999 a month; yearly ₹2,399, ₹5,599, ₹13,599 a month (save 20%); users 3 (hard cap), 6 then ₹1,200 each, 10 then ₹1,500 each; AI credits 500, 2,000, 8,000 a month, top-ups ₹1,000 per 5,000; channel add-ons ₹1,200 a month on Essential and Advanced; broadcast contacts 10K, 500K, 1M a month; 7-day trial with 500 AI credits and ₹200 of conversation credits; no free plan; FAQ says WhatsApp conversation fees are “charged by Meta and reflected on your invoice with our markup”; no GST line on the page. Re-read 9 December 2026 on both views: quarterly Basic ₹2,999, Essential ₹6,999, Advanced ₹16,999 a month; yearly ₹2,399, ₹5,599, ₹13,599. Basic: 3 users (hard cap), 500 AI credits, “Web AI agents”, chatbot flows, catalog and payments, 20+ integrations including Shopify. Essential adds “AI agents on WhatsApp and Instagram”, 2,000 AI credits, 6 users, ₹1,200 per extra user. Advanced 8,000 credits, 10 users, ₹1,500 per extra user. Add-ons: Shopify $5 a month (“Automate Shopify WhatsApp notifications to drive sales, recover carts, and support customers. Available on all plans.”), AI credit top-ups ₹1,000 per 5,000 credits. FAQ: credits are consumed each time an AI agent does work, such as an AI reply, a translation, a rewrite, a knowledge base lookup or an outcome evaluation; plan credits reset each cycle. Re-read 2 January 2027: both billing views unchanged; 7-day trial without a card. The ₹200 figure was not seen on the page that day.',
    verified: '2027-01-02',
  },
  gallaboxRateCard: {
    id: 'gallaboxRateCard',
    url: 'https://docs.gallabox.com/pricing-and-billing/whatsapp-pricing/rate-card',
    label: 'Gallabox’s WhatsApp rate card',
    publisher: 'Gallabox',
    claim:
      'Read 19 November 2026, INR tab, rates effective 1 October 2026. India: marketing ₹0.9926, utility ₹0.1323, authentication ₹0.1323, service ₹0.1323. Each business phone number gets 1,000 free service messages a calendar month; utility templates inside the 24-hour window are billed from the first one. Against Meta’s India card of ₹0.8631 marketing and ₹0.1150 utility, both lines are about 15% above Meta. Re-read 3 December 2026, INR tab: India marketing ₹0.9926, utility, authentication and service ₹0.1323, rates effective 1 October 2026. Re-read 9 December 2026, INR tab: India marketing ₹0.9926, utility, authentication and service ₹0.1323. Unchanged. Re-read 14 December 2026, INR tab: India marketing ₹0.9926, utility, authentication and service ₹0.1323. The page lists 1 January 2027 changes for other markets (Mexico, Saudi Arabia, UAE and others), none for India. Re-read 1 January 2027, INR tab: India marketing ₹0.9926, utility ₹0.1323. Unchanged. Re-read 2 January 2027: India marketing ₹0.9926 and utility ₹0.1323, unchanged.',
    verified: '2027-01-02',
  },
  gallaboxShopify: {
    id: 'gallaboxShopify',
    url: 'https://gallabox.com/whatsapp-integrations/shopify',
    label: 'Gallabox’s Shopify integration page',
    publisher: 'Gallabox',
    claim:
      'Read 19 November 2026. Names WhatsApp abandoned cart reminders, Shopify catalog sync to a WhatsApp store, converting WhatsApp carts to Shopify carts, automated order update flows for all orders including COD, post-purchase feedback, broadcasts segmented on Shopify buying behaviour, and a section headed “Convert COD orders to prepaid”. Re-read 3 December 2026: same sections, including “WhatsApp Prepaid Automation: Convert COD orders to prepaid” and order notification flows “for all orders, including CoD”. Re-read 9 December 2026: still names “WhatsApp Prepaid Automation: Convert COD orders to prepaid”, cart abandonment campaigns and order confirmations. Re-read 2 January 2027: still names COD to prepaid, cart reminders and COD order flows.',
    verified: '2027-01-02',
  },
  gallaboxShopifyListing: {
    id: 'gallaboxShopifyListing',
    url: 'https://apps.shopify.com/gallabox',
    label: 'Gallabox’s Shopify App Store listing',
    publisher: 'Shopify App Store',
    claim:
      'Read 3 December 2026: “Gallabox WhatsApp Automation”, by Gallabox, rated 4.2 from 5 reviews, free trial available; plans as Shopify’s INR estimates at 1 INR = 0.0108 USD: Add-on ₹462.89 a month (7-day free trial), Growth ₹98,872.41 a year, Scale ₹2,18,852.41 a year and Pro ₹4,18,819.09 a year, each with WhatsApp template charges “as per gallabox.com/pricing”. Re-read 9 December 2026: rated 4.2; Add-on ₹463.70 a month (7-day free trial), Growth ₹99,046.63 a year, Scale ₹2,19,238.05 a year, at 1 INR = 0.0108 USD, each with WhatsApp template charges as per gallabox.com/pricing. Re-read 2 January 2027: 4.2 from 5 reviews; Add-on ₹469.07 a month, yearly plans ₹1,00,193.26, ₹2,21,776.08 and ₹4,24,414.13 (only the exchange rate moved).',
    verified: '2027-01-02',
  },
  interaktPricing: {
    id: 'interaktPricing',
    url: 'https://www.interakt.shop/pricing/',
    label: 'Interakt’s published pricing page',
    publisher: 'Interakt',
    claim:
      'Read 9 November 2026 on all three billing views, plus taxes. Monthly: Starter ₹999 (Instagram only), Growth ₹2,799, Advanced ₹3,799. Quarterly: Starter ₹3,499, Growth ₹7,699, Advanced ₹10,499. Yearly: Starter ₹11,999, Growth ₹26,399, Advanced ₹35,999. On quarterly and yearly billing Starter is “Pick any one channel”, WhatsApp or Instagram; Growth and Advanced include both. Enterprise on request. Unlimited agents on every plan, owner roles only on Starter. Per-message rates for Indian numbers: Starter marketing ₹0.970, authentication ₹0.129, utility ₹0.160, service ₹0.129; Growth ₹0.958, ₹0.128, ₹0.150, ₹0.128; Advanced ₹0.949, ₹0.127, ₹0.140, ₹0.127; service charged after 1,000 free service messages. Only Enterprise is listed with “No Markup Charges”. Against Meta’s ₹0.8631 marketing and ₹0.1150 utility, Growth is about 11% above Meta on marketing and 30% on utility. The feature table lists “Shopify Integration (Only included on Shopify plan...)” linking to apps.shopify.com/interakt-marketing. WhatsApp AI Agents tab: ₹9,000 a quarter (+GST), shown as a ₹3,000 add-on for Growth and Advanced on the main table, 100 free AI messages, then ₹0.50 per AI message. Sales CRM is a separate product; its ₹2,499 for 5 agents was last read 21 October 2026. The 7 November reading recorded the monthly view only and so missed the quarterly Starter channel rule. Re-read 19 November 2026 on the default view: Growth ₹2,799, “Add on: WhatsApp AI Agents @ 3000 INR for Growth & Advanced plan”, 100 free AI messages, then ₹0.50 per AI message, all unchanged. Re-read 24 November 2026, monthly and quarterly views: unchanged, including the per-message rates, the ₹3,000 AI Agents add-on with 100 free AI messages then ₹0.50, and Shopify integration listed in the feature table. Re-read 27 November 2026, monthly and quarterly views: Starter ₹999, Growth ₹2,799, Advanced ₹3,799 a month; quarterly ₹3,499, ₹7,699, ₹10,499; Growth ₹0.958 marketing and ₹0.150 utility, Advanced ₹0.949 and ₹0.140; AI Agents add-on 3000. The yearly toggle did not respond in our browser that day. Re-read 28 November 2026 (quarterly view, the default): Starter ₹3,499, Growth ₹7,699, Advanced ₹10,499 a quarter plus taxes; India rates unchanged (Starter ₹0.970 marketing and ₹0.160 utility, Growth ₹0.958 and ₹0.150, Advanced ₹0.949 and ₹0.140); only Enterprise is listed with “No Markup Charges”. Re-read 3 December 2026 in the browser from India on all three billing views: monthly Starter ₹999 (Instagram only), Growth ₹2,799, Advanced ₹3,799 a month; quarterly ₹3,499, ₹7,699, ₹10,499 a quarter (Starter picks one channel); yearly ₹11,999, ₹26,399, ₹35,999 a year; all “+taxes”; Enterprise on request; India message cost by plan: Starter marketing ₹0.970, authentication ₹0.129, utility ₹0.160, service ₹0.129; Growth ₹0.958, ₹0.128, ₹0.150, ₹0.128; Advanced ₹0.949, ₹0.127, ₹0.140, ₹0.127; service charged after 1,000 free a month; Enterprise “No Markup Charges”; add-on WhatsApp AI Agents ₹3,000 for Growth and Advanced; Shopify integration only on the Shopify plan. Re-read 9 December 2026: monthly Growth ₹2,799 and Advanced ₹3,799 (+taxes); Growth India rates marketing ₹0.958, utility ₹0.150, service ₹0.128; “Add on: WhatsApp AI Agents @ 3000 INR for Growth & Advanced plan”; AI Agents tab ₹3,000 a month (+GST) monthly or ₹9,000 a quarter, 100 free AI messages, then ₹0.50 per AI message; Sales, Lead Qualification and Customer Support agents active together. Re-read 11 December 2026 in the browser from India on all three billing views: monthly Starter ₹999 (Instagram only), Growth ₹2,799, Advanced ₹3,799 a month; quarterly ₹3,499, ₹7,699, ₹10,499; yearly ₹11,999, ₹26,399, ₹35,999; all +taxes; Growth India rates marketing ₹0.958, authentication ₹0.128, utility ₹0.150, service ₹0.128 after 1,000 free service messages; Advanced ₹0.949, ₹0.127, ₹0.140, ₹0.127; Enterprise “No Templates Markups” and “No Markup Charges”; Growth lists FAQ automations and linear chatbot flows, Advanced chatbot flows with branching, API calls and conditions; “Shopify Integration (Only included on Shopify plan...)”. WhatsApp AI Agents tab: ₹3,000 a month (+GST) or ₹36,000 a year, “Includes 100 free AI messages”, “Per AI message beyond 100 @ ₹0.50/ message”; the page does not say whether the 100 free messages reset each month; “Upgrade to Growth & Advanced plan to activate WhatsApp AI Agents”. Re-read 17 December 2026 in the browser from India on all three billing views: monthly Starter ₹999 (Instagram only), Growth ₹2,799, Advanced ₹3,799; quarterly ₹3,499, ₹7,699, ₹10,499; yearly ₹11,999, ₹26,399, ₹35,999; all +taxes; India rates unchanged on every plan; Enterprise “No Templates Markups”; add-on WhatsApp AI Agents @ 3000 INR for Growth and Advanced; AI Agents tab ₹9,000 a quarter (+GST), 100 free AI messages, then ₹0.50 per AI message. Advanced now lists “Outbound Calling from Inbox” and “Receive Inbound Calls”. Re-read 20 December 2026 (quarterly view, the default, “Save 8% on Quarterly”): Starter ₹3,499, Growth ₹7,699, Advanced ₹10,499 a quarter; India rates unchanged (Starter ₹0.970 marketing, ₹0.129 authentication, ₹0.160 utility; Growth ₹0.958, ₹0.128, ₹0.150; Advanced ₹0.949, ₹0.127, ₹0.140). Re-read 22 December 2026: monthly ₹999, ₹2,799, ₹3,799; quarterly ₹3,499, ₹7,699, ₹10,499; same rates; AI agents ₹3,000 a month with 100 free AI messages, then ₹0.50 each. Unchanged. Re-read 23 December 2026 on the monthly, quarterly and yearly views: plans, message rates and the ₹3,000 AI agents add-on (100 free messages, then ₹0.50 each) unchanged. Re-read 24 December 2026 on the monthly and quarterly views: plans, message rates and the ₹3,000 AI agents add-on unchanged. Re-read 25 December 2026: web Starter ₹999 (Instagram only when billed monthly), Growth ₹2,799, Advanced ₹3,799 a month; Growth rates ₹0.958 marketing and ₹0.150 utility; WhatsApp AI Agents add-on ₹3,000. Re-read 27 December 2026 on all three billing views: monthly ₹999, ₹2,799, ₹3,799; quarterly ₹3,499, ₹7,699, ₹10,499; yearly ₹11,999, ₹26,399, ₹35,999, all +taxes; Growth ₹0.958 marketing and ₹0.150 utility, Advanced ₹0.949 and ₹0.140; AI agents add-on ₹3,000; Shopify integration only on the Shopify plan. Unchanged. Re-read 2 January 2027: all three billing views unchanged; AI Agents add-on ₹3,000. The 100 free AI messages and the ₹0.50 rate were not seen that day.',
    verified: '2027-01-02',
  },
  topedgeShopifyListing: {
    id: 'topedgeShopifyListing',
    url: 'https://apps.shopify.com/topedge-ai',
    label: 'TopEdge AI on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 9 November 2026 from India: Launch ₹1,785.53 a month or ₹17,103.49 a year, Growth ₹3,665.03 or ₹35,146.74, Scale ₹6,108.39 or ₹58,640.55, as Shopify’s INR estimates at 1 INR = 0.0106 USD, billed in the store’s billing currency. The Partner Dashboard prices behind them are $19, $39 and $65 a month and $182, $374 and $624 a year. Limits match the website plans: 100, 800 and 1,500 orders and 3,000, 15,000 and 30,000 campaign plus email sends per cycle; Journey Branch and COD to prepaid on Growth and Scale; 14-day free trial. 0 reviews. Re-read 1 December 2026 from India: Launch ₹1,766.13 a month (₹16,917.64 a year), Growth ₹3,625.21 (₹34,764.83), Scale ₹6,042.02 (₹58,003.35), Shopify’s estimates at 1 INR = 0.0108 USD; overall rating still 0. Re-read 3 December 2026: “TopEdge AI: WA COD & Cart”, from ₹1,758.97 a month as Shopify’s estimate at 1 INR = 0.0108 USD, free trial, rating 0.0 from 0 reviews; works with Checkout, Gmail, Google Gemini and OpenAI. Re-read 5 December 2026: the listing still shows 0 reviews (rating displayed as 0.0 out of 5 stars, no aggregateRating in its structured data). Re-read 16 December 2026 from India: TopEdge AI: WhatsApp Cart, COD, launched 30 September 2026, 0 reviews; Launch ₹1,751.49 ($19), Growth ₹3,595.17 ($39), Scale ₹5,991.94 ($65) a month as Shopify’s estimates; 14-day free trial; COD to prepaid from Growth. Re-read 17 December 2026 from India: Shopify’s INR estimates at 1 INR = 0.0109 USD: Launch ₹1,748.24 a month or ₹16,746.26 a year, Growth ₹3,588.48 or ₹34,412.64, Scale ₹5,980.81 or ₹57,415.74; 0 reviews counted. Re-read 31 December 2026: Launch ₹1,778.01, Growth ₹3,649.60, Scale ₹6,082.67 a month as Shopify’s estimates at 1 INR = 0.0107 USD; rating 0.0, 0 reviews.',
    verified: '2026-12-31',
  },
  shopifyAppPricingDocs: {
    id: 'shopifyAppPricingDocs',
    url: 'https://shopify.dev/docs/apps/launch/billing/shopify-app-pricing',
    label: 'Shopify’s App Pricing documentation',
    publisher: 'Shopify',
    claim:
      'Read 9 November 2026: “Plan prices are set in USD only.” Merchants billed in a supported local currency are charged the converted amount and see estimated prices on the plan page and the App Store listing. Setting prices directly in a local billing currency requires Manual Pricing with the Billing API.',
    verified: '2026-11-09',
  },
  shopifyLocalCurrencyBilling: {
    id: 'shopifyLocalCurrencyBilling',
    url: 'https://help.shopify.com/en/manual/your-account/manage-billing/paying-your-bills/managing-payments/local-currency',
    label: 'Shopify Help Center on local currency billing',
    publisher: 'Shopify',
    claim:
      'Read 9 November 2026: India (INR) is a supported local billing currency on all plans. App charges (one-time, usage and subscription) are converted from USD, and converted charges include a 1.5% currency exchange fee, except third-party transaction fees.',
    verified: '2026-11-09',
  },
  interaktRateTable: {
    id: 'interaktRateTable',
    url: 'https://www.interakt.shop/whatsapp-conversation-pricing/',
    label: 'Interakt’s country-wise WhatsApp message rate table',
    publisher: 'Interakt',
    claim:
      'Read 9 November 2026. Per-message rates by country and plan column (Starter, Growth, Advanced). India: Starter ₹0.970 marketing, ₹0.160 utility, ₹0.129 authentication, ₹2.807 authentication-international, ₹0.129 service; Growth ₹0.958, ₹0.150, ₹0.128, ₹2.772, ₹0.128; Advanced ₹0.949, ₹0.140, ₹0.127, ₹2.747, ₹0.127. This is the page the Shopify App Store listing links to as “See all pricing options”. Re-read 16 November 2026: the India row is unchanged. Re-read 30 November 2026: India row unchanged (Starter ₹0.970, ₹0.160, ₹0.129, ₹2.807, ₹0.129; Growth ₹0.958, ₹0.150, ₹0.128, ₹2.772, ₹0.128; Advanced ₹0.949, ₹0.140, ₹0.127, ₹2.747, ₹0.127). Re-read 13 December 2026, INR table, India row in three columns: marketing ₹0.970 / ₹0.958 / ₹0.949, utility ₹0.160 / ₹0.150 / ₹0.140, authentication ₹0.129 / ₹0.128 / ₹0.127, service ₹0.129 / ₹0.128 / ₹0.127. Against Meta’s ₹0.8631 and ₹0.1150 that is 10% to 12% above on marketing and 22% to 39% above on utility. Re-read 14 December 2026, INR view: India Starter 0.970 marketing, 0.160 utility, 0.129 authentication, 2.807 authentication-international, 0.129 service; Growth 0.958, 0.150, 0.128, 2.772, 0.128; Advanced 0.949, 0.140, 0.127, 2.747, 0.127. Unchanged. Re-read 1 January 2027, INR view: India marketing ₹0.970 (Starter), ₹0.958 (Growth), ₹0.949 (Advanced). Unchanged. Re-read 2 January 2027: India rates unchanged.',
    verified: '2027-01-02',
  },
  interaktShopifyListing: {
    id: 'interaktShopifyListing',
    url: 'https://apps.shopify.com/interakt-marketing',
    label: 'Interakt on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 9 November 2026 from India. Rating 4.3 from 233 reviews. Prices shown as Shopify’s INR estimates at 1 INR = 0.0106 USD, billed in the store’s billing currency: Starter ₹1,973.48 a month or ₹16,915.54 a year; Growth ₹3,852.99 or ₹27,816.67; Advanced ₹4,792.74 or ₹43,980.42; Premier ₹9,303.55 or ₹78,845.23; each plus additional WhatsApp conversation charges, each with a 14-day free trial. Starter: API approval and setup, automated notifications, shared team inbox, WhatsApp widget, Blue tick application. Growth adds notifications with delay, analytics and reports, basic WhatsApp chatbot, roles and permissions, Instagram automation. Advanced adds advanced chatbot, API rate limit 600 msg/min, agent stats, advanced chat auto-routing. Premier adds WhatsApp AI agents (sales, FAQ, lead qualification), a popup for collecting WhatsApp numbers, cart reminders to those numbers, and Shopify actions in the workflow builder. Re-read 24 November 2026 (USD view): Starter $21, Growth $41, Advanced $51, Premier $99 a month, billed in USD by Shopify, 14-day trial, 4.3 from 236 reviews; WhatsApp AI agents, the number-collecting popup with cart reminders to those numbers, and Shopify actions in the workflow builder are listed only on Premier. Re-read 27 November 2026 (shown in USD): Starter $21, Growth $41, Advanced $51, Premier $99 a month, or $180, $296, $468 and $839 a year; 14-day free trial; rated 4.3 from 240 reviews; popup, cart reminders, Shopify actions in the workflow builder and AI agents still listed on Premier. Re-read 28 November 2026: “From $21/month. Free trial available.”, Starter $21 ($180 a year), Growth $41 ($296), Advanced $51 ($468), rated 4.3 from 240 reviews; the description names order confirmations and abandoned cart reminders, and COD confirmation appears only in merchant reviews. Re-read 3 December 2026: “Interakt ‑ WhatsApp Marketing”, rated 4.3 from 239 reviews, 14-day free trial; Starter ₹1,944.12 a month or ₹16,663.89 a year, Growth ₹3,795.66 or ₹27,402.84, Advanced ₹4,721.44 or ₹43,326.11, Premier ₹9,165.14 or ₹77,672.24, INR estimates at 1 INR = 0.0108 USD, each “+ Additional WhatsApp Conversation charges”; Premier adds WhatsApp AI agents (sales, FAQ, lead qualification), a popup for collecting WhatsApp numbers and cart reminders to those numbers. Re-read 5 December 2026: “Interakt ‑ WhatsApp Marketing” rated 4.2 from 241 reviews (168 five-star, 21 four, 2 three, 1 two, 49 one), down from 4.3 on 2 December. Re-read 11 December 2026 from India: “Interakt ‑ WhatsApp Marketing”, rated 4.3 from 245 reviews (173 five-star, 21 four, 2 three, 1 two, 48 one), 14-day free trial; INR estimates at 1 INR = 0.0108 USD: Starter ₹1,942.09 a month or ₹16,646.48 a year, Growth ₹3,791.70 or ₹27,374.20, Advanced ₹4,716.50 or ₹43,280.84, Premier ₹9,155.56 or ₹77,591.07, each “+ Additional WhatsApp Conversation charges”; Premier adds WhatsApp AI agents (sales, FAQ, lead qualification), the number-collecting popup, cart reminders to those numbers and Shopify actions in the workflow builder; no per-message AI charge is shown. The description says “Reduce RTO of CoD orders by double confirming these orders on WhatsApp”; COD to prepaid is not named anywhere on the listing. Re-read 13 December 2026: rated 4.3 from 244 reviews, “From ₹1,940.28 INR/month”; Starter ₹1,940.28, Growth ₹3,788.16, Advanced ₹4,712.10, Premier ₹9,147.02 a month as INR estimates at 1 INR = 0.0108 USD, plus WhatsApp conversation charges; 14-day free trial. Re-read 17 December 2026 from India: rating 4.3 from 246 reviews; Shopify’s INR estimates at 1 INR = 0.0109 USD: Starter ₹1,932.26 a month or ₹16,562.23 a year; Growth ₹3,772.51 or ₹27,235.67; Advanced ₹4,692.63 or ₹43,061.80; Premier ₹9,109.23 or ₹77,198.41 (the same $21, $41, $51 and $99 a month; the implied rate is about ₹92.01 to the dollar). Each tier: 14-day free trial plus additional WhatsApp conversation charges. Re-read 18 December 2026: 4.3 from 246 reviews (174 five-star, 48 one-star), Built for Shopify. Starter ₹1,934.36, Growth ₹3,776.61, Advanced ₹4,697.73, Premier ₹9,119.13 a month (Shopify estimates); popup for WhatsApp numbers, cart reminders to those numbers and Shopify actions in the workflow builder on Premier. Re-read 20 December 2026: rated 4.3 from 246 reviews; “From ₹1,939.90 INR/month. Free trial available.”; Starter ₹1,939.90, Growth ₹3,787.42, Advanced ₹4,711.19, Premier ₹9,145.24 a month as Shopify’s INR estimates at 1 INR = 0.0108 USD (Starter about $21). Re-read 22 December 2026: 4.3 from 245 reviews; Starter ₹1,939.06, Growth ₹3,785.78, Advanced ₹4,709.14, Premier ₹9,141.27 (Shopify estimates); 14-day trial. Re-read 23 December 2026 from India: 4.3 from 245 reviews, from ₹1,939.99 a month (Shopify estimate). Re-read 24 December 2026 from India: 4.3 from 246 reviews (173 five-star, 48 one-star); Starter ₹1,948.03, Growth ₹3,803.30, Advanced ₹4,730.94, Premier ₹9,183.59 a month (Shopify estimates); 14-day trial; Instagram automation listed from Growth. Re-read 25 December 2026: Starter ₹1,950.02, Growth ₹3,807.19, Advanced ₹4,735.77, Premier ₹9,192.97 (AI agents) a month as Shopify’s rupee estimates; 14-day trial; 4.3 from 246 reviews. Re-read 29 December 2026: 4.3 from 248 reviews; Starter ₹1,951.20, Growth ₹3,809.49, Advanced ₹4,738.63, Premier ₹9,198.52 a month (Shopify estimates); AI agents and cart popup only on Premier; 14-day trial. Re-read 2 January 2027: 4.3 from 248 reviews; ₹1,970.09, ₹3,846.37, ₹4,784.51 and ₹9,287.58 a month, the same dollar prices at a new exchange rate; 14-day trial.',
    verified: '2027-01-02',
  },
  updatrrPricing: {
    id: 'updatrrPricing',
    url: 'https://www.updatrr.com/pricing',
    label: 'Updatrr’s published pricing page',
    publisher: 'Updatrr',
    claim:
      'Growth $29.99/month, Pro $49.99/month, Pro AI $99.99/month. Read 20 December 2026: “Every plan includes a 30-day free trial with full features. No credit card required.” (the trial was 7 days in November 2026). Updatrr states it does not add a markup on Meta’s conversation fees and that Meta bills WhatsApp conversations separately. Pro lists a “Custom No-code Chatbot”, shown as “No-code AI Chatbot” in the plan comparison table. “AI Chatbot with Smart Human Handover”, AI voice calling and the unified WhatsApp, Instagram and Facebook inbox are on Pro AI only. Team members: 1 on Growth, 3 on Pro, 10 on Pro AI. No order limit is published on any plan, and the page publishes no per-message AI fee. It says country-wise pricing is available inside the dashboard and annual pricing is on request. Re-read 9 November 2026, unchanged. Re-read 24 November 2026: Growth $29.99, Pro $49.99, Pro AI $99.99 a month, 7-day free trial on every plan, no card; “AI Chatbot with Human Handover” ticked only on Pro AI; “Country-wise pricing available inside the dashboard”. (Correction, 25 and 26 November 2026: the no-markup line is in the pricing FAQ; the earlier note that it was gone was wrong.) Re-read 26 November 2026, single view (no billing toggle): Growth $29.99, Pro $49.99, Pro AI $99.99 a month; 7-day free trial, no card; country-wise pricing inside the dashboard; annual pricing on request (“Contact the Updatrr team”). The pricing FAQ and its FAQPage markup say “Updatrr does not add a markup on Meta’s conversation fees.” Team members 1, 3 and 10. Pro AI alone lists AI Chatbot with Smart Human Handover, AI Voice Calling, the unified WA, Instagram and FB inbox and the iOS and Android app. Re-read 28 November 2026: Growth $29.99, Pro $49.99, Pro AI $99.99 a month, 7-day free trial; the pricing FAQ still says “Updatrr does not add a markup on Meta’s conversation fees”; Pro AI is described as for brands that want AI-powered voice calling and a unified team inbox. Re-read 1 December 2026: Growth $29.99, Pro $49.99, Pro AI $99.99 a month, 7-day free trial; the pricing FAQ still says Updatrr does not add a markup on Meta’s conversation fees. Re-read 3 December 2026: Growth $29.99, Pro $49.99, Pro AI $99.99 a month; team members 1, 3 and 10; 7-day free trial on every plan; FAQ says “Updatrr does not add a markup on Meta’s conversation fees”; annual billing by contacting the team. Re-read 11 December 2026: Growth $29.99, Pro $49.99, Pro AI $99.99 a month; Growth lists COD Confirmation Reminders; “No-code AI Chatbot” from Pro, “AI Chatbot with Human Handover” on Pro AI only; the pricing FAQ and its FAQPage markup say “Updatrr does not add a markup on Meta’s conversation fees.” Re-read 17 December 2026: Growth $29.99, Pro $49.99, Pro AI $99.99 a month, unchanged; the free trial is now 30 days on every plan, no credit card required (it was 7 days on the 26 November and 11 December readings); team members 1, 3 and 10; the pricing FAQ still says “Updatrr does not add a markup on Meta’s conversation fees”. Re-read 20 December 2026: Growth $29.99, Pro $49.99, Pro AI $99.99 a month; “30-day free trial”; Pro AI “Best for brands that want AI-powered voice calling and a unified team inbox.”; the pricing FAQ and its FAQPage markup still say “Updatrr does not add a markup on Meta’s conversation fees.” Re-read 22 December 2026: $29.99, $49.99, $99.99; 30-day free trial, no card. Unchanged. Re-read 23 December 2026: Growth $29.99, Pro $49.99, Pro AI $99.99 a month; 30-day free trial on every plan, no card; team members 1, 3 and 10; no markup on Meta’s fees; annual pricing on request. No tracking pixel, profit or warranty feature named. Re-read 24 December 2026: $29.99, $49.99 and $99.99 a month, 30-day free trial on every plan, no card. Unchanged. Re-read 25 December 2026: same plans, 30-day trial, browse reminders and no-code chatbot from Pro. Its home page says it can identify anonymous store visitors through FlexyPass, ShopPass or Nitro and lets customers update the delivery address after ordering; updatrr.com/integrations/nitro says messages reach anonymous visitors before they add to cart; updatrr.com/features/cod-confirmation says buyers confirm or cancel the order. WITHDRAWN: our older reading that it has no pre-checkout visitor reach and no in-chat order changes.',
    verified: '2026-12-25',
  },
  littledataConversion: {
    id: 'littledataConversion',
    url: 'https://www.littledata.io/ecommerce-conversion-rate',
    label: 'Littledata’s Shopify conversion rate benchmark',
    publisher: 'Littledata',
    claim:
      'Median conversion rate 1.4% of sessions across 436 Shopify stores sending data to GA4, 90 days Jul 27 to Oct 24, 2026, generated Oct 28, 2026. Bottom 10% 0.3%, bottom 20% 0.5%, top 20% 2.7%, top 10% 3.7%. Mobile median 1.5%, desktop 1.4%. Definition: sessions with at least one purchase divided by all sessions.',
    verified: '2026-10-31',
  },
  littledataAddToCart: {
    id: 'littledataAddToCart',
    url: 'https://www.littledata.io/benchmarks/add-to-cart-rate',
    label: 'Littledata’s Shopify add to cart rate benchmark',
    publisher: 'Littledata',
    claim:
      'Median add to cart rate 6.8% of sessions. Bottom 10% 2.1%, bottom 20% 3.4%, top 20% 12%, top 10% 17%. Definition: the share of sessions in which a product was added to the cart. Same 436-store sample and 90-day window to Oct 24, 2026.',
    verified: '2026-10-31',
  },
  littledataCartAbandonment: {
    id: 'littledataCartAbandonment',
    url: 'https://www.littledata.io/benchmarks/cart-abandonment-rate',
    label: 'Littledata’s Shopify cart abandonment benchmark',
    publisher: 'Littledata',
    claim:
      'Median cart abandonment 79% across 433 Shopify stores. Best 10% 56%, best 20% 65%, worst 20% 90%, worst 10% 94%. Definition: of the sessions that added to cart, the share that did not purchase. 90 days to Oct 24, 2026.',
    verified: '2026-10-31',
  },
  littledataCheckout: {
    id: 'littledataCheckout',
    url: 'https://www.littledata.io/benchmarks/checkout-completion-rate',
    label: 'Littledata’s Shopify checkout completion benchmark',
    publisher: 'Littledata',
    claim:
      'Median checkout completion 49% across 435 Shopify stores. Bottom 10% 15%, bottom 20% 26%, top 20% 66%, top 10% 74%. Mobile median 63% (414 stores), desktop median 35% (412 stores). Definition: of the sessions that started checkout, the share that went on to purchase. 90 days to Oct 24, 2026.',
    verified: '2026-10-31',
  },
  littledataBounce: {
    id: 'littledataBounce',
    url: 'https://www.littledata.io/benchmarks/bounce-rate',
    label: 'Littledata’s Shopify bounce rate benchmark',
    publisher: 'Littledata',
    claim:
      'Median bounce rate 40% across 436 Shopify stores. Best 10% below 9.8%, best 20% below 20%, worst 20% above 56%, worst 10% above 63%. Definition: the share of sessions that were not engaged (under 10 seconds, one page and no conversion). 90 days to Oct 24, 2026.',
    verified: '2026-10-31',
  },
  littledataBeauty: {
    id: 'littledataBeauty',
    url: 'https://www.littledata.io/benchmarks/beauty',
    label: 'Littledata’s beauty and skincare benchmark',
    publisher: 'Littledata',
    claim:
      '39 beauty and skincare Shopify stores, medians: conversion 2.5%, add to cart 12%, checkout completion 50%, cart abandonment 75%, bounce 38%, AOV $69, mobile traffic share 69%. 90 days to Oct 24, 2026.',
    verified: '2026-10-31',
  },
  littledataSupplements: {
    id: 'littledataSupplements',
    url: 'https://www.littledata.io/benchmarks/supplements',
    label: 'Littledata’s health and supplements benchmark',
    publisher: 'Littledata',
    claim:
      '35 health and supplements Shopify stores, medians: conversion 2.4%, add to cart 8.2%, checkout completion 60%, cart abandonment 70%, bounce 47%, AOV $75, mobile traffic share 67%. 90 days to Oct 24, 2026.',
    verified: '2026-10-31',
  },
  littledataFood: {
    id: 'littledataFood',
    url: 'https://www.littledata.io/benchmarks/food-and-beverage',
    label: 'Littledata’s food and beverage benchmark',
    publisher: 'Littledata',
    claim:
      '32 food and beverage Shopify stores, medians: conversion 2.3%, add to cart 11%, checkout completion 53%, cart abandonment 77%, bounce 42%, AOV $85, mobile traffic share 54%. 90 days to Oct 24, 2026.',
    verified: '2026-10-31',
  },
  littledataFashion: {
    id: 'littledataFashion',
    url: 'https://www.littledata.io/benchmarks/fashion',
    label: 'Littledata’s fashion and apparel benchmark',
    publisher: 'Littledata',
    claim:
      '76 fashion and clothing Shopify stores, medians: conversion 1.0%, add to cart 6.0%, checkout completion 48%, cart abandonment 81%, bounce 42%, AOV $113, mobile traffic share 68%. 90 days to Oct 24, 2026.',
    verified: '2026-10-31',
  },
  littledataHome: {
    id: 'littledataHome',
    url: 'https://www.littledata.io/benchmarks/home',
    label: 'Littledata’s home and furniture benchmark',
    publisher: 'Littledata',
    claim:
      '63 home and furniture Shopify stores, medians: conversion 1.0%, add to cart 5.0%, checkout completion 51%, cart abandonment 80%, bounce 42%, AOV $211, mobile traffic share 65%. 90 days to Oct 24, 2026.',
    verified: '2026-10-31',
  },
  irpMarketData: {
    id: 'irpMarketData',
    url: 'https://www.irpcommerce.com/en/gb/ecommercemarketdata.aspx',
    label: 'IRP Commerce’s ecommerce market data',
    publisher: 'IRP Commerce',
    claim:
      'September 2026 view (the page defaults to the latest month): all-market conversion rate 1.97% (1.68% a year earlier), bounce rate 41.55%. CPA, which IRP defines as total marketing cost divided by total revenue, by traffic source: Google PPC 11.19%, Email Marketing 0.85%, Bing and Yahoo PPC 11.53%, Facebook Paid 49.76%. Sales by channel: Paid Search 63.5%, Direct 20.2%, Email 10%, Paid Social 0.5%. Retailers on IRP’s platform, reported in pounds. Free to use with the source cited.',
    verified: '2026-10-31',
  },
  watiPricing: {
    id: 'watiPricing',
    url: 'https://www.wati.io/pricing/',
    label: 'WATI’s published pricing page',
    publisher: 'WATI',
    claim:
      'Read 7 November 2026 and re-read 10 November 2026 (unchanged). Billed annually: Growth ₹2,199, Pro ₹4,899 and Business ₹14,799 a month. Add-ons on 10 November: 1,000 extra automation triggers ₹1,000/month, 2,000 extra Wati AI credits ₹1,600/month, additional WhatsApp numbers ₹2,499/month each; 7-day free trial, no setup fee; Growth lists 15k broadcasts a month. India plans billed quarterly: Growth ₹2,699/month (3 users, no additional users), Pro ₹5,799/month (5 users included, additional users ₹1,299/user/month), Business ₹16,799/month (5 users included, additional users ₹2,199/user/month). Billed monthly: ₹2,999, ₹6,499 and ₹18,499. Every plan card says “Additional charges apply for template messages”. Broadcasts are listed at “Standard rates” on Growth and Pro, and volume discounts on Business, but the per-message prices are on WATI’s own rate cards (see watiRateCard), which sit above Meta. A Shopify Integration add-on is listed at USD 4.99/month. Growth includes 1 Astra AI agent, 2,000 Wati AI credits and 1,000 free automation triggers a month; Pro 2 agents, 5,000 credits and 2,000 triggers; Business unlimited agents, 20,000 credits and 5,000 triggers. Advanced inbox features (teams, intelligent routing) start on Pro. Correction: an earlier reading of this entry (2 Nov 2026) took “Standard rates” to mean Meta’s rate passed through; WATI’s rate cards show that is wrong. Re-read 24 November 2026 on all three views: monthly Growth ₹2,999, Pro ₹6,499, Business ₹18,499; quarterly ₹2,699, ₹5,799, ₹16,799; annual ₹2,199, ₹4,899, ₹14,799. Growth includes 3 users, Pro and Business 5, extra users ₹1,299 (Pro) and ₹2,199 (Business) a month. Also read 24 November 2026: 7 days free trial; omnichannel inbox (WhatsApp, Calling, Facebook, Instagram, TikTok, Webchat, RCS); 1,000, 2,000 and 5,000 free automation triggers a month on Growth, Pro and Business; 1 Astra AI agent with 2,000 Wati AI credits on Growth, 2 agents with 5,000 on Pro, 20,000 credits on Business; Shopify features marked “Requires purchase of USD 4.99/Month Shopify addon”. Re-read 27 November 2026 on the Monthly, Quarterly and Annual tabs: ₹2,999 / ₹6,499 / ₹18,499; ₹2,699 / ₹5,799 / ₹16,799; ₹2,199 / ₹4,899 / ₹14,799; USD 4.99 Shopify add-on; 7 days free trial. Unchanged. Re-read 3 December 2026 on all three billing views: monthly Growth ₹2,999, Pro ₹6,499, Business ₹18,499 a month; quarterly ₹2,699, ₹5,799, ₹16,799 a month; annual ₹2,199, ₹4,899, ₹14,799 a month; extra users ₹1,299 a month on Pro and ₹2,199 on Business; Growth “No additional users”; some Shopify features require a USD 4.99 a month Shopify add-on; 7-day free trial. Re-read 7 December 2026 on all three billing views and the add-on selector: plans, seats and Shopify add-on unchanged. Trigger packs: 1,000 for ₹1,000, 2,000 for ₹2,000, 3,000 for ₹3,000, 4,000 for ₹4,000, 6,000 for ₹5,600, 10,000 for ₹8,800 a month. No pay-as-you-go plan is listed. No refunds, no cancellation fee. Footer: Clare.ai Limited. wati.io/pricing-comparison: multiple WhatsApp numbers are a Business-only add-on; opt-in widgets from Pro; Shopify segment sync, revenue attribution and Shopify events in automation rules on Business only. The same day Google’s AI Overview for “wati pricing india” showed figures that do not match: Growth from ₹1,999, Pro from ₹4,499, Business from ₹13,499, extra users ₹699 on Growth and ₹3,999 on Business, 1,000 triggers ₹1,600, pay-as-you-go ₹999. Re-read 11 December 2026 on the Monthly, Quarterly and Annual tabs: Growth ₹2,999 / ₹2,699 / ₹2,199, Pro ₹6,499 / ₹5,799 / ₹4,899, Business ₹18,499 / ₹16,799 / ₹14,799 a month; Growth 3 users, no additional users; extra users ₹1,299 (Pro) and ₹2,199 (Business); 2,000, 5,000 and 20,000 Wati AI credits a month; Shopify features require a USD 4.99 a month add-on. Unchanged. Re-read 13 December 2026 on the Monthly and Quarterly tabs: Growth ₹2,999 / ₹2,699 (3 users included, no additional users), Pro ₹6,499 / ₹5,799 (5 users, extra ₹1,299 a user a month), Business ₹18,499 / ₹16,799 (5 users, extra ₹2,199); Growth lists “10k API calls/month: No webhooks”, 1,000 free automation triggers, 2,000 Wati AI credits and 1 Astra AI agent; Pro lists “Engagement automation: Forms, connected chatbots, third-party webhooks” and 5,000 credits; Shopify features still marked “Requires purchase of USD 4.99/Month Shopify addon”; no GST line on the page. Unchanged. Re-read 18 December 2026: monthly Growth ₹2,999, Pro ₹6,499, Business ₹18,499; quarterly ₹2,699, ₹5,799 (and Business); annual ₹2,199, ₹4,899, ₹14,799; additional users ₹1,299 (Pro) and ₹2,199 (Business) a month. Unchanged. Re-read 22 December 2026: monthly ₹2,999, ₹6,499, ₹18,499; quarterly ₹2,699, ₹5,799, ₹16,799; annual ₹2,199, ₹4,899, ₹14,799; extra users ₹1,299 and ₹2,199. Unchanged. Facebook Business verification help is part of Dedicated Onboarding, a one-time fee, included with annual plans. Re-read 23 December 2026 on the monthly, quarterly and annual views: ₹2,999, ₹6,499, ₹18,499; ₹2,699, ₹5,799, ₹16,799; ₹2,199, ₹4,899, ₹14,799 a month; 3 users on Growth, 5 on Pro and Business, then ₹1,299 and ₹2,199 a user; 1,000, 2,000 and 5,000 triggers; “No webhooks” on Growth; Shopify add-on USD 4.99 a month. Unchanged. Re-read 25 December 2026 on all three tabs: Growth ₹2,999, ₹2,699 and ₹2,199; Pro ₹6,499, ₹5,799 and ₹4,899; Business ₹18,499, ₹16,799 and ₹14,799 (monthly, quarterly, annual); extra users ₹1,299 on Pro and ₹2,199 on Business. Re-read 27 December 2026 on all three tabs: Growth ₹2,999, ₹2,699, ₹2,199; Pro ₹6,499, ₹5,799, ₹4,899; Business ₹18,499, ₹16,799, ₹14,799; extra users ₹1,299 on Pro and ₹2,199 on Business; Shopify add-on USD 4.99 a month; 7-day free trial. Unchanged. Re-read 29 December 2026: Growth ₹2,999, ₹2,699, ₹2,199; Pro ₹6,499, ₹5,799, ₹4,899; Business ₹18,499, ₹16,799, ₹14,799 (monthly, quarterly, annual); extra users ₹1,299 on Pro; Shopify add-on USD 4.99 a month. Unchanged. Re-read 2 January 2027: monthly, quarterly and annual prices and the add-ons unchanged; 7-day trial.',
    verified: '2027-01-02',
  },
  watiBillingHelp: {
    id: 'watiBillingHelp',
    url: 'https://support.wati.io/en/articles/13168017-how-to-update-your-company-billing-information-in-wati',
    label: 'Wati’s help centre on billing and GST',
    publisher: 'WATI',
    claim:
      'Read 7 December 2026. Wati is “a software service provided by a supplier outside India”. With a valid GSTIN Wati does not collect GST and the customer pays it under reverse charge; without one Wati collects it. Payment article: INR plans by credit card, debit card renewals can fail, bank transfer only in USD. Credits article: Indian customers keep a minimum wallet balance of ₹500; campaigns and automated messages stop when credits run out. Cancellation article: Growth and Pro cancel in the account, Business contacts billing at least 3 days before renewal.',
    verified: '2026-12-07',
  },
  watiRateCard: {
    id: 'watiRateCard',
    url: 'https://cdn.clare.ai/pricing/Wati-Pricing-Rate-Card-Growth-Plan-INR-I.pdf',
    label: 'WATI’s INR rate card for the Growth plan',
    publisher: 'WATI',
    claim:
      'Rate card dated 1 October 2026, linked from wati.io/pricing as “View Rate Card”, read 7 November 2026; the three PDFs were still last modified 1 October 2026 when checked on 10 November 2026. India (+91) per message: Growth plan marketing ₹1.0357, utility ₹0.1495, authentication ₹0.1495, service ₹0.1380. The Pro plan card lists ₹0.9926, ₹0.1495, ₹0.1495, ₹0.1380 and the Business plan card ₹0.9667, ₹0.1380, ₹0.1380, ₹0.1231. Against Meta’s ₹0.8631 marketing and ₹0.1150 utility, Growth is 20% above Meta on marketing and 30% on utility; Pro 15% and 30%; Business 12% and 20%. States that every business gets 1,000 free service messages a month. On 16 November 2026 all three PDFs still showed Last-Modified 1 October 2026. Re-read 24 November 2026: India marketing ₹1.0357. On 27 November 2026 the Growth INR PDF still returned Last-Modified 1 October 2026. Re-read 30 November 2026: the Growth and Business INR PDFs are still last modified 1 October 2026 and show India marketing ₹1.0357 (Growth) and ₹0.9667 (Business). Re-read 7 December 2026: all three PDFs dated 1 October 2026, India rates unchanged. Re-read 9 December 2026: India marketing ₹1.0357, utility ₹0.1495, authentication ₹0.1495. Unchanged. Re-read 13 December 2026 (PDFs still dated October 1, 2026): Growth India marketing ₹1.0357, utility ₹0.1495, authentication ₹0.1495, service ₹0.1380; Business India marketing ₹0.9667, utility ₹0.1380, service ₹0.1231. Unchanged. Checked 14 December 2026: wati.io/pricing still links the Growth, Pro and Business INR PDFs, and all three still return Last-Modified 1 October 2026, so the rates read 13 December stand. Re-read 23 December 2026: all three INR PDFs last modified 1 October 2026; India marketing ₹1.0357, ₹0.9926, ₹0.9667 and utility ₹0.1495, ₹0.1495, ₹0.1380. Unchanged. Checked 27 December 2026: all three INR PDFs still return Last-Modified 1 October 2026, so the rates read 23 December stand. Re-read 1 January 2027: the Growth and Business INR cards are now dated January 1, 2027. Growth India marketing ₹1.0357, utility and authentication ₹0.1495, service ₹0.1380; Business India marketing ₹0.9667, utility and authentication ₹0.1380, international authentication ₹2.9965, service ₹0.1231. Unchanged. The Pro card was not opened that day. Re-read 2 January 2027: Growth 1.0357, Pro 0.9926 and Business 0.9667 per marketing message, unchanged.',
    verified: '2027-01-02',
  },
  zokoPricing: {
    id: 'zokoPricing',
    url: 'https://www.zoko.io/pricing',
    label: 'Zoko’s published pricing page',
    publisher: 'Zoko',
    claim:
      'Read 12 November 2026: Starter $49.99/month with a $0.015 markup on all conversations and unlimited agents; Plus $79.99/month with 5,000 conversations at no markup then $0.00199 each, 5 agents then $15 each; Elite $139.99/month with 100,000 conversations then $0.00099 each, 10 agents then $12 each. Priced in US dollars with no rupee plan and no billing toggle; every feature is on every plan; 7-day free trial. WhatsApp is charged at Meta’s rate card, paid directly to Meta; Instagram $9.99/month. Essential flows are free on every plan and include double-confirm COD orders and convert COD to prepaid; premium flows are $5.99 a month per flow, with 500K flow steps a month included then $0.0002 a step. AI agents are $24.99/month plus $0.09 per resolution, and an order-taking agent is $24.99/month plus 3% of order value. A conversation is a 24-hour session that starts with the first business message. Re-read 24 November 2026 (no billing toggle; monthly or yearly, no contracts): Starter $49.99 a month with a $0.015 markup on all conversations and unlimited agents; Plus $79.99 with 5,000 conversations at $0 markup then $0.00199 each, first 5 agents free then $15; Elite $139.99 with 100,000 conversations at $0 markup then $0.00099, first 10 agents free then $12. WhatsApp at Meta’s rate card, paid directly to Meta. Essential flows free on every plan: 11 pre-built flows including abandoned checkout recovery, double-confirm COD orders, convert COD to prepaid and order notifications; premium flows $5.99 a month each; AI agents $24.99 a month plus $0.09 per resolution, or plus 3% of order value for the order-taking agent. Re-read 25 November 2026 (monthly view only, no yearly prices shown): unchanged, Starter $49.99 with $0.015 markup on all conversations, Plus $79.99 with 5,000 conversations at $0 markup, Elite $139.99 with 100,000; “Zoko charges are always in USD”; subscription charged on the first day of each period, usage billed after the month ends. Re-read 28 November 2026: Starter $49.99 with $0.015 markup on all conversations, Plus $79.99 with 5,000 conversations at no markup then $0.00199, Elite $139.99; essential flows (11 pre-built, including double-confirm COD orders and convert COD to prepaid) free on every plan. Re-read 3 December 2026: unchanged, Starter $49.99 with $0.015 markup on all conversations and unlimited agents, Plus $79.99 with 5,000 conversations at no markup then $0.00199 and 5 agents then $15 each, Elite $139.99 with 100,000 conversations then $0.00099 and 10 agents then $12 each; Instagram $9.99 a month; essential flows free (11 pre-built including double-confirm COD orders and convert COD to prepaid); premium flows $5.99 a month per flow; AI agents $24.99 a month plus $0.09 per resolution, or plus 3% of order value for the order-taking agent; 7-day free trial. Re-read 13 December 2026: Starter $49.99 ($0.015 markup on all conversations), Plus $79.99 (5K conversations at $0 markup, then $0.00199 a conversation; first 5 agents $0, then $15 an agent), Elite $139.99 (100K conversations at $0 markup, then $0.00099; first 10 agents $0, then $12 an agent). Re-read 18 December 2026: Starter $49.99 with $0.015 markup on all conversations, Plus $79.99 (5K conversations at $0, then $0.00199, first 5 agents free, $15 after), Elite $139.99 (100K at $0, then $0.00099, 10 agents, $12 after); Meta\'s rate card paid directly to Meta; 11 pre-built flows free; premium flows $5.99 a month. Re-read 20 December 2026: Starter $49.99 with $0.015 markup on all conversations, Plus $79.99 (5K conversations at $0 markup, then $0.00199; $15 an agent after the first 5), Elite $139.99 (then $0.00099; $12 an agent); Instagram $9.99; 11 pre-built flows including double-confirm COD orders and convert COD to prepaid; premium flows $5.99; AI agents $24.99 plus $0.09 per resolution. Re-read 22 December 2026: $49.99, $79.99, $139.99; $0.015 per conversation on Starter; flows $5.99; agents $24.99 plus $0.09 or 3%; 7-day trial. Unchanged. Re-read 23 December 2026: Starter $49.99, Plus $79.99, Elite $139.99 a month; AI agents $24.99 a month plus $0.09 per resolution, first 100 resolutions free; 7-day trial. Unchanged. Re-read 29 December 2026: Starter $49.99, Plus $79.99, Elite $139.99 a month; $0.015 a conversation on Starter; Plus 5,000 free then $0.00199, 5 agents then $15; Elite 100,000 free then $0.00099, 10 agents then $12; 11 pre-built flows free including COD confirmation and COD to prepaid, premium flows $5.99; AI agents $24.99 plus $0.09 a resolution (first 100 free), the order-taking agent $24.99 plus 3% of order value (first 100 orders free); 7-day trial. Unchanged.',
    verified: '2026-12-29',
  },
  zokoShopifyListing: {
    id: 'zokoShopifyListing',
    url: 'https://apps.shopify.com/whatsapp-button-chat',
    label: 'Zoko on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 12 November 2026 from India: Starter ₹4,687.47, Plus ₹7,500.52, Elite ₹13,126.61 and Max ₹46,883.15 a month, as Shopify’s INR estimates at 1 INR = 0.0107 USD (about ₹93.77 to the dollar). Max lists 5 million conversations then $0.00049 each and 30 agents then $9 each, and is not shown on zoko.io/pricing. Rated 4.9 from 475 reviews. 7-day free trial. Re-read 25 November 2026 (fetched at 1 INR = 0.0108 USD): name “Zoko WhatsApp Marketing & Chat”, Bourbon Science Inc., based in India, launched 8 December 2020, rated 4.9 from 481 reviews, no free plan, 7-day free trial on every plan; Starter ₹4,644.70, Plus ₹7,432.08, Elite ₹13,006.84, Max ₹46,455.38 a month as Shopify’s estimates. Lists cart recovery, COD verification, order updates and a WhatsApp catalog synced from Shopify. Re-read 3 December 2026: “Zoko WhatsApp Marketing & Chat”, Built for Shopify, rated 4.9 from 484 reviews; Starter ₹4,627.93, Plus ₹7,405.25, Elite ₹12,959.88 a month as Shopify’s INR estimates at 1 INR = 0.0108 USD; 7-day free trial. Re-read 5 December 2026: “Zoko WhatsApp Marketing & Chat”, Built for Shopify, rated 4.9 from 484 reviews, unchanged. Re-read 18 December 2026: 4.9 from 496 reviews (459 five-star), Built for Shopify. Starter ₹4,604.70, Plus ₹7,368.07, Elite ₹12,894.82, Max ₹46,055.29 a month (Shopify estimates); 7-day trial. Re-read 22 December 2026: 4.9 from 495 reviews; Plus ₹7,385.96 (Shopify estimate). Re-read 23 December 2026: 4.9 from 495 reviews; Starter ₹4,618.10, Plus ₹7,389.51, Elite ₹12,932.34, Max ₹46,189.31 a month (Shopify estimates). Re-read 29 December 2026: 4.9 from 494 reviews; Starter ₹4,644.79, Plus ₹7,432.22, Elite ₹13,007.08, Max ₹46,456.25 a month (Shopify estimates at 1 INR = 0.0108 USD).',
    verified: '2026-12-29',
  },
  delightchatShopifyListing: {
    id: 'delightchatShopifyListing',
    url: 'https://apps.shopify.com/delightchat-ecommerce-customer-service',
    label: 'DelightChat on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 5 December 2026. Listed as “DC: WhatsApp Marketing + API”, described as an AI chatbot for Instagram, Facebook and email with WhatsApp automation and cart recovery. Rated 4.9 from 221 reviews. Re-read 18 December 2026: 4.9 from 221 reviews (199 five-star), Built for Shopify, listed as DC: WhatsApp Marketing + API. Startup ₹2,671.26 (500 support tickets, 2,500 marketing contacts; cart and checkout recovery, COD verification and COD to prepaid), Scale ₹9,119.13, Growth ₹27,541.61 a month (Shopify estimates); 14-day trial.',
    verified: '2026-12-18',
  },
  watiShopifyListing: {
    id: 'watiShopifyListing',
    url: 'https://apps.shopify.com/wati-abandonedcart-recovery',
    label: 'WATI on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 5 December 2026. Listed as “Wati: WA Cart Recovery & AI”, described as recovering carts with AI-powered WhatsApp chat. Rated 3.7 from 121 reviews, the lowest Shopify App Store score of the eleven apps compared on /blog/best-whatsapp-apps-for-shopify. Re-read 18 December 2026: Wati: WA Cart Recovery & AI, 3.8 from 118 reviews (84 five-star, 24 one-star), Built for Shopify. Growth ₹6,355.76, Pro ₹13,724.75, Business ₹32,147.23 a month (Shopify estimates); 7-day trial. Re-read 23 December 2026 from India: 3.6 from 118 reviews; Growth ₹6,374.25, Pro ₹13,764.69, Business ₹32,240.78 a month (Shopify estimates). Re-read 24 December 2026 from India: 3.6 from 119 reviews (83 five-star, 8 four, 2 three, 0 two, 26 one-star); Growth ₹6,400.68, Pro ₹13,821.76, Business ₹32,374.47 a month (Shopify estimates); 7-day trial.',
    verified: '2026-12-24',
  },
  bitespeedPricing: {
    id: 'bitespeedPricing',
    url: 'https://www.bitespeed.co/pricing',
    label: 'BiteSpeed’s pricing page',
    publisher: 'BiteSpeed',
    claim:
      'BiteSpeed publishes no prices. Requesting https://www.bitespeed.co/pricing returns a single redirect to https://www.bitespeed.co/request-demo, so there is no plan, tier or per-message rate a buyer can read before speaking to sales. Re-read 17 November 2026: still redirects (“Talk to us. Our sales team will get in touch with you.”). Home page: “Trusted by 5000+ brands”, WhatsApp, Voice, Email and SMS, AI voice agents. Shopify app (apps.shopify.com/bitespeed-fb-messenger-chatbot): “Free to install. Additional charges may apply”, rated 4.6 from 406 reviews, charges billed in USD/INR every 30 days. Re-read 25 November 2026 with curl and a browser user agent: HTTP 301 to https://www.bitespeed.co/request-demo (page title “Request Demo”). Shopify listing “B: WhatsApp, Voice, SMS & Chat”, launched 7 October 2019, based in India: 4.6 from 408 reviews (374 five-star, 23 one-star), no Built for Shopify badge, “Free to install. Additional charges may apply.” with no plan prices and no trial length; names COD verification, converting COD to prepaid, order updates, shipping alerts and an AI voice agent. Re-read 28 November 2026: still a 301 redirect to /request-demo, titled “Request Demo”, saying “Talk to us. Our sales team will get in touch with you.” No plan, price or per-message rate. Re-read 8 December 2026 in a browser: bitespeed.co/pricing and /whatsapp/pricing both still redirect to /request-demo; no price. Re-read 18 December 2026: bitespeed.co/pricing still redirects to bitespeed.co/request-demo. Re-read 20 December 2026 in the browser from India: bitespeed.co/pricing still redirects to bitespeed.co/request-demo, now titled “Book a Demo | BiteSpeed” and reading “Get a personalised demo with our team.”; no plan, price or per-message rate. Shopify listing “B: WhatsApp, Voice, SMS & Chat” rated 4.4 from 410 reviews, no Built for Shopify badge, “Free to install. Additional charges may apply.”; still names AI voice agents that confirm COD orders and converting cash on delivery to prepaid. Re-read 22 December 2026: still redirects to the demo request form. Re-read 2 January 2027: bitespeed.co/pricing still redirects to /request-demo, but Bitespeed now publishes plan prices on its Shopify App Store listing (bitespeedListing), so “publishes no prices” above is WITHDRAWN. No per-message rate is published on either.',
    verified: '2027-01-02',
  },
  dondyListing: {
    id: 'dondyListing',
    url: 'https://apps.shopify.com/dondy-marketing-ai',
    label: 'Dondy’s Shopify App Store listing',
    publisher: 'Shopify',
    claim:
      'Dondy carries the Built for Shopify badge, lists a free plan and a free trial, is rated 4.9 from 835 reviews, and the listing states the developer is based in India. Served to an Indian store in rupees: Pro ₹656.88, Power Automation ₹7,517.01 and Elite ₹15,034.96 a month, against $6.99, $79.99 and $159.99 list prices, which is about ₹93.97 to the dollar; Shopify bills in the store’s currency at the exchange rate on the day of each charge. Power says WhatsApp automation rates start from $0.0158 (US), Elite from $0.0126 (US), and both include 1,000 one-click messages every 30 days. COD verification is named among the chat features. Interface languages are English, Spanish, Italian, Portuguese (Brazil) and French. Re-read 24 November 2026: Built for Shopify, based in India, 4.9 from 829 reviews. Free plan is the WhatsApp button only; Pro $6.99 a month (manual abandoned cart recovery and manual order confirmation messages); Power Automation $79.99 (WhatsApp abandoned cart recovery, campaigns, Shopify inbox, official API; rates from $0.0158 US); Elite $159.99 (AI chatbot, inbox with 5 agents). Billed in USD. Lists COD verification. Re-read 25 November 2026: name “Dondy: WhatsApp Marketing+Chat”, Built for Shopify, 4.9 from 828 reviews, launched 15 March 2023; tagged “Based in India” while the developer address on the same page reads Givatayim, Israel; languages now also include Turkish. Pro about ₹649.46, Power Automation about ₹7,432.08, Elite about ₹14,865.09 a month as Shopify’s estimates at 1 INR = 0.0108 USD. Re-read 5 December 2026: “Dondy: WhatsApp Marketing+Chat” rated 4.9 from 835 reviews (767 five-star, 37 four, 7 three, 4 two, 20 one). Re-read 18 December 2026: 4.9 from 837 reviews (770 five-star), Built for Shopify. Free chat button; Pro ₹643.87, Power Automation ₹7,368.07, Elite ₹14,737.07 a month (Shopify estimates); rates shown for the US only. Re-read 22 December 2026: 4.9 from 839 reviews, Built for Shopify, tagged “Based in India”; COD verification listed. Re-read 24 December 2026 from India: 4.9 from 839 reviews (772 five-star, 36 four, 7 three, 4 two, 20 one-star), Built for Shopify; Free (chat button, unlimited conversations, prefilled messages), Pro ₹648.42, Power Automation ₹7,420.15, Elite ₹14,841.24 a month (Shopify estimates); 7-day trial on paid plans; COD verification listed; languages English, Spanish, Italian, Portuguese (Brazil), French and Turkish. CORRECTION: “Based in India” sits under the heading “Popular with stores like yours”, so it describes the stores that use the app, not the developer, whose address is Givatayim, Israel. The same label appears on Meta’s own app. Re-read 1 January 2027: Built for Shopify, 4.9 from 830 reviews (766 five-star, 33 four, 7 three, 4 two, 20 one). Pro ₹654.85, Power Automation ₹7,493.77, Elite ₹14,988.48 a month as Shopify’s estimates at 1 INR = 0.0107 USD; WhatsApp rates from $0.0126 (US) on Elite; 7-day free trial.',
    verified: '2027-01-01',
  },
  dondyPricing: {
    id: 'dondyPricing',
    url: 'https://www.dondy.net/dondy-pricing',
    label: 'Dondy’s pricing page and per-market rate table',
    publisher: 'Dondy',
    claim:
      'Plans in US dollars, each with a 7-day free trial: Free $0, Pro $6.99, Advanced $14.99, Power Automation $79.99, Elite $159.99 and Ultimate $299 a month, with 25% off yearly. Power says automation rates start from $0.0158 (US) and include 1,000 one-click messages every 30 days. A “WhatsApp API Pricing, Market Rate Per Message (US$)” table lists India at $0.01888, North America $0.04, Colombia $0.02, Turkey $0.01744 and Rest of Central & Eastern Europe $0.1376. The table does not split marketing from utility messages. India rate re-read 16 November 2026: still $0.01888. Re-read 25 November 2026: Free $0 (widget, 10 manual abandoned cart and 10 manual order confirmation messages), Pro $6.99, Power Automation $79.99, Elite $159.99, Ultimate $299 a month; India $0.01888 per message in a single-column table; no saving or markup claim on the page. Re-read 30 November 2026: India still $0.01888 in the per-market table. Re-read 12 December 2026: India still $0.01888 in the “WhatsApp API Pricing, Market Rate Per Message (US$)” table. Re-read 14 December 2026: India still $0.01888 in the per-market table. Re-read 22 December 2026: Pro $6.99, Power Automation $79.99, Elite $159.99, Ultimate $299; India $0.01888. Unchanged. Re-read 24 December 2026: Free, Pro $6.99, Power Automation $79.99, Elite $159.99, Ultimate $299, 7-day trial; Free includes 10 manual abandoned cart and 10 manual order confirmation messages; India $0.01888, North America $0.04, Rest of Central & Eastern Europe $0.1376. WITHDRAWN: the Advanced $14.99 plan is no longer shown. Re-read 1 January 2027: India is now $0.0144 per message (it was $0.01888 on 24 December 2026), exactly 1.6 times the $0.009 on Meta’s January 2027 USD card. North America $0.04, Colombia $0.02, Turkey $0.01744 and Rest of Central & Eastern Europe $0.1376 unchanged. Free, Pro $6.99, Power Automation $79.99, Elite $159.99, Ultimate $299, 7-day trial.',
    verified: '2027-01-01',
  },
  quickreplyBitespeedPricing: {
    id: 'quickreplyBitespeedPricing',
    url: 'https://www.quickreply.ai/blog/whatsapp/bitespeed-pricing',
    label: 'QuickReply’s page on Bitespeed pricing',
    publisher: 'QuickReply (a competing WhatsApp vendor)',
    claim:
      'Third-party, not a Bitespeed source: cited only to show what competing vendors claim about Bitespeed, never as Bitespeed’s price. Read 28 November 2026: says Bitespeed’s pricing is in USD with a Free plan at $0, a Business plan at $249.99 a month and an Enterprise plan at $499.99 a month, each paid plan with a 14-day free trial. The page carries no date. Re-read 8 December 2026: same figures ($0, $249.99, $499.99, 14-day trial); the page now shows 7 January 2026.',
    verified: '2026-12-08',
  },
  chatmitraBitespeed: {
    id: 'chatmitraBitespeed',
    url: 'https://chatmitra.com/chatmitra-vs-bitespeed/',
    label: 'ChatMitra’s ChatMitra vs Bitespeed page',
    publisher: 'ChatMitra (a competing WhatsApp vendor)',
    claim:
      'Third-party, not a Bitespeed source: cited only to show what competing vendors claim about Bitespeed. Read 28 November 2026, page marked “Last verified: August 2026”: Bitespeed’s WhatsApp Stack starts around $250 a month (roughly ₹21,480), $250 to $500 a month (Full Stack) plus add-ons and per-message charges, AI chatbot and AI marketing about $100 a month extra each. Re-read 8 December 2026: unchanged.',
    verified: '2026-12-08',
  },
  bitespeedListing: {
    id: 'bitespeedListing',
    url: 'https://apps.shopify.com/bitespeed-fb-messenger-chatbot',
    label: 'BiteSpeed on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 25 November 2026: “B: WhatsApp, Voice, SMS & Chat” by BiteSpeed, based in India, launched 7 October 2019, rated 4.6 from 408 reviews, no Built for Shopify badge. Pricing reads “Free to install. Additional charges may apply.” with one plan block and no prices or trial length. Features named: abandoned cart recovery, COD verification, converting COD to prepaid, order updates and shipping alerts, WhatsApp broadcasts, AI chatbots, an AI voice agent, SMS and email reminders. Re-read 28 November 2026: unchanged, 4.6 from 408 reviews, “Free to install. Additional charges may apply.”, no Built for Shopify badge; the description says AI voice agents call shoppers to recover abandoned carts and confirm COD orders, and names converting cash on delivery to prepaid. Re-read 2 December 2026: “B: WhatsApp, Voice, SMS & Chat”, rated 4.6 from 409 reviews. Re-read 5 December 2026: “B: WhatsApp, Voice, SMS & Chat” rated 4.6 from 406 reviews (372 five-star). Re-read 8 December 2026: 4.6 from 405 reviews (371 five-star, 24 one-star), “Free to install. Additional charges may apply.”, one plan block, no trial length; “billed in USD/INR” and “billed in USD” both appear. Re-read 18 December 2026: 4.4 from 409 reviews (371 five-star, 28 one-star), Built for Shopify; free to install, charges billed in USD or INR. Re-read 20 December 2026 from India: rated 4.4 from 410 reviews, no Built for Shopify badge; “Free to install. Additional charges may apply.” Re-read 22 December 2026: 4.4 from 411 reviews; “Free to install. Additional charges may apply.” Re-read 2 January 2027: the listing now shows plans. Free plan: chat button, AI voice agent, abandoned cart recovery, broadcasts, support inbox, popup widget, spin the wheel. WhatsApp Insta Pro ₹23,359.66 a month and Omnichannel ₹32,741.05 a month, each with a 14-day free trial; Omnichannel names 25k free emails a month, calling and a dedicated manager. “All charges are billed in USD/INR. Recurring and usage-based charges are billed every 30 days.” No word on GST. 4.4 from 409 reviews: 371 five-star, 7 four-star, 3 two-star, 28 one-star. About $249 and $349 is our sum at ₹93.81 a dollar.',
    verified: '2027-01-02',
  },
  shopifyCustomerNotifications: {
    id: 'shopifyCustomerNotifications',
    url: 'https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications',
    label: 'Shopify Help Center: customer notifications',
    publisher: 'Shopify',
    claim:
      'Read 25 November 2026: customer notifications are automated emails and SMS messages about orders, shipping and accounts: order confirmation, shipping confirmation and update, out for delivery and delivered (from carrier or fulfilment-app tracking events, not for local delivery), refund and cancellation. WhatsApp is not offered as a channel for them; Shopify Messaging’s WhatsApp pages cover marketing to opted-in subscribers only. Re-read 24 December 2026: still “automated emails and SMS messages”; WhatsApp is not named. Unchanged.',
    verified: '2026-12-24',
  },
  globalCartAppListings: {
    id: 'globalCartAppListings',
    url: 'https://apps.shopify.com/klaviyo-email-marketing',
    label: 'Klaviyo, Omnisend and Brevo PushOwl on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 25 November 2026 at 1 INR = 0.0108 USD: Klaviyo: Email Marketing & SMS 4.7 from 3,471, free up to 250 active profiles and 500 emails a month, SMS from ₹1,393.69 and email from ₹1,858.25 a month. Omnisend Email Marketing & SMS (apps.shopify.com/omnisend) 4.7 from 3,243, free for 250 contacts and 500 emails a month with abandoned cart emails, Standard ₹1,486.60 a month. Brevo PushOwl: Email,Push,SMS (apps.shopify.com/pushowl) 4.8 from 2,326, free Basic bundle with 500 web push and 500 emails and no cart automation, Plus ₹1,765.34 a month. Wiz AI Email & Abandoned Cart (apps.shopify.com/emailwiz) 5.0 from 241, free up to 500 active contacts, Pro ₹2,786.45. Cartly (apps.shopify.com/cartly) “not currently available on the Shopify App Store”. Re-read 22 December 2026: Klaviyo 4.7 from 3,539, SMS ₹1,385.04, email ₹1,846.72; Omnisend 4.7 from 3,271, Standard ₹1,477.38; Brevo PushOwl 4.8 from 2,349, Plus ₹1,754.39; free tiers unchanged. Wiz AI 5.0 from 243, Pro ₹2,677.75 with a 7-day trial. WITHDRAWN: Wiz AI’s free plan up to 500 contacts; its Free plan is now for development stores, and emailwiz.ai/pricing lists $29 up to 2,000 contacts, $44 up to 2,500, $80 up to 5,000.',
    verified: '2026-12-22',
  },
  zohoWhatsappPricingCalculator: {
    id: 'zohoWhatsappPricingCalculator',
    url: 'https://www.zoho.com/salesiq/tools/whatsapp-pricing-calculator.html',
    label: 'Zoho SalesIQ WhatsApp pricing calculator',
    publisher: 'Zoho',
    claim:
      'Read 12 December 2026: a free WhatsApp Business API pricing calculator, “Prices based on the official Meta rate card”, with an “Add markets to calculation” list of 228 countries. The page never mentions a platform markup, platform fee or BSP. Named by Google’s AI Overview for “whatsapp api cost calculator india” on 12 December 2026.',
    verified: '2026-12-12',
  },
  metaUsdRateCard: {
    id: 'metaUsdRateCard',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing',
    label: 'Meta’s USD rate card for the WhatsApp Business Platform',
    publisher: 'Meta',
    claim:
      'The “USD list rates” sheet linked from Meta’s pricing documentation, titled “Cost per message in USD on the WhatsApp Business Platform, effective October 1, 2026”, lists India at $0.0118 marketing, $0.0014 utility, $0.0014 authentication, $0.0304 authentication-international and $0.0014 service. Marketing rows for comparison: North America $0.025, Colombia $0.0125, Turkey $0.0109, Rest of Central & Eastern Europe $0.086. Re-read 30 November 2026: the USD list-rate sheet (“effective October 1, 2026”) still lists India at $0.0118 marketing, $0.0014 utility, authentication and service, $0.0304 authentication-international. Re-read 12 December 2026: the USD list-rate sheet (“effective October 1, 2026”) still lists India at $0.0118 marketing, $0.0014 utility, authentication and service, $0.0304 authentication-international. The new “USD rates effective Jan. 1, 2027” sheet lists India at $0.009 marketing, $0.0012 utility, authentication and service, $0.026 authentication-international; the page says “USD rate card: Rates decrease for messages to India and Indonesia”. Re-read 24 December 2026 on Meta’s price tool in USD: India marketing $0.0118, utility $0.0014; Rest of Central & Eastern Europe marketing $0.0860. The documentation still says dollar rates for India fall on 1 January 2027. Unchanged. Re-read 1 January 2027: the documentation (“Updated: Dec 15, 2026”) says dollar rates fall for India and Indonesia with the January 2027 card. Meta’s public price tool in USD still showed India marketing $0.0118 and utility $0.0014 early that day (about 01:12 UTC); the $0.009 and $0.0012 come from the January sheet read on 12 December 2026.',
    verified: '2027-01-01',
  },
  ecbUsdInr: {
    id: 'ecbUsdInr',
    url: 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html',
    label: 'the European Central Bank’s euro reference exchange rates',
    publisher: 'European Central Bank',
    claim:
      'Reference rates for 6 November 2026, quoted against the euro: US dollar 1.1165, Indian rupee 104.8645, which implies ₹93.92 per US dollar. The ECB states the rates are published for information purposes only and not for transactions. Read again 16 November 2026: the 13 November 2026 reference rates were USD 1.1052 and INR 104.1575, about ₹94.24 per US dollar; the site keeps the 6 November rate for consistency until the next sitewide pricing pass. Read 30 November 2026: the 27 November 2026 reference rates were USD 1.0957 and INR 101.9040, about ₹93.00 per US dollar; the site still converts at the 6 November rate for consistency. Read 8 December 2026: the 7 December 2026 reference rates were USD 1.0865 and INR 100.7510, ₹92.73 per US dollar; used only on /blog/bitespeed-pricing-india, where $250 is ₹23,182, $350 is ₹32,455, $500 is ₹46,365 and $3,000 is ₹2,78,189.',
    verified: '2026-12-08',
  },
  getgabsPricing: {
    id: 'getgabsPricing',
    url: 'https://getgabs.com/pricing/',
    label: 'Getgabs’s published pricing page',
    publisher: 'Getgabs',
    claim:
      'Read from India: Basic ₹699, Plus ₹1,499 and Pro ₹4,499 a month, or ₹6,990, ₹14,990 and ₹44,990 a year, each plan labelled “0% Markup”, with free onboarding and setup. Broadcast limits are 30,000, 500,000 and unlimited a month. Lists Meta messaging cost as marketing ₹0.8631, authentication ₹0.115, utility ₹0.115 and service ₹0.115 after 1,000 messages a month. Re-read 24 November 2026, monthly view: Basic ₹699, Plus ₹1,499, Business ₹2,999 a month, each “0% Markup”, Enterprise custom; Meta cost listed as marketing ₹0.8631, utility ₹0.115, service ₹0.115 after 1,000 a month; annual billing gives 2 months free. Re-read 26 November 2026: monthly Basic ₹699 (admin only, 30,000 broadcasts), Plus ₹1,499 (10 users, 5,00,000 broadcasts), Business ₹2,999 (20 users, 15,00,000 broadcasts), Enterprise custom; annual view ₹6,990, ₹14,990 and ₹29,990 a year (“2 Months Free”); every plan “0% Markup”; Shopify App an add-on on Basic and included on Plus and Business; order update notifications and abandoned checkout reminders ticked from Plus; no COD confirmation or COD to prepaid row; the page still says Meta charges “on a per-conversation basis”. Re-read 29 November 2026: Basic ₹699, Plus ₹1,499, Business ₹2,999 a month, Meta India rates ₹0.8631 marketing and ₹0.115 utility, no COD row in the plan table, and the page still says Meta charges per conversation. Re-read 2 December 2026 in the browser from India (the page shows USD to non-Indian visitors): monthly Basic ₹699 (admin only, 30,000 broadcasts, 3,000 widget views), Plus ₹1,499 (10 users, 5,00,000 broadcasts), Business ₹2,999 (20 users, 15,00,000 broadcasts, priority support), Enterprise custom (50 users); annual ₹6,990, ₹14,990 and ₹29,990 a year, 2 months free; every plan “0% Markup”, free onboarding and setup; Meta cost listed as marketing ₹0.8631, authentication, utility and service ₹0.115, 1,000 free incoming messages a month; plan table: order update notifications and abandoned checkout reminders crossed out on Basic and ticked on Plus, Business and Enterprise; Shopify App crossed out on Basic, “Add ons” on Plus, ticked on Business and Enterprise; no tax line. Re-read 3 December 2026 in the browser from India: monthly Basic ₹699, Plus ₹1,499, Business ₹2,999, Enterprise custom; annual ₹6,990, ₹14,990 and ₹29,990 a year (“or ₹8,388, ₹17,988, ₹35,988 when billed monthly”); every plan “0% Markup”; Plus 10 users, Business 20; the page still says Meta charges “on a per-conversation basis”. Re-read 5 December 2026 from the browser, INR view (page titled “WhatsApp Business API Pricing 2027”): Basic ₹699, Plus ₹1,499, Business ₹2,999 a month, Enterprise custom, all labelled 0% Markup, with two months free on annual billing and free onboarding. Meta charges passed through on every plan: marketing ₹0.8631, authentication ₹0.115, utility ₹0.115, service ₹0.115 after 1,000 free a month, plus 1,000 free incoming messages a month. The Compare Plans table gates the Shopify features by plan: Order Update Notifications and Abandoned Checkout Reminders are absent on Basic and present on Plus and Business; “Shopify App” reads “Add ons” on Basic and is included on Plus and Business; Auto-sync Shopify Contacts is on Plus and Business only. Basic lists “Users or agents: Admin Only”, 30,000 broadcasts a month, 5,000 contacts, 500 auto triggers and a 3,000-view chat widget; Plus 500,000 broadcasts, 10 users, 50,000 contacts; Business 1,500,000 broadcasts, 20 users, 300,000 contacts. Re-read 18 December 2026 in the browser: Basic ₹699, Plus ₹1,499, Business ₹2,999 a month, all 0% markup, two months free on annual; Basic Admin only, Plus 10 users, Business 20 users; Meta India marketing ₹0.8631, utility, authentication and service ₹0.115, 1,000 free incoming a month. The plan table no longer lists Shopify features by plan. Re-read 22 December 2026 from India: ₹699, ₹1,499, ₹2,999 a month and Enterprise on request; same Meta rates, 0% markup. Unchanged. Re-read 23 December 2026 from India, monthly and annual views: Basic ₹699, Plus ₹1,499, Business ₹2,999 a month (₹6,990, ₹14,990, ₹29,990 a year), Enterprise custom, 0% markup. Plan table shown again: order update notifications and abandoned checkout reminders from Plus; Shopify App crossed out on Basic, “Add ons” on Plus, ticked on Business and Enterprise; auto-sync Shopify contacts from Business; no COD row. WITHDRAWN: the page now says Meta charges “on a per-message basis”, no longer per conversation. Re-read 24 December 2026, monthly view: Basic ₹699, Plus ₹1,499, Business ₹2,999, Enterprise custom, 0% markup; order updates and abandoned checkout reminders ticked from Plus; Shopify App crossed out on Basic, “Add ons” on Plus, ticked on Business. Unchanged. Re-read 25 December 2026: Basic ₹699, Plus ₹1,499, Business ₹2,999 a month, 0% markup listed. Re-read 29 December 2026: Basic ₹699 (30,000 broadcasts), Plus ₹1,499, Business ₹2,999 a month, 0% markup. Unchanged.',
    verified: '2026-12-29',
  },
  getgabsListing: {
    id: 'getgabsListing',
    url: 'https://apps.shopify.com/getgabs-whatsapp-chatbot-api',
    label: 'Getgabs’s Shopify App Store listing',
    publisher: 'Shopify',
    claim:
      'Getgabs: WhatsApp Chat Widget, by GETGABS LLP, rated 4.4 from 15 reviews. Free to install, with the note that a Getgabs subscription is required to unlock all features. Served to an Indian store: Plus ₹1,033.72 a month (₹10,243.21 a year) with 500,000 broadcasts and 3 inbox agents, Pro ₹5,544.49 a month (₹55,350.90 a year) with unlimited broadcasts and 10 agents. External charges may be billed by GETGABS LLP separately from the Shopify invoice. Re-read 24 November 2026: the listing says “This app is not currently available on the Shopify App Store”. getgabs.com/integrations/shopify still offers the integration. Re-read 26 November 2026: still “This app is not currently available on the Shopify App Store.” Re-read 29 November 2026: live again as “Getgabs:WhatsApp Chat Widget”, launched 16 April 2025, rated 4.4 from 16 reviews, free to install; Plus ₹1,022.13 a month (₹10,128.42 a year) and Pro ₹5,482.35 a month (₹54,730.62 a year), shown as INR estimates at 1 INR = 0.0108 USD and billed in the store’s currency; the description names “COD confirmations, convert COD to prepaid”. Re-read 2 December 2026: renamed “Getgabs: WhatsApp Automation”, carries the Built for Shopify badge, rated 4.4 from 16 reviews (14 five-star, 2 one-star), launched 16 April 2025; Starter free to install (subscription required to unlock features), Plus ₹1,015.18 a month or ₹10,059.53 a year (500,000 broadcasts, 3 inbox agents, 30,000 widget views), Pro ₹5,445.06 a month or ₹54,358.36 a year (unlimited broadcasts, 10 agents), INR estimates at 1 INR = 0.0108 USD; features: abandoned cart recovery, order confirmation, shipping and delivery alerts, COD confirmations, convert COD to prepaid, AI chatbot replies, broadcasts, shared inbox, chat widget; works with Shiprocket. Re-read 3 December 2026: renamed “Getgabs: WhatsApp API”, rated 4.4 from 16 reviews, free to install; Plus ₹1,018.35 a month or ₹10,090.91 a year (500,000 broadcasts, 3 inbox agents), Pro ₹5,462.05 a month or ₹54,527.95 a year (unlimited broadcasts, 10 agents), INR estimates at 1 INR = 0.0108 USD; description still names COD confirmations and COD-to-prepaid conversion. Re-read 5 December 2026: “Getgabs: WhatsApp API”, rated 4.4 from 15 reviews (13 five-star, 2 one-star), down from 16 reviews on 3 December; free to install, Built for Shopify badge. Re-read 18 December 2026: 4.4 from 16 reviews (14 five-star, 2 one-star), Built for Shopify. Plus ₹1,473.80 a month (₹14,645.87 a year): abandoned cart recovery, reduce-RTO trigger, shipping status automation. Business ₹2,671.26 a month (₹26,620.49 a year): payment status, COD to prepaid, win-back reminders, broadcasts. Rupee figures are Shopify estimates at 1 INR = 0.0109 USD. Re-read 22 December 2026: 4.4 from 16 reviews; Plus ₹1,477.38 (cart recovery, shipping status) and Business ₹2,677.75 a month (adds COD to prepaid, win-back, broadcasts), Shopify estimates at 1 INR = 0.0108 USD. Re-read 23 December 2026 from India: “Getgabs: WhatsApp API”, 4.4 from 16 reviews, free to install. Plus ₹1,478.09 a month (₹14,688.49 a year) with cart recovery, “Reduce RTO Automation Trigger”, live chat and shipping status; Business ₹2,679.03 a month (₹26,697.95 a year) adds COD to Prepaid Automation, payment status, win-back and broadcasts (Shopify estimates at 1 INR = 0.0108 USD). WITHDRAWN: the Pro plan and the inbox agent counts are no longer shown. The description names COD confirmations; no plan line does. Re-read 24 December 2026 from India: now named “Getgabs: WhatsApp API”, 4.4 from 16 reviews (14 five-star, 2 one-star), Starter free to install, Plus ₹1,484.22, Business ₹2,690.14 a month (Shopify estimates); COD to Prepaid Automation on Business. Re-read 29 December 2026: 4.4 from 16 reviews; free to install, Plus ₹1,486.63, Business ₹2,694.52 a month (Shopify estimates); abandoned cart recovery on Plus, COD to prepaid on Business.',
    verified: '2026-12-29',
  },
  updatrrListing: {
    id: 'updatrrListing',
    url: 'https://apps.shopify.com/prizma-updatrr',
    label: 'Updatrr’s Shopify App Store listing',
    publisher: 'Shopify App Store',
    claim:
      'Read 26 November 2026: Updatrr WhatsApp AI Automation by Prizma Commerce (Gurgaon), launched 10 December 2024, rated 5.0 from 45 reviews (44 five-star, 1 three-star). Growth $29.99, Pro $49.99, ProAI $99.99 a month; “All charges are billed in USD”; 7-day free trial on Growth and Pro, 15-day on ProAI. Names COD confirmation on WhatsApp or by AI voice call, cart recovery with WhatsApp and AI voice follow-ups, order updates, review and repeat-purchase reminders; works with GoKwik, Shiprocket, Razorpay, Shopflo, Breeze and Flexype checkouts. Re-read 28 November 2026: 5.0 from 45 reviews, “From $29.99/month”, all charges billed in USD; names “Confirm COD orders on WhatsApp or by AI voice call to cut RTO before dispatch”. Re-read 5 December 2026: “Updatrr WhatsApp AI Automation” rated 5.0 from 47 reviews. Re-read 13 December 2026 from India: “Updatrr WhatsApp AI Automation”, rated 4.9 from 49 reviews, “From ₹2,770.90 INR/month. Free trial available.” Growth ₹2,770.90, Pro ₹4,618.78, ProAI ₹9,238.49 a month, INR estimates at 1 INR = 0.0108 USD, each marked “Country wise pricing (Check dashboard for details)”; 7-day trial on Growth and Pro, 15-day on ProAI; ProAI lists team size 10 members. The same reading lists “AI Voice Calling” among ProAI’s features and names “Confirm COD orders on WhatsApp or by AI voice call to cut RTO before dispatch”. Re-read 18 December 2026: 4.9 from 51 reviews (49 five-star), Built for Shopify. Growth ₹2,762.45 (abandoned cart reminders, COD confirmation reminders, order updates), Pro ₹4,604.70 (adds review and repeat purchase reminders), ProAI ₹9,210.32 a month (Shopify estimates); 30-day free trial. Re-read 20 December 2026 from India: rated 4.9 from 51 reviews, “From ₹2,770.36 INR/month. Free trial available.”, 30-day free trial on every plan; updatrr.com/pricing the same day: Growth $29.99, Pro $49.99, Pro AI $99.99, “Every plan includes a 30-day free trial with full features. No credit card required.” Re-read 22 December 2026: 4.9 from 51 reviews; ₹2,769.16, ₹4,615.88, ₹9,232.69 (Shopify estimates); 30-day trial on every plan. Re-read 23 December 2026 from India: 4.9 from 50 reviews (48 five-star, 1 three-star, 1 one-star); Growth ₹2,770.49, Pro ₹4,618.10, ProAI ₹9,237.12 a month (Shopify estimates); 30-day trial. Re-read 24 December 2026 from India: 4.9 from 51 reviews (49 five-star, 1 three-star, 1 one-star); Growth ₹2,781.98, Pro ₹4,637.25, ProAI ₹9,275.42 a month (Shopify estimates); 30-day trial. Re-read 25 December 2026: 4.9 from 52 reviews (50 five-star), Growth ₹2,784.82, Pro ₹4,641.98, Pro AI ₹9,284.90 as Shopify’s rupee estimates, 30-day trial.',
    verified: '2026-12-25',
  },
  kanalPricing: {
    id: 'kanalPricing',
    url: 'https://getkanal.com/pricing',
    label: 'Kanal’s published pricing page',
    publisher: 'Kanal',
    claim:
      'Read 26 November 2026, one view, “No commitment”: Pro 89€ a month (1 user, widget chat and inbox, abandoned cart recovery, WhatsApp campaigns), Scale 149€ (5 users, segments, unlimited and advanced automations, Kanal MCP, AI agent, Klaviyo, Gorgias, Recharge, Crisp, Loyoly and Splio integrations), Business 350€ (done for you: flow setup by Kanal’s experts, continuous optimisation, campaigns on demand, unlimited users, dedicated account manager), Agency 1,900€. Channels WhatsApp, RCS, iMessage and SMS. Every plan includes the performance dashboard (revenue, orders and ROAS attributed to WhatsApp). EU hosting, GDPR, Official Meta Business Partner; founded 2023. No per-message rate or markup statement on the page. Re-read 3 December 2026: Pro 89€, Scale 149€, Business 350€ and a top tier 1,900€ a month, each “No commitment”; Pro 1 user, Scale 5 users with segments, unlimited automations, Klaviyo integration and an AI agent. Re-read 22 December 2026: Pro 89€, Scale 149€, Business 350€, Agency 1,900€, no commitment. Unchanged. iMessage now included from Scale with SMS and RCS. WITHDRAWN: no extra-market fee appears on the page. No COD to prepaid flow named. Re-read 23 December 2026: Pro 89€, Scale 149€, Business 350€, Agency 1,900€ a month, no commitment; AI agent from Scale; no extra-market fee, message rate or COD to prepaid flow named. Re-read 29 December 2026: Pro 89€, Scale 149€, Business 350€, Agency 1,900€ a month, no commitment; Klaviyo, segments and AI agent from Scale. Unchanged.',
    verified: '2026-12-29',
  },
  kanalListing: {
    id: 'kanalListing',
    url: 'https://apps.shopify.com/kanal-marketing-ai',
    label: 'Kanal’s Shopify App Store listing',
    publisher: 'Shopify App Store',
    claim:
      'Read 26 November 2026: Kanal: WhatsApp Marketing & AI by KANAL SAS, rated 5.0 from 153 reviews (all five-star). Demo free; Pro $89 a month (cart recovery, campaigns, chat widget and shared inbox, order confirmation on WhatsApp, revenue dashboard, 1 user); Scale $149 (everything in Pro with unlimited users, WhatsApp, SMS, iMessage and RCS campaigns, AI agent, upsell automations, segments, A/B tests, carousels, “Multi-market: +$50/month per market”, Kanal MCP, Klaviyo, Gorgias, Recharge, Crisp); “All charges are billed in USD”. Feature list includes COD verification. Languages French, English, Spanish, Italian, German, Portuguese. Re-read 22 December 2026: 5.0 from 158 reviews; Demo free, Pro ₹8,217.91, Scale ₹13,758.08 a month (Shopify estimates at 1 INR = 0.0108 USD). WITHDRAWN: the “+$50/month per market” line is no longer shown. COD verification still listed; no COD to prepaid. Re-read 23 December 2026: 5.0 from 158 reviews; Demo free, Pro ₹8,221.86, Scale ₹13,764.69 a month (Shopify estimates); COD verification listed.',
    verified: '2026-12-23',
  },
  metaWhatsAppShopifyApp: {
    id: 'metaWhatsAppShopifyApp',
    url: 'https://apps.shopify.com/whatsapp',
    label: 'Meta’s WhatsApp app on the Shopify App Store',
    publisher: 'Shopify',
    claim:
      'Read 24 November 2026: “WhatsApp” by Meta, “The official app from Meta”, launched 11 July 2025, rated 4.4 from 986 reviews. Free to install, “External charges may be billed by Meta separately from your Shopify invoice”. Sends order updates and abandoned cart marketing messages to shoppers who opt in, with pre-built or custom templates. Categories: order tracking, notifications, abandoned cart. App support by Meta. Re-read 27 November 2026: rated 4.4 from 998 reviews, free to install, launched 11 July 2025, “All charges are billed in USD”; the listing names order updates and abandoned cart marketing messages and does not mention cash on delivery. Re-read 5 December 2026: Meta’s official “WhatsApp” app rated 4.4 from 1,021 reviews (773 five-star, 77 four, 44 three, 24 two, 103 one), free to install. Re-read 18 December 2026: 4.4 from 1,042 reviews (791 five-star, 106 one-star), Built for Shopify, free to install, Meta bills messages separately. Re-read 24 December 2026: 4.4 from 1,045 reviews (796 five-star, 78 four, 42 three, 24 two, 105 one-star), free to install, external charges may be billed by Meta; order updates and abandoned cart messages; no cash on delivery feature named. Re-read 1 January 2027: 4.4 from 1,057 reviews.',
    verified: '2027-01-01',
  },
  gupshupPricing: {
    id: 'gupshupPricing',
    url: 'https://www.gupshup.ai/pricing',
    label: 'Gupshup’s published pricing page and India rate card',
    publisher: 'Gupshup',
    claim:
      'Read 27 November 2026 (www.gupshup.io/pricing redirects here). One self-serve plan, “Pay as you go”: ₹0 a month platform fee, pay only for what you send from a prepaid wallet, plus 18% GST. Channels: WhatsApp, RCS, SMS, Truecaller, Voice. The plan lists campaigns, templates, segments, a no-code bot builder, automated campaign journeys, a live agent dashboard, a CDP, AI Agents, Voice AI Agents and Avatar Agent; 1,000 AI messages free every month, then ₹1.00 each; integrations include Shopify, Zoho, HubSpot and Salesforce. The “Detailed rate card” lists India WhatsApp all-in rates including Meta’s charges: marketing ₹1.15, utility ₹0.145, authentication ₹0.145, service ₹0.145. Against Meta’s ₹0.8631 marketing and ₹0.1150 utility that is about 33% and 26% more. One view, no billing toggle. Re-read 3 December 2026: self-serve “Pay as you go” at ₹0 a month platform fee, prepaid wallet, plus 18% GST; 1,000 AI messages free a month, then ₹1.00 each. Re-read 29 December 2026: ₹0 a month platform fee, prepaid wallet, plus 18% GST; 1,000 AI messages free a month, then ₹1.00 each. Unchanged.',
    verified: '2026-12-29',
  },
  gupshupShopifyListing: {
    id: 'gupshupShopifyListing',
    url: 'https://apps.shopify.com/gupshup-workflow-automation',
    label: 'Gupshup on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 27 November 2026: “Gupshup: WhatsApp Marketing” by Gupshup INC, free to install, “ZERO platform fee, minimal WhatsApp or RCS per message conversation charges”, all charges billed in USD; rated 5.0 from 1 review; launched 22 March 2023. Lists abandoned cart recovery, order updates, targeted campaigns, an AI shopping assistant and post-purchase support; its automated responses include COD verification. The listing does not name a COD to prepaid flow.',
    verified: '2026-11-27',
  },
  metaPerUserMarketingLimits: {
    id: 'metaPerUserMarketingLimits',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/marketing-templates/per-user-limits/',
    label: 'Meta’s per-user marketing template message limits',
    publisher: 'Meta',
    claim:
      'Read 4 December 2026, page “Updated: Jun 17, 2026”. WhatsApp may limit the number of marketing template messages a user receives from any business when they are less likely to engage, based on a dynamic view of the individual’s recent marketing message read rate and how many messages they already have in their inbox from friends, family and businesses; the limit adapts automatically over time. Meta publishes no number for it. Counting: “Each marketing template message delivered counts towards the per-user marketing limit. If a WhatsApp user responds to a marketing message, it starts a 24-hour customer service window. Marketing messages sent within this window do not count towards the limit.” The page words the trigger as a response to a marketing message and does not say whether a reply to a utility template has the same effect. Retries: wait at least 24 hours before resending to a user who has reached their limit; repeated attempts within 24 hours can make further delivery to those users unavailable for up to 24 hours. A message blocked by the limit fires the messages webhook with status failed and error code 131049. Limits are not currently active for business numbers or users in the EEA, UK, Japan or South Korea, and WhatsApp does not deliver marketing templates to US phone numbers. Re-read 21 December 2026: page still updated 17 June 2026, wording unchanged.',
    verified: '2026-12-21',
  },
  topedgeCodToPrepaidVideo: {
    id: 'topedgeCodToPrepaidVideo',
    url: 'https://www.youtube.com/watch?v=bqZop0NUxU4',
    label: 'TopEdge AI: COD to Prepaid on Shopify, Convert COD Orders on WhatsApp',
    publisher: 'TopEdge AI',
    claim:
      'Our own walkthrough on the TopEdge AI YouTube channel. Read 4 December 2026: 2 minutes 40 seconds (160 seconds), published 2 December 2026. Shows a confirmed cash-on-delivery order receiving a separate WhatsApp offer to pay by UPI or card before dispatch, and what happens when the buyer keeps COD. The payment shown in the closing frame is a test-mode transaction (₹2,419, UPI, labelled Test mode), not a customer order.',
    verified: '2026-12-04',
  },
  flowhippoCodConversion: {
    id: 'flowhippoCodConversion',
    url: 'https://www.flowhippo.com/post/convert-cod-orders-to-prepaid-without-auto-cancel',
    label: 'FlowHippo playbook: Convert COD orders to prepaid (without auto cancel)',
    publisher: 'FlowHippo (Zoko)',
    claim:
      'Read 4 December 2026. Page dated 21 December 2022, bylined Bill Hughes; the site footer gives contact@zoko.io and Bourbon Science Inc, so this is Zoko’s playbook library. “Depending on your business and the discount offered, 5% to 10% of COD orders will be converted to prepaid.” The share is of COD orders, not of orders offered the link, and no sample or date is given for it. The page also claims COD return rates are “300% to 500% higher than prepaid orders”, again with no source. Flow described: a confirmed COD order triggers a WhatsApp message offering a discount to pre-pay, and Shopify order tags carry the status to the fulfilment team.',
    verified: '2026-12-04',
  },
  razorpayMagicCodToPrepaid: {
    id: 'razorpayMagicCodToPrepaid',
    url: 'https://razorpay.com/docs/payments/magic-checkout/order-settings/prepay-cod',
    label: 'Razorpay Magic Checkout docs: Convert COD Orders to Prepaid',
    publisher: 'Razorpay',
    claim:
      'Read 21 December 2026 (page last modified 7 December 2026, rewritten since our 4 December reading). Available to Shopify stores on Magic Checkout Pro. Set up under Magic Checkout, Setup & Settings, Cash On Delivery, Advanced COD in four steps: criteria, logic, prepaid coupon, review. Flat or percentage discount; a percentage discount excludes shipping and the COD fee. Link validity from 15 minutes to 72 hours, to be set shorter than your shipping time. One WhatsApp message from Razorpay’s own number, no reminder, text not editable, one link per order. The COD order is on hold while the link is live and is released on expiry. After payment either a new prepaid order replaces the cancelled COD order or the same order is marked paid. WITHDRAWN, no longer on the page: the “up to 30%” conversion claim, the “5-6 marketing messages” cap and “enabled on request by support”. Do not quote them.',
    verified: '2026-12-21',
  },
  shopifyFlow: {
    id: 'shopifyFlow',
    url: 'https://help.shopify.com/en/manual/shopify-flow',
    label: 'Shopify’s Flow documentation',
    publisher: 'Shopify',
    claim:
      'Read 21 December 2026. Shopify Flow is a free Shopify app on Basic, Grow, Advanced and Plus. Reference pages read the same day: actions list (no WhatsApp action), Hold fulfillment order (works with Order created and Fulfillment order ready to fulfill), Release fulfillment order holds (“releases all fulfillment holds on the fulfillment order”), Wait, Add order tags, Send order invoice (email; the customer must be on payment terms), Send internal email (staff only), Send HTTP request (Grow, Advanced, Plus).',
    verified: '2026-12-21',
  },
  shopifyDeferredPayments: {
    id: 'shopifyDeferredPayments',
    url: 'https://help.shopify.com/en/manual/fulfillment/managing-orders/payments/deferred-payments',
    label: 'Shopify Help Center on deferred payments',
    publisher: 'Shopify',
    claim:
      'Read 21 December 2026. On an order with Payment pending, Collect payment then Send invoice emails the customer a link to a checkout where they pay.',
    verified: '2026-12-21',
  },
  shiprocketPaymentMode: {
    id: 'shiprocketPaymentMode',
    url: 'https://support.shiprocket.in/support/solutions/articles/43000617520-how-to-change-the-payment-mode-of-my-order-',
    label: 'Shiprocket support: how to change the payment mode of my order',
    publisher: 'Shiprocket',
    claim:
      'Read 21 December 2026. Orders, New tab, more icon, Edit Order, change COD to Prepaid, Update. Works only if the COD to Prepaid setting is active; Shiprocket’s COD page puts it under Settings, Shipment Features. Neither page says whether it works after an AWB is assigned.',
    verified: '2026-12-21',
  },
  shopifyManualPayments: {
    id: 'shopifyManualPayments',
    url: 'https://help.shopify.com/en/manual/payments/manual-payments',
    label: 'Shopify Help Center on manual payment methods',
    publisher: 'Shopify',
    claim:
      'Read 27 November 2026: cash on delivery is a manual payment method, activated or deactivated in Settings > Payments; orders paid by a manual method are marked unpaid (Pending) until the merchant marks them as paid; no third-party transaction fees are charged on manual payments. The page describes no fee or surcharge setting for a manual payment method. Re-read 21 December 2026: unchanged, still no fee field.',
    verified: '2026-12-21',
  },
  shopifyFraudAnalysis: {
    id: 'shopifyFraudAnalysis',
    url: 'https://help.shopify.com/en/manual/fulfillment/managing-orders/protecting-orders/fraud-analysis',
    label: 'Shopify’s fraud analysis help page',
    publisher: 'Shopify',
    claim:
      'Read 10 December 2026 ("Reviewing orders with fraud analysis"). Fraud indicators need the Basic plan or higher; fraud recommendations need the Grow plan or higher, or Shopify Payments. "Fraud analysis works with online credit card orders that Shopify can verify." The recommendation rates an order low, medium or high risk "of a chargeback due to fraud". Indicators listed: AVS and CVV checks, customer location against the payment method, unusual device or network activity, more than one card tried. Orders without a recommendation include test, free, gift-card, POS, B2B, subscription-renewal and some draft orders. "Shopify doesn’t cover charge reversals from banks." The page does not mention cash on delivery or manual payment methods.',
    verified: '2026-12-10',
  },
  shopifyPaymentCustomizations: {
    id: 'shopifyPaymentCustomizations',
    url: 'https://help.shopify.com/en/manual/checkout-settings/checkout-customization',
    label: 'Shopify’s help page on customizing payment methods at checkout',
    publisher: 'Shopify',
    claim:
      'Read 10 December 2026. Payment method customization needs at least the Basic plan and a payment customization app from the Shopify App Store; such apps can "sort, reorder, hide, rename payment methods". Outside Shopify Plus, stores on Basic or higher can still use these apps (in the United States and Canada only for non-card methods).',
    verified: '2026-12-10',
  },
  shopifyBotProtection: {
    id: 'shopifyBotProtection',
    url: 'https://help.shopify.com/en/manual/checkout-settings/bot-protection',
    label: 'Shopify’s bot protection help page',
    publisher: 'Shopify',
    claim:
      'Read 10 December 2026. "The bot protection feature is available only for merchants on a Shopify Plus plan." It is meant only to limit auto-checkout bots during scarce-product sales "and isn’t meant to combat forms of fraud that are related to bot activity"; an event lasts at most 60 minutes and covers the Online Store channel only.',
    verified: '2026-12-10',
  },
  delightchatPricing: {
    id: 'delightchatPricing',
    url: 'https://www.delightchat.io/pricing',
    label: 'DelightChat’s published pricing page',
    publisher: 'DelightChat',
    claim:
      'Three published tiers at $29, $99 and $299 a month. Overages are metered on support volume rather than messages: $10 per extra 100 tickets and $10 per extra 1,000 contacts. Every additional WhatsApp API number costs a further $25 a month. Priced in US dollars with no rupee plan published. Re-read 24 November 2026: Startup $29 (500 tickets, 2,500 contacts, 5 team members, 1 Shopify store), Scale $99 (2,000 tickets, 10,000 contacts, 20 members), $299 (6,000 tickets); overages $10, $8 and $5 per extra 100 tickets. A ticket is billable only when a human replies. Every plan lists abandoned cart and checkout recovery, COD verification and COD to prepaid, order confirmation and Shopify order data in the inbox. WhatsApp charges are added on top; the page does not state a rate. 14-day free trial. The $25 per extra number line was not found on 24 November. Re-read 25 December 2026: Startup $29, Scale $99, Growth $299 a month; $10 per extra 100 tickets on Startup.',
    verified: '2026-12-25',
  },

  /*
   * Upsell and Shopify-SEO sources, added 3 November 2026 for the two listicle
   * posts. App Store prices below were read from an Indian IP, so the listing
   * served rupees: Shopify states a merchant is billed in their own store's
   * currency at the exchange rate on the day of each charge, so these are the
   * rupee figures an Indian store sees, not a converted USD list price.
   */
  shopifySeoKeywords: {
    id: 'shopifySeoKeywords',
    url: 'https://help.shopify.com/en/manual/promoting-marketing/seo/adding-keywords',
    label: 'Shopify’s own guide to editing titles and meta descriptions',
    publisher: 'Shopify',
    claim:
      'States "You can enter up to 70 characters in the title" and recommends 60 or fewer to avoid truncation, and that "It’s recommended that 160 characters is used in the description". Says the title tag cannot be edited in HTML because it "is only included in one file of your Shopify theme: theme.liquid", and that where the field is left blank the theme generates the title from the shop name and the content title. Also states plainly "There’s no FTP access to your web pages" and "Your website isn’t made of static HTML pages that you can edit piece by piece". Notes search engines may rewrite titles and descriptions and that changes can take a couple of weeks to appear.',
    verified: '2026-11-03',
  },
  shopifyRobotsTxt: {
    id: 'shopifyRobotsTxt',
    url: 'https://help.shopify.com/en/manual/promoting-marketing/seo/hide-a-page-from-search-engines',
    label: 'Shopify’s guide to hiding a page from search engines',
    publisher: 'Shopify',
    claim:
      'States "All Shopify stores have a preconfigured and optimized robots.txt.liquid template" and that "you don’t need to make any changes to your robots.txt.liquid file unless you have a specific reason to do so". For pages the file does not cover it directs merchants to customise the head section of theme.liquid instead.',
    verified: '2026-11-03',
  },
  googleCanonical: {
    id: 'googleCanonical',
    url: 'https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls',
    label: 'Google Search Central on canonicalisation',
    publisher: 'Google',
    claim:
      'Describes rel="canonical" as "A strong signal that the specified URL should become canonical" and a sitemap entry as "A weak signal that helps the URLs that are included in a sitemap become canonical". States that "Google will decide which pages (if any) are duplicates, based on similarity of content" and that where no canonical is specified "Google will identify which version of the URL is objectively the best version". Nowhere states that a declared canonical is obeyed.',
    verified: '2026-11-03',
  },
  candyRackListing: {
    id: 'candyRackListing',
    url: 'https://apps.shopify.com/candyrack',
    label: 'Candy Rack’s Shopify App Store listing',
    publisher: 'Shopify',
    claim:
      'Candy Rack by Digismoothie, rated 4.9 from 266 reviews, launched 17 October 2018. Free plan available plus an 8-day free trial. Listing states offers in 8 placements across product page, cart, checkout and post-purchase, AI product suggestions with a choice of engine including Google Gemini, new volume bundles and quantity breaks, a built-in cart drawer with a rewards bar, and that it is built in the EU, collects no sensitive data and is GDPR-compliant. Four plans shown: Trial & Dev free, then Lite ₹2,846.65, Starter ₹3,795.85 and Growth ₹5,694.24 per month, banded by online store orders a month (0 to 50, 51 to 200, 201 to 500) rather than by feature, with every band listing unlimited upsell orders and revenue, built-in slide cart, tailored design, 24/7 chat and email support and a 60-day money-back guarantee. Shopify Magic’s merchant summary, shown only on apps with 100+ reviews and at least 4.0, reports merchants saying it reliably drives extra revenue and higher AOV and often pays for itself quickly.',
    verified: '2026-11-03',
  },
  reconvertListing: {
    id: 'reconvertListing',
    url: 'https://apps.shopify.com/reconvert-upsell-cross-sell',
    label: 'ReConvert’s Shopify App Store listing',
    publisher: 'Shopify',
    claim:
      'ReConvert Post Purchase Upsell, developer shown as "Upsell.com ex ReConvert", rated 4.8 from 3,127 reviews, launched 26 September 2018. Free plan available plus a 14-day free trial. Paid bands shown were ₹948.25 for 51 to 100 orders, ₹1,897.45 for 101 to 200 and ₹3,795.85 for 201 to 500 a month.',
    verified: '2026-11-03',
  },
  aftersellListing: {
    id: 'aftersellListing',
    url: 'https://apps.shopify.com/aftersell',
    label: 'AfterSell’s Shopify App Store listing',
    publisher: 'Shopify',
    claim:
      'Aftersell Post Purchase Upsell, developer Rokt, rated 4.9 from 1,115 reviews, launched 31 December 2019. Free plan available plus a 30-day free trial. Three paid tiers shown, split by what they reach rather than by order volume: Post-Purchase ₹3,321.25, Pre-Purchase ₹5,694.24 and Complete ₹7,592.64 per month.',
    verified: '2026-11-03',
  },
  zipifyOcuListing: {
    id: 'zipifyOcuListing',
    url: 'https://apps.shopify.com/zipify-oneclickupsell',
    label: 'Zipify OneClickUpsell’s Shopify App Store listing',
    publisher: 'Shopify',
    claim:
      'One Click Upsell ‑ Zipify OCU, developer Zipify Apps, rated 4.5 from 572 reviews, launched 9 October 2020. Free plan available plus a 30-day free trial. The lowest rating of the major upsell apps checked on this date.',
    verified: '2026-11-03',
  },
  selleasyListing: {
    id: 'selleasyListing',
    url: 'https://apps.shopify.com/upsell-cross-sell-kit-1',
    label: 'Selleasy’s Shopify App Store listing',
    publisher: 'Shopify',
    claim:
      'Upsell & Cross Sell — Selleasy, developer Logbase, rated 4.9 from 2,766 reviews, launched 15 July 2021. Free plan available plus a 30-day free trial. Three paid tiers shown at ₹854.28, ₹2,752.68 and ₹5,600.27 per month, the cheapest entry tier of the apps checked on this date.',
    verified: '2026-11-03',
  },
  frequentlyBoughtListing: {
    id: 'frequentlyBoughtListing',
    url: 'https://apps.shopify.com/frequently-bought-together',
    label: 'Frequently Bought Together’s Shopify App Store listing',
    publisher: 'Shopify',
    claim:
      'Frequently Bought Together CBB, developer Code Black Belt, rated 4.9 from 1,213 reviews, launched 15 March 2017, the oldest of the upsell apps checked bar In Cart Upsell. Free plan available plus a 14-day free trial. Three paid tiers shown at ₹948.25, ₹2,372.05 and ₹3,795.85 per month.',
    verified: '2026-11-03',
  },
  inCartUpsellListing: {
    id: 'inCartUpsellListing',
    url: 'https://apps.shopify.com/in-cart-upsell',
    label: 'In Cart Upsell’s Shopify App Store listing',
    publisher: 'Shopify',
    claim:
      'ICU • In Cart Upsell Cross Sell, developer In Cart Upsell, rated 4.8 from 583 reviews, launched 8 December 2015, the oldest upsell app checked. Free plan available plus a 30-day free trial. Paid tiers shown at ₹948.25, ₹1,897.45 and ₹4,745.05 per month, banded by the merchant’s Shopify plan rather than by order volume.',
    verified: '2026-11-03',
  },
  releasitListing: {
    id: 'releasitListing',
    url: 'https://apps.shopify.com/releasit-cod-order-form',
    label: 'Releasit COD Form & Upsells on the Shopify App Store',
    publisher: 'Shopify',
    claim:
      'Releasit COD Form & Upsells, developer Releasit, rated 4.9 from 2,419 reviews, launched 31 August 2021, carries the Built for Shopify badge and is free to install. Subtitle reads "Cash on Delivery Form for Dropshipping: Upsells, OTP, SMS". Paid tiers shown at ₹1,090.63, ₹2,846.65 and ₹6,643.44 per month. Shopify’s own Upsell and bundles category page lists it first among recommended apps in that category. Re-read 16 December 2026 from India: rated 4.9 from 2,385 reviews. Forever Free for 60 orders a month; Premium ₹1,059.19 a month for 420 orders; Enterprise ₹2,764.59 ($29.99 in the page HTML) for 10,000 orders; Unlimited ₹6,451.94. INR figures are Shopify’s estimates; billed in USD. The form is a 1-click COD form that skips Shopify Checkout, with upsells and OTP by SMS or WhatsApp; partial deposits run through a separate Releasit COD Fee & Partial Pay app.',
    verified: '2026-12-16',
  },
  kachingBundlesListing: {
    id: 'kachingBundlesListing',
    url: 'https://apps.shopify.com/bundle-deals',
    label: 'Kaching Bundles App & Upsells on the Shopify App Store',
    publisher: 'Shopify',
    claim:
      'Kaching Bundles App & Upsells, developer Kaching Bundles & Upsells, rated 5.0 from 6,592 reviews, launched 11 August 2022, free to install with a 7-day free trial. Paid tiers shown at ₹1,422.85, ₹2,846.65 and ₹5,694.24 per month. At 6,592 reviews it is the most-reviewed app in Shopify’s own Upsell and bundles category, more than twice ReConvert’s 3,127.',
    verified: '2026-11-03',
  },
  shopifyBundlesListing: {
    id: 'shopifyBundlesListing',
    url: 'https://apps.shopify.com/shopify-bundles',
    label: 'Shopify Bundles on the Shopify App Store',
    publisher: 'Shopify',
    claim:
      'Shopify Bundles, developer Shopify, rated 2.9 from 571 reviews, launched 11 July 2023, free. Shopify’s own first-party bundling app and the lowest-rated app encountered in its own Upsell and bundles category, where third-party apps in the same category sit at 4.5 to 5.0.',
    verified: '2026-11-03',
  },
  shopifyUpsellCategory: {
    id: 'shopifyUpsellCategory',
    url: 'https://apps.shopify.com/categories/marketing-and-conversion-upsell-and-bundles',
    label: 'Shopify’s own Upsell and bundles app category',
    publisher: 'Shopify',
    claim:
      'Shopify’s recommended list for this category opens with two cash-on-delivery upsell apps, Releasit COD Form & Upsells 4.9 (2,419) and EasySell COD Form & Upsells 4.9 (987), ahead of the general upsell apps. The page also carries a "Built into Shopify" panel on native product recommendations, a "Made by Shopify" panel for Shopify Subscriptions, and a named merchant example, Flakon, using Shopify Bundles to pair wine with an aerator at checkout. Other rated apps shown include Kaching Bundles 5.0 (6,592), BOGOS 5.0 (4,589), Vitals 4.9 (2,975), AOV.ai 5.0 (1,688), Kaching CartDrawer 5.0 (1,590), Hextom Upsell Sales Boost 4.8 (1,505), Essent Cart Drawer 5.0 (1,169), Simple Bundles 4.9 (821) and GoKwik Cart Drawer & Upsell 4.6 (82).',
    verified: '2026-11-03',
  },
  rebuyDelisted: {
    id: 'rebuyDelisted',
    url: 'https://apps.shopify.com/rebuy',
    label: 'Rebuy Personalization Engine’s Shopify App Store page',
    publisher: 'Shopify',
    claim:
      'The listing page for Rebuy Personalization Engine states "This app is not currently available on the Shopify App Store. If you have support questions, contact Rebuy directly." No rating, review count, pricing or install button is shown. Rebuy was still being ranked, in one case first, by third-party "best Shopify upsell apps" roundups on this date.',
    verified: '2026-11-03',
  },
  /*
   * Vendor home pages. The roundup links each app to the maker's own site
   * rather than to its App Store listing, because a merchant comparing apps
   * wants the product's own pricing and documentation. The App Store listings
   * stay cited in the footnote, since that is where the ratings, review counts
   * and prices in the copy were actually read.
   */
  candyRackSite: {
    id: 'candyRackSite',
    url: 'https://www.digismoothie.com/apps/candy-rack',
    label: 'Candy Rack’s own product page',
    publisher: 'Digismoothie',
    claim:
      'Titled "Candy Rack: The All-in-One Upsell & Cross-sell App for Shopify". Digismoothie’s own page for the app, carrying its feature and pricing detail. Digismoothie is a Prague-based Shopify agency and app maker whose other products include Gift Box, Nada, Payster, PartnerJam and Setpilot.',
    verified: '2026-11-03',
  },
  logbaseSite: {
    id: 'logbaseSite',
    url: 'https://www.logbase.io/',
    label: 'Logbase, the maker of Selleasy',
    publisher: 'Logbase',
    claim:
      'Titled "Shopify Apps to Grow & Scale Your Business - Logbase". The India-based maker of Upsell & Cross Sell by Selleasy.',
    verified: '2026-11-03',
  },
  upsellDotCom: {
    id: 'upsellDotCom',
    url: 'https://upsell.com/',
    label: 'Upsell.com, formerly ReConvert',
    publisher: 'Upsell.com',
    claim:
      'Titled "Upsell & Cross-Sell App for Shopify and Wix | Upsell.com". The vendor behind ReConvert, whose Shopify App Store developer name now reads "Upsell.com ex ReConvert", so the brand is mid-rename.',
    verified: '2026-11-03',
  },
  kachingSite: {
    id: 'kachingSite',
    url: 'https://www.kachingappz.com',
    label: 'Kaching, the maker of Kaching Bundles and CartDrawer',
    publisher: 'Kaching',
    claim:
      'Titled "Kaching: Shopify Apps for Bundles, Upsells and Subscriptions". The vendor behind Kaching Bundles & Upsells, Kaching CartDrawer Cart Upsell and Kaching Post Purchase Upsell.',
    verified: '2026-11-03',
  },
  aftersellSite: {
    id: 'aftersellSite',
    url: 'https://www.aftersell.com/',
    label: 'AfterSell’s own site',
    publisher: 'Rokt',
    claim:
      'Titled "Shopify Post Purchase Upsell App | Aftersell". AfterSell is owned by Rokt, which is the developer name shown on its Shopify App Store listing.',
    verified: '2026-11-03',
  },
  codeBlackBeltSite: {
    id: 'codeBlackBeltSite',
    url: 'https://web.codeblackbelt.com/products/frequently-bought-together',
    label: 'Code Black Belt’s page for Frequently Bought Together',
    publisher: 'Code Black Belt',
    claim:
      'The maker’s own product page for Frequently Bought Together, the Amazon-style product page recommendation app it has run since March 2017.',
    verified: '2026-11-03',
  },
  releasitSite: {
    id: 'releasitSite',
    url: 'https://www.releas.it',
    label: 'Releasit’s own site',
    publisher: 'Releasit',
    claim:
      'The maker of Releasit COD Form & Upsells, a cash on delivery order form for Shopify with upsells, OTP verification and SMS built in.',
    verified: '2026-11-03',
  },
  inCartUpsellSite: {
    id: 'inCartUpsellSite',
    url: 'https://www.incartupsell.com/',
    label: 'In Cart Upsell’s own site',
    publisher: 'In Cart Upsell',
    claim:
      'Titled "In Cart Upsell - Elevate Your Ecommerce Revenue". The maker of ICU In Cart Upsell & Cross Sell, live on the Shopify App Store since December 2015.',
    verified: '2026-11-03',
  },
  shopifyHome: {
    id: 'shopifyHome',
    url: 'https://www.shopify.com/',
    label: 'Shopify',
    publisher: 'Shopify',
    claim:
      'The platform itself, cited as the vendor of its own first-party bundling and product recommendation features.',
    verified: '2026-11-03',
  },
  digismoothieWhatsappList: {
    id: 'digismoothieWhatsappList',
    url: 'https://www.digismoothie.com/best-shopify-apps/whatsapp-marketing',
    label: 'Digismoothie’s roundup of Shopify WhatsApp marketing apps',
    publisher: 'Digismoothie',
    claim:
      'A "Top 10 best Shopify WhatsApp Marketing apps" roundup naming Kanal, Dondy, Zoko and Klaviyo among others, which links out to each app’s Shopify App Store listing with no rel="nofollow" or rel="sponsored" on those links. Digismoothie is the Prague-based maker of Candy Rack and publishes its own competing upsell roundup at /blog/best-shopify-upsell-apps.',
    verified: '2026-11-03',
  },
  rahulShopifyWhatsapp: {
    id: 'rahulShopifyWhatsapp',
    url: 'https://rahuldsarker.co/shopify-whatsapp-order-notifications',
    label: 'Rahul D Sarker’s Shopify WhatsApp order notifications guide',
    publisher: 'Rahul D Sarker',
    claim:
      'A guide headed "Shopify WhatsApp order notifications: confirm COD orders, tag them, and only count the real ones", covering which notifications belong on WhatsApp, three ways to send them from Shopify, step-by-step COD confirmation, a cost-against-RTO-saved calculation, abandoned cart messages in India, a test plan, and whether the Meta Purchase event should fire on order or on WhatsApp confirmation. Carries its own Sources section citing Shopify Flow trigger and action docs and Meta’s pricing, opt-in and CAPI documentation. Outbound links carry no rel="nofollow".',
    verified: '2026-11-03',
  },
  shopifyPostPurchase: {
    id: 'shopifyPostPurchase',
    url: 'https://shopify.dev/docs/apps/build/checkout/product-offers',
    label: 'Shopify’s post-purchase product offers documentation',
    publisher: 'Shopify',
    claim:
      'States "For render to be true, all the required conditions must be met. For example, the customer’s credit card must be vaulted before the post-purchase offer is displayed." No offer appears where "The initial purchase was made with a gift card or any payment method other than a credit card", nor where "The customer chooses to check out with an installment service or a wallet service" (examples given: Klarna, Affirm, AfterPay, Apple Pay, Amazon Pay, Google Pay). Also: "Orders need to be $0.50 or more to qualify for post-purchase offers", "Orders need to be placed through the Online Store sales channel", "A customer can accept a maximum of three post-purchase offers for each checkout", "Only one app can be selected for post-purchase product offers", and offers are not surfaced on orders with duties and multiple currencies, on orders for local delivery, or where the checkout creates an order without a shipping address. On analytics: services using the Pixel API "report only the purchase event and value for the initial purchase", and ScriptTag-based services "have incomplete conversion data, because they’re only triggered on the Order status page".',
    verified: '2026-11-03',
  },
  shopifyCodPostPurchaseThread: {
    id: 'shopifyCodPostPurchaseThread',
    url: 'https://community.shopify.dev/t/post-purchase-extension-with-cash-on-delivery-cod/14296',
    label: 'a Shopify developer forum thread on post-purchase extensions and cash on delivery',
    publisher: 'Shopify',
    claim:
      'A thread on Shopify’s own developer community raising that post-purchase extensions do not render for cash on delivery orders, citing the documented requirement for a vaulted credit card and the exclusion of payment methods other than a credit card. Used as corroboration for an inference drawn from the primary documentation, not as the primary source.',
    verified: '2026-11-03',
  },
  shopifyCheckoutLiquid: {
    id: 'shopifyCheckoutLiquid',
    url: 'https://shopify.dev/docs/storefronts/themes/architecture/layouts/checkout-liquid',
    label: 'Shopify’s checkout.liquid reference',
    publisher: 'Shopify',
    claim:
      'States "checkout.liquid is now unsupported for the Information, Shipping, and Payment checkout steps" and "checkout.liquid and additional scripts were sunset for the Thank you and Order status pages on August 28, 2025". On script tags: "Script tags were sunset on those pages on August 28, 2025 for Plus stores" and "are sunset for non-Plus stores on August 26, 2026". WITHDRAWN 25 December 2026: this address now redirects to shopify.dev/docs/apps/build/checkout, which does not mention checkout.liquid.',
    verified: '2026-11-03',
  },
  shopifyThankYouUpgrade: {
    id: 'shopifyThankYouUpgrade',
    url: 'https://help.shopify.com/en/manual/checkout-settings/checkout-extensibility/checkout-upgrade/thank-you-order-status-upgrade',
    label: 'Shopify’s Thank you and Order status upgrade guide',
    publisher: 'Shopify',
    claim:
      'Written in the past tense as of this reading: "August 26, 2026 was the deadline for stores on a non-Plus Shopify subscription plan to upgrade" their Thank you and Order status pages. Also states "As of August 28, 2025, the additional scripts section in the Checkout settings is view-only" and that stores on the Pause and Build plan are upgraded automatically. Mentions neither upsell apps nor post-purchase offers. On 1 December 2026 the URL 307s to the parent checkout-upgrade guide, which no longer carries these sentences; the post now cites the 3 November reading and links the parent guide. WITHDRAWN 25 December 2026: the parent guide now redirects to the general “Customizing checkout and accounts pages”, which carries none of these sentences.',
    verified: '2026-11-03',
  },
  shopifyCheckoutExtensions: {
    id: 'shopifyCheckoutExtensions',
    url: 'https://shopify.dev/docs/api/checkout-extensions',
    label: 'Shopify’s checkout extensions overview',
    publisher: 'Shopify',
    claim:
      'Settles plan availability in two statements: extensions on the information, shipping and payment steps "are available only to stores on a Shopify Plus plan", while extensions "that appear after a purchase has been completed will be available to all plans except Shopify Starter". So post-purchase and Thank you page upsells are not Plus-only; in-checkout upsells are.',
    verified: '2026-11-03',
  },
  digismoothieUpsellBenchmarks: {
    id: 'digismoothieUpsellBenchmarks',
    url: 'https://www.digismoothie.com/blog/upsell-benchmarks',
    label: 'Digismoothie’s 2026 Shopify upsell benchmarks',
    publisher: 'Digismoothie',
    claim:
      'By Tomas Janu, published 10 September 2026 and updated 3 October 2026. Dataset: offers shown between 1 January and 31 August 2026 across the 3,199 of 5,000+ stores running Candy Rack that showed at least one offer, covering 39,007 offers, 218.6 million offer views (56.5 million on the product page pop-up) and 1.91 million upsell units sold; offer-level tables include only the 8,854 offers with at least 1,000 views, and all figures are medians across stores. Median upsell incremental revenue 2.4% (total sales divided by sales without upsells), top 10% close to 9%, best 20% and more, "which is often the number you see in the marketing materials". Median take rate 2.4% (upsell sold against upsell viewed), top 10% close to 10%. Offers with no discount convert about the same as offers at 1 to 20% off. AI recommendations convert at 3.2% against 1.9% for hand-picked. Offers showing 1 product convert at 1.5% against 3.1% for 3 or more; recommended 3 to 4 products.',
    verified: '2026-11-03',
  },
  littledataAov: {
    id: 'littledataAov',
    url: 'https://www.littledata.io/average-website-performance',
    label: 'Littledata’s Shopify average order value benchmark',
    publisher: 'Littledata',
    claim:
      'Median average order value $110, "From 436 Shopify stores that use Littledata to send their data to Google Analytics 4", covering the 90 days from 27 July to 24 October 2026, figures generated 28 October 2026. Regenerated on a rolling 90-day window, so the figure moves: re-read 7 November 2026 at its new URL, the 4 November refresh shows a $111 median from 438 stores for 3 August to 31 October 2026.',
    verified: '2026-11-07',
  },
  shopifySeoOverview: {
    id: 'shopifySeoOverview',
    url: 'https://help.shopify.com/en/manual/promoting-marketing/seo/seo-overview',
    label: 'Shopify’s SEO overview',
    publisher: 'Shopify',
    claim:
      'States "Shopify handles many technical SEO optimizations automatically, such as generating sitemaps and structured data", "Themes automatically generate title tags that include your store name", "Auto-generated canonical tags are added to pages to prevent duplicate content from appearing in search results" and "Your website’s sitemap.xml and robots.txt files are automatically generated". Confirms "You can edit the title tags, meta descriptions, and URLs for the various pages on your site". Best practices given: title "Less than 60 characters, include primary keyword", meta description "Less than 160 characters, include keywords naturally", "Create descriptive, hyphen-separated URLs" and "Set up 301 redirects when moving or discontinuing products".',
    verified: '2026-11-03',
  },
  shopifySeoHub: {
    id: 'shopifySeoHub',
    url: 'https://help.shopify.com/en/manual/promoting-marketing/seo',
    label: 'Shopify’s SEO manual',
    publisher: 'Shopify',
    claim:
      'The hub page for Shopify’s merchant-facing SEO documentation, linking the SEO overview, editing robots.txt.liquid, adding keywords, optimising site structure, finding the sitemap, crawling the store and hiding a page from search engines.',
    verified: '2026-11-03',
  },
  shopifyAiOptimisation: {
    id: 'shopifyAiOptimisation',
    url: 'https://help.shopify.com/en/manual/promoting-marketing/seo/optimizing-store-for-ai',
    label: 'Shopify’s guidance on optimising a store for AI',
    publisher: 'Shopify',
    claim:
      'First-party Shopify guidance on making a store legible to AI answer engines. Live on this date and referenced by none of the competing Shopify SEO guides reviewed.',
    verified: '2026-11-03',
  },
  shopifyThemeMetadata: {
    id: 'shopifyThemeMetadata',
    url: 'https://shopify.dev/docs/storefronts/themes/seo/metadata',
    label: 'Shopify’s theme metadata reference',
    publisher: 'Shopify',
    claim:
      'States a theme "can include a <title> element for search engines to read the page title from" via the Liquid page_title object, a meta element for page_description, and that "You can specify a canonical URL for a given page using the global Liquid" canonical_url object. Publishes the Liquid snippet for all three. Does not discuss duplicate content or variant URLs, so canonical behaviour on parameterised URLs is undocumented.',
    verified: '2026-11-03',
  },
  shopifyRobotsLiquid: {
    id: 'shopifyRobotsLiquid',
    url: 'https://shopify.dev/docs/storefronts/themes/seo/robots-txt',
    label: 'Shopify’s robots.txt.liquid reference',
    publisher: 'Shopify',
    claim:
      'States "Shopify generates a default robots.txt file that works for most stores" and "Adding the robots.txt.liquid template replaces Shopify’s generated robots.txt output". The template "supports only the following Liquid objects": robots, group, rule, user_agent, sitemap and request. Warns that "rendered template output doesn’t always match Shopify’s generated file exactly", advises saving a copy of the current /robots.txt output first, and says host-specific rules should only be used with Shopify Markets. Verified separately by reading the generated robots.txt of allbirds.com, rothys.com and gymshark.com on 3 November 2026: all three carry Disallow rules for /collections/*sort_by*, /collections/*+* and /collections/*filter*&*filter*, and none blocks a single filter parameter, so a URL of the form /collections/x?filter.p.tag=y is crawlable by default.',
    verified: '2026-11-03',
  },
  shopifyHreflang: {
    id: 'shopifyHreflang',
    url: 'https://shopify.dev/docs/storefronts/themes/seo/hreflang',
    label: 'Shopify’s hreflang documentation',
    publisher: 'Shopify',
    claim:
      'Shopify adds hreflang tags automatically "If your store uses Shopify Markets", "through the content_for_header object, which your theme renders in the <head>". Tags "Stay in sync with each page’s canonical URL" and each localized URL must "reference itself as its own canonical URL". Warns that "Adding your own tags on top of the automatic ones can produce duplicate or conflicting annotations", and documents that Markets cannot coordinate hreflang across separate Shopify stores on different domains. Does not give subfolder against separate-domain guidance.',
    verified: '2026-11-03',
  },
  shopifyThemePerformance: {
    id: 'shopifyThemePerformance',
    url: 'https://shopify.dev/docs/storefronts/themes/best-practices/performance',
    label: 'Shopify’s theme performance best practices',
    publisher: 'Shopify',
    claim:
      'States "LCP, CLS, and INP are the Core Web Vitals (CWV), which Google uses as a ranking signal" and "Core Web Vitals scores are measured on mobile by default, so mobile performance is theme performance". Carries the only hard numeric threshold Shopify publishes: "To be accepted into the Shopify Theme Store, a theme must have a minimum average Lighthouse performance score of 60", averaged across home, product and collection pages. Advises identifying and deferring app scripts that block HTML parsing, warns that "Badly written first-party code is just as damaging as a poorly implemented third-party script", that overusing preload "competes with the browser’s own prioritization and can make pages slower", and recommends keeping pagination under 25,000 objects and tap targets at least 48 by 48 px. Publishes no pass or fail threshold for individual Core Web Vitals.',
    verified: '2026-11-03',
  },
  googleFacetedNav: {
    id: 'googleFacetedNav',
    url: 'https://developers.google.com/crawling/docs/faceted-navigation',
    label: 'Google Search Central on faceted navigation',
    publisher: 'Google',
    claim:
      'States "If you don’t need the faceted navigation URLs potentially indexed, prevent crawling of these URLs" and "Oftentimes there’s no good reason to allow crawling of filtered items". On canonical tags for facets: they "may, over time, decrease the crawl volume of non-canonical versions of those URLs" but "these methods are generally less effective in the long term than the previously mentioned methods". Advises returning "an HTTP 404 status code when a filter combination doesn’t return results" rather than redirecting to a common error page, warns that comma, semicolon and bracket characters "are hard for crawlers to detect as parameter separators", and notes URL-fragment filtering "will have no impact on crawling (positive or negative)". The companion December 2024 Crawling December post calls faceted navigation "by far the most common source of overcrawl issues site owners report" and says most such cases "could have been avoided by following best practices".',
    verified: '2026-11-03',
  },
  googleUrlStructure: {
    id: 'googleUrlStructure',
    url: 'https://developers.google.com/search/docs/crawling-indexing/url-structure',
    label: 'Google Search Central on URL structure',
    publisher: 'Google',
    claim:
      'Advises "Whenever possible, shorten URLs by trimming unnecessary parameters (meaning, parameters that don’t change the content)", warns that "Overly complex URLs, especially those containing multiple parameters, can cause problems for crawlers", and names "Shopping sorting parameters" among the irrelevant parameters that cause a large number of URLs. Shopify’s ?sort_by= is an instance of Google’s own example.',
    verified: '2026-11-03',
  },
  ethercycleSite: {
    id: 'ethercycleSite',
    url: 'https://ethercycle.com/',
    label: 'Ethercycle',
    publisher: 'Ethercycle',
    claim:
      'Page title reads "Ethercycle | Shopify Experts & Hosts of the Unofficial Shopify Podcast". A comment in the live HTML states Ethercycle "is an ecommerce consultancy, Shopify-exclusive since 2014", and a source banner names Kurt Elster as sysop with Paul Reda as co-sysop. Claims circulating in third-party interview bios about a 2011 partner date and specific client names do not appear on the site itself and are treated as unverified.',
    verified: '2026-11-03',
  },
  unofficialShopifyPodcast: {
    id: 'unofficialShopifyPodcast',
    url: 'https://unofficialshopifypodcast.com/',
    label: 'the Unofficial Shopify Podcast',
    publisher: 'Ethercycle',
    claim:
      'The podcast hosted by Kurt Elster with Paul Reda, independently listed on Apple Podcasts under id 918602360. Download figures circulating in directory listings vary by source and date, so no figure is cited.',
    verified: '2026-11-03',
  },
  applePodcastsUnofficialShopify: {
    id: 'applePodcastsUnofficialShopify',
    url: 'https://podcasts.apple.com/us/podcast/the-unofficial-shopify-podcast/id918602360',
    label: 'the Unofficial Shopify Podcast on Apple Podcasts',
    publisher: 'Apple',
    claim:
      'Independent third-party listing confirming the existence and hosts of the Unofficial Shopify Podcast. Ratings and review counts on directory pages drift, so none is cited.',
    verified: '2026-11-03',
  },
  kaiDavisSite: {
    id: 'kaiDavisSite',
    url: 'https://www.kaidavis.com/',
    label: 'Kai Davis',
    publisher: 'Kai Davis',
    claim:
      'An independent consultant positioned on Shopify SEO specifically rather than ecommerce SEO generally, also operating doubleyourecommerce.com. Experience figures on third-party directory profiles are self-reported and not independently checkable, so none is cited.',
    verified: '2026-11-03',
  },
  kaiDavisCollections: {
    id: 'kaiDavisCollections',
    url: 'https://mallorywhitfield.com/blog/shopify-seo-collections',
    label: 'Kai Davis on Shopify collection pages',
    publisher: 'Badass Creatives',
    claim:
      'Guest content carrying Kai Davis’s named thesis on collection pages, quoted as "almost every single store I work with isn’t creating enough collection pages". Hosted on a third-party site rather than his own.',
    verified: '2026-11-03',
  },
  kaiDavisCourse: {
    id: 'kaiDavisCourse',
    url: 'https://kaidavis.gumroad.com/l/shopify-seo-simplified',
    label: 'Shopify SEO Simplified',
    publisher: 'Kai Davis',
    claim:
      'Kai Davis’s paid Shopify SEO course, publicly listed at $40 on Gumroad.',
    verified: '2026-11-03',
  },
  kaspianFuadHiring: {
    id: 'kaspianFuadHiring',
    url: 'https://kaspianfuad.com/blog/hire-shopify-seo-consultant/',
    label: 'Kaspian Fuad’s guide to hiring a Shopify SEO consultant',
    publisher: 'Kaspian Fuad',
    claim:
      'Published 9 October 2026 and updated 30 October 2026. Covers collection-scoped product URLs, ?sort_by= and ?filter.p.product_type= parameters, robots.txt.liquid, JSON-LD in Liquid and dead URLs left by removed apps, and cites an external dataset alongside Google Search Central and Shopify’s own documentation, which no other page in this SERP does. The site carries a Shopify Select Partner badge linking to Shopify’s own partner directory. Experience figures, store counts and platform review scores on the page are self-reported and not cited here.',
    verified: '2026-11-03',
  },
  kaspianFuadSite: {
    id: 'kaspianFuadSite',
    url: 'https://kaspianfuad.com/',
    label: 'Kaspian Fuad',
    publisher: 'Kaspian Fuad',
    claim:
      'An independent Shopify CRO consultant and Liquid developer, carrying a Shopify Select Partner badge that links through to Shopify’s partner directory.',
    verified: '2026-11-03',
  },
  learningSeo: {
    id: 'learningSeo',
    url: 'https://learningseo.io/',
    label: 'LearningSEO.io',
    publisher: 'Aleyda Solis',
    claim:
      'A free structured SEO learning roadmap published by Aleyda Solis, accessible without an email gate.',
    verified: '2026-11-03',
  },
  aleydaSolisSite: {
    id: 'aleydaSolisSite',
    url: 'https://www.aleydasolis.com/en/',
    label: 'Aleyda Solis',
    publisher: 'Aleyda Solis',
    claim:
      'Self-describes as "an experienced SEO and AI Search Optimization consultant specialized in International, Ecommerce, Marketplaces and SaaS SEO" and founder of Orainti. Publishes the Crawling Mondays series, including an episode on criteria for indexing faceted pages on ecommerce sites, and the SEOFOMO newsletter. Not a Shopify specialist, and the site blocks automated crawlers while remaining reachable in a browser.',
    verified: '2026-11-03',
  },
  honestEcommerce: {
    id: 'honestEcommerce',
    url: 'https://honestecommerce.com/blogs/episodes',
    label: 'the Honest Ecommerce podcast',
    publisher: 'Electric Eye',
    claim:
      'A merchant-facing interview podcast hosted by Electric Eye co-founder Chase Clymer. Audible’s independent listing credits the show to Electric Eye with a copyright line of 2019. Current release cadence is unverified.',
    verified: '2026-11-03',
  },
  electricEye: {
    id: 'electricEye',
    url: 'https://electriceye.io/',
    label: 'Electric Eye',
    publisher: 'Electric Eye',
    claim:
      'A Shopify agency co-founded by Chase Clymer, which produces the Honest Ecommerce podcast. A full-service agency rather than an SEO specialist.',
    verified: '2026-11-03',
  },
  techSeoBoost: {
    id: 'techSeoBoost',
    url: 'https://techseoboost.com/',
    label: 'TechSEO Boost',
    publisher: 'TechSEO Boost',
    claim:
      'The technical SEO conference founded by Paul Shapiro, described as the industry’s first conference dedicated to technical SEO. Shapiro’s former role as Head of Technical SEO at Shopify is the safe claim; no source dated 2026 confirming his current employer was found, so his current role is treated as unverified. On 1 December 2026 techseoboost.com no longer resolves (DNS NXDOMAIN), so the post no longer links it.',
    verified: '2026-11-03',
  },
  screamingFrog: {
    id: 'screamingFrog',
    url: 'https://www.screamingfrog.co.uk/seo-spider/',
    label: 'Screaming Frog’s SEO Spider',
    publisher: 'Screaming Frog',
    claim:
      'A desktop crawler with a free tier, used to enumerate a store’s own parameterised and collection-nested URLs and read the canonical each one emits. The current free-tier URL limit was not verified, so no figure is cited.',
    verified: '2026-11-03',
  },
  shopifyCommunity: {
    id: 'shopifyCommunity',
    url: 'https://community.shopify.com/c/shopify-discussion/95',
    label: 'the Shopify Community discussions forum',
    publisher: 'Shopify',
    claim:
      'Shopify’s own merchant discussion forum. On 3 November 2026 a thread here ranked second organically in the United States for "shopify seo experts", above every agency listicle in that result set.',
    verified: '2026-11-03',
  },
  redditShopifySeo: {
    id: 'redditShopifySeo',
    url: 'https://www.reddit.com/r/ShopifySEO/',
    label: 'r/ShopifySEO',
    publisher: 'Reddit',
    claim:
      'A merchant discussion community for Shopify SEO. On 3 November 2026 it ranked fourth organically in the United States for "shopify seo experts", and Reddit threads also ranked on page one for "shopify seo agency", "shopify seo expert for hire" and "shopify seo consultant", in the last case a thread questioning whether to trust SEO specialists who send cold messages. Subscriber counts could not be read and are not cited.',
    verified: '2026-11-03',
  },
  wordcampRahul: {
    id: 'wordcampRahul',
    url: 'https://asia.wordcamp.org/2023/speaker/rahul-d-sarker/',
    label: 'Rahul D Sarker’s WordCamp Asia 2023 speaker page',
    publisher: 'WordCamp Asia',
    claim:
      'A third-party speaker biography crediting Rahul D Sarker with "over 8 years of experience in SEO, Brand communication, Conversion optimization, Sales & Acquisition Funnel". Independent of his own site and the only non-self-reported corroboration of his background found.',
    verified: '2026-11-03',
  },
  wordpressPlugins: {
    id: 'wordpressPlugins',
    url: 'https://wordpress.org/plugins/',
    label: 'the WordPress.org plugin directory',
    publisher: 'WordPress',
    claim:
      'The directory where Rahul D Sarker’s published plugin, Simple Customer CRM, is listed. Cited as a checkable artifact of his WordPress community work alongside his WordCamp organising and Bengali translation editing roles.',
    verified: '2026-11-03',
  },
  rahulAboutPage: {
    id: 'rahulAboutPage',
    url: 'https://rahuldsarker.co/about',
    label: 'Rahul D Sarker’s about page',
    publisher: 'Rahul D Sarker',
    claim:
      'Describes himself as "A growth operator, not a marketer" building "revenue operating systems for growth-stage companies", and says "I speak in CAC, LTV, pipeline, and margin. Not likes, reach, or impressions." Based in Kolkata, working globally, contactable at hey@rahuldsarker.co. Targets companies between $1M and $15M ARR spending $4K to $25K a month on marketing. Work is organised in three layers: fractional CMO leadership, performance marketing across Meta, Google, LinkedIn and YouTube including Conversions API implementation, and RevOps covering HubSpot, Zoho and Salesforce, a GTM to GA4 to CRM attribution chain, Looker dashboards and WhatsApp automation. Engagements open with a two-week diagnostic to find the single revenue constraint.',
    verified: '2026-11-03',
  },
  clickpostHome: {
    id: 'clickpostHome',
    url: 'https://www.clickpost.ai/',
    label: 'ClickPost',
    publisher: 'ClickPost',
    claim:
      'Read 17 November 2026: “700+ carriers across 30+ countries”, “700+ carriers pre-integrated with a single API”, AI carrier allocation (“200B+ data points evaluate the best carrier per order”), Parth AI voice agents for NDR calling, a G2 badge reading 4.8, and “Trusted by 600+ brands”. Products listed: multi-carrier shipping, branded tracking, returns and exchanges, failed delivery (NDR) management, delivery date estimates, notifications. Re-read 17 December 2026 (curl): still 700+ carriers across 30+ countries; integrations named include Delhivery, Blue Dart, Shadowfax, Xpressbees and India Post, and a Shopify storefront integration; branded tracking, NDR management and AI voice agents still listed. Re-read 31 December 2026: 700+ carriers across 30+ countries; Delhivery, Blue Dart, Xpressbees, Shadowfax and India Post named; branded tracking, returns and exchanges, failed delivery management.',
    verified: '2026-12-31',
  },
  clickpostPricing: {
    id: 'clickpostPricing',
    url: 'https://www.clickpost.ai/pricing',
    label: 'ClickPost pricing',
    publisher: 'ClickPost',
    claim:
      'Read 17 November 2026: every module ends in Contact Sales or Get Custom Quote. FAQ: “ClickPost typically provides custom pricing based on business needs, shipment volume, and the selected feature modules rather than fixed public tiers.” AI Voice Agents: “AI autonomously confirms orders before dispatch, resolves delivery exceptions.” Re-read 17 December 2026: still Contact Sales and Get Custom Quote, same custom-pricing FAQ. Re-read 31 December 2026: Still Contact Sales and Get Custom Quote, same custom-pricing FAQ.',
    verified: '2026-12-31',
  },
  clickpostSnitch: {
    id: 'clickpostSnitch',
    url: 'https://www.clickpost.ai/customers/snitch',
    label: 'ClickPost’s Snitch case study',
    publisher: 'ClickPost',
    claim:
      'Read 17 November 2026. Headline: “How Snitch runs a ₹1,000+ Cr Operation with a team of six”. Before ClickPost Snitch was “converting only 40%-45% of failed deliveries”; with it, “Multi channel NDR journeys recover 75% of failed deliveries successfully”. Also: 75% NDR to delivery conversion, 60% of shipments delivered in under 2 days, 5% RTO rate, 8 to 10 couriers on one platform.',
    verified: '2026-11-17',
  },
  clickpostG2: {
    id: 'clickpostG2',
    url: 'https://www.g2.com/products/clickpost/reviews',
    label: 'ClickPost on G2',
    publisher: 'G2',
    claim:
      'ClickPost (seller: ClickPost) rated 4.8/5 from 148 reviews. Read by the owner in a browser on 17 November 2026, because G2 returns 403 to automated readers.',
    verified: '2026-11-17',
  },
  shiprocketPricing: {
    id: 'shiprocketPricing',
    url: 'https://www.shiprocket.in/pricing/',
    label: 'Shiprocket pricing',
    publisher: 'Shiprocket',
    claim:
      'Read 17 November 2026, monthly view: Lite free (average shipment cost ₹45, up to 5 orders a month); Business ₹199 a month (₹41, 5 to 50 orders, plan fee refunded at 100 shipments in a month); Advanced ₹499 a month (₹39, 50 to 200 orders, refund at 500); Pro ₹799 a month (₹36, “3000-10,000 orders monthly”, refund at 1,000). FAQ: charges differ on monthly, quarterly, half-yearly and annual billing. Lists NDR automation, branded tracking (Post ship), early COD, multi user, postpaid and a courier recommendation engine. The essentials list says 25+ courier partners; the FAQ says 42+.',
    verified: '2026-11-17',
  },
  shiprocketShopify: {
    id: 'shiprocketShopify',
    url: 'https://apps.shopify.com/shiprocket',
    label: 'Shiprocket on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim: 'Read 17 November 2026: rated 3.9 from 648 reviews, free plan available, 25+ courier partners, 24,000+ pincodes and 220+ countries.',
    verified: '2026-11-17',
  },
  shipwayHome: {
    id: 'shipwayHome',
    url: 'https://www.shipway.com/',
    label: 'Shipway',
    publisher: 'Shipway',
    claim:
      'Read 17 November 2026: 20+ courier partners, 19K+ serviceable PIN codes, 50+ integrations, 60K+ Shopify app installs, ShipSense AI courier selection, NDR management, returns management, free signup, no public rate card. Customer quote: Shipway helped Debaans “achieve over 90% delivery success and reduce RTO to around 4%”. Unicommerce’s home page lists Shipway as its shipping product. Shopify app “Shipway: E-commerce Courier” (apps.shopify.com/ezyslips-order-processing-made-easy) rated 4.2 from 183 reviews, free to install, shipping charges as per usage.',
    verified: '2026-11-17',
  },
  ithinkHome: {
    id: 'ithinkHome',
    url: 'https://www.ithinklogistics.com/',
    label: 'iThink Logistics',
    publisher: 'iThink Logistics',
    claim:
      'Read 17 November 2026: courier aggregator, 29,000+ serviceable pin codes, WhatsApp and SMS updates, weekly and next-day COD remittance, “AI-driven NDR shipping platform will also take care of every non-delivery and resolve issues within 24 hours”, wallet with “no upfront courier cost”, “Trusted by 37,000+”. No public rate card (the /pricing URL returned 404). Shopify app rated 4.2 from 81 reviews and names buyer intent and WhatsApp order confirmation.',
    verified: '2026-11-17',
  },
  nimbuspostPricing: {
    id: 'nimbuspostPricing',
    url: 'https://nimbuspost.com/pricing/',
    label: 'NimbusPost pricing',
    publisher: 'NimbusPost',
    claim:
      'Read 17 November 2026, B2C tab: Essential from ₹25.50/500g, up to 300 orders a month; Elevate from ₹24/500g, 300 to 1,000; Elite from ₹19/500g, 1,000+. NDR Automation and Early COD Payouts listed as add-ons. Home page: “Managing 25+ eCommerce Couriers”, AI courier allocation, RTO suite. Shopify app rated 2.4 from 51 reviews.',
    verified: '2026-11-17',
  },
  shipmozoPricing: {
    id: 'shipmozoPricing',
    url: 'https://www.shipmozo.com/pricing',
    label: 'Shipmozo pricing',
    publisher: 'Shipmozo',
    claim:
      'Read 17 November 2026: Lite, free, rates from Rs. 26/500gms within city; Professional, rates from Rs. 20/500gms within city, with free NDR call center setup; Enterprise, custom. Home page: 27+ verified courier partners, 29,000+ pincodes. Shopify app rated 3.3 from 26 reviews; listing names free WhatsApp/SMS out-for-delivery alerts, free NDR calling and RTO revoke support.',
    verified: '2026-11-17',
  },
  eshopboxPricing: {
    id: 'eshopboxPricing',
    url: 'https://www.eshopbox.com/eshopbox-pricing',
    label: 'Eshopbox pricing',
    publisher: 'Eshopbox',
    claim:
      'Read 17 November 2026: Eshopbox Ship, “Shipping starts at ₹21 / Order*”, with AI carrier selection, RTO reduction suite, NDR automation, weight protection, WhatsApp engagement suite, early COD remittance and a “95%+ on-time delivery guarantee”. Eshopbox Fulfill: warehousing on quote. Shopify app “Eshopbox Shipping” rated 4.6 from 9 reviews.',
    verified: '2026-11-17',
  },
  unicommercePlans: {
    id: 'unicommercePlans',
    url: 'https://unicommerce.com/plan/',
    label: 'Unicommerce plans',
    publisher: 'Unicommerce',
    claim:
      'Read 17 November 2026: Standard (micro-businesses: 1 facility, 1 lakh SKUs, basic returns, payment reconciliation, 3 user roles) and Professional (2 facilities, 3 lakh SKUs, enhanced returns) and higher plans, every plan behind Request Demo, no public price. Home page lists Uniware (order and warehouse management) and Shipway (shipping) as products.',
    verified: '2026-11-17',
  },
  easyecomPricing: {
    id: 'easyecomPricing',
    url: 'https://www.easyecom.io/pricing',
    label: 'EasyEcom pricing',
    publisher: 'EasyEcom',
    claim:
      'Read 17 November 2026: “Orders, SKUs, warehouses, and the modules you switch on. That’s what sets your price.” Starter (one warehouse, up to 3 users, up to ~100k SKUs, unlimited channels, unlimited rate-carded shipping carriers, real-time inventory sync, returns, Tally, QuickBooks and Xero sync), Growth and Enterprise, all behind Book a demo or Talk to sales. Monthly billing, cancel anytime, 455+ integrations. Home page: 1,800+ brands and 3PLs.',
    verified: '2026-11-17',
  },
  returnPrimePricing: {
    id: 'returnPrimePricing',
    url: 'https://www.returnprime.com/pricing',
    label: 'Return Prime pricing',
    publisher: 'Return Prime',
    claim:
      'Read 17 November 2026: Free plan, 5 returns per month; paid plans (Grow, Thrive AI, Scale) priced on a returns-per-month slider, showing $100/month at 200 returns, $0.49 to $0.79 per extra request. Shopify app rated 4.8 from 780 reviews; branded returns portal, exchanges, store credit, fraud detection, 100+ WMS and logistics tools.',
    verified: '2026-11-17',
  },
  shopifyWhatsAppAutomationsChangelog: {
    id: 'shopifyWhatsAppAutomationsChangelog',
    url: 'https://changelog.shopify.com/posts/create-whatsapp-marketing-automations-in-shopify-messaging',
    label: 'Shopify Changelog: WhatsApp marketing automations in Shopify Messaging',
    publisher: 'Shopify',
    claim:
      'Read 20 November 2026. Dated 28 October 2026, titled "Create WhatsApp marketing automations in Shopify Messaging": merchants can send automated WhatsApp messages, with pre-built templates for abandoned browse, abandoned cart and abandoned checkout, and can add WhatsApp messages to custom automations. Set up from Messaging > Automations. States no eligibility rules or prices. Re-read 7 December 2026, unchanged. Re-read 22 December 2026, unchanged. Re-read 28 December 2026: the facts we quote are unchanged.',
    verified: '2026-12-28',
  },
  shopifyMessagingAutomationTemplates: {
    id: 'shopifyMessagingAutomationTemplates',
    url: 'https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create',
    label: 'Shopify Help Center: creating marketing automations',
    publisher: 'Shopify',
    claim:
      'Read 20 November 2026. Convert abandoned product browse, Recover abandoned cart and Recover abandoned checkout support email, SMS and WhatsApp. Welcome, post-purchase and customer appreciation templates are email only. Meta must approve WhatsApp templates before they send. Automations go to marketing subscribers only, and for WhatsApp this cannot be changed to all customers. Abandoned checkout SMS and WhatsApp messages are charged. Re-read 7 December 2026, unchanged: abandoned browse, cart and checkout on email, SMS and WhatsApp; welcome, post-purchase and appreciation email only; WhatsApp automations reach marketing subscribers only. Re-read 22 December 2026, unchanged. Re-read 28 December 2026: the facts we quote are unchanged.',
    verified: '2026-12-28',
  },
  shopifyMessagingSetup: {
    id: 'shopifyMessagingSetup',
    url: 'https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/setup',
    label: 'Shopify Help Center: setting up WhatsApp in Shopify Messaging',
    publisher: 'Shopify',
    claim:
      'Read 7 December 2026, with the requirements, campaigns, email pricing and SMS pricing pages beside it. An existing WhatsApp Business Account must first be disconnected from its other provider; one with a payment method on file cannot be connected. Disconnecting in the first 4 or last 3 days of a month stops WhatsApp marketing until the first day of the next month. WhatsApp campaigns: no video headers or carousel cards; 25 free test messages a week; needs an active paid Shopify plan. Email: 10,000 free a month, then $1 per 1,000; abandoned checkout emails free. SMS price list: 12 countries, India not among them. App Store listing the same day: free to install, rated 4.8 from 5,004 reviews.',
    verified: '2026-12-07',
  },
  shopifyMessagingWhatsAppPricing: {
    id: 'shopifyMessagingWhatsAppPricing',
    url: 'https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/whatsapp/pricing',
    label: 'Shopify Help Center: WhatsApp pricing in Shopify Messaging',
    publisher: 'Shopify',
    claim:
      'Read 20 November 2026. India: $0.024 USD per marketing message and $0.0014 USD per service message. Marketing covers campaign messages, confirmations to new subscribers and automated keyword replies; service covers replies inside the 24-hour customer service window. 1,000 service messages a month free per WhatsApp Business Account, shared across connected platforms; up to 25 test messages a week free. Charged per message, billed monthly on the Shopify bill as "WhatsApp"; from 1 October 2026 service messages past the free threshold are charged too. No utility category is listed. Re-read 7 December 2026: India $0.024 marketing and $0.0014 service; unchanged. Re-read 22 December 2026: India $0.024 marketing and $0.0014 service. Unchanged. Re-read 24 December 2026: India $0.024 marketing and $0.0014 service. Unchanged. Re-read 28 December 2026: the facts we quote are unchanged. Re-read 1 January 2027: India $0.024 marketing and $0.0014 service. Unchanged.',
    verified: '2027-01-01',
  },

  shopifyPartnerDirectory: {
    id: 'shopifyPartnerDirectory',
    url: 'https://www.shopify.com/partners/directory',
    label: 'Shopify Partner Directory',
    publisher: 'Shopify',
    claim:
      'Read 22 November 2026. Each partner profile shows a tier, primary location, languages, estimated team size, estimated active projects, partner since year, top markets and industries "based on the last 4 years of Shopify data", top services, and featured clients marked "Relationships verified by Shopify". Tier definitions on the profiles: "Select tier partners consistently bring new businesses to Shopify and support their early success. These partners are typically chosen by small and medium-sized businesses." "Plus tier partners support merchant growth across more complex business needs. These partners are typically chosen by mid-market and larger businesses." "Premier tier partners deliver sustained impact for merchants with larger, more complex businesses. These partners are typically chosen by large enterprises." "Platinum tier partners support enterprise merchants at scale, delivering sustained impact across complex operations. These partners are typically chosen by global enterprise businesses." No profile read showed a published build price.',
    verified: '2026-11-22',
  },
  shopifyPricingIndia: {
    id: 'shopifyPricingIndia',
    url: 'https://www.shopify.com/in/pricing',
    label: 'Shopify pricing for India',
    publisher: 'Shopify',
    claim:
      'Read 22 November 2026, both billing views. Billed yearly: Basic ₹1,499, Grow ₹5,599, Advanced ₹22,680 a month. Billed monthly: Basic ₹1,994, Grow ₹7,447, Advanced ₹30,164 a month. Plus "from ₹1,75,000 /mo", "Billed monthly on a yearly contract". Offer: "Try 3 days free, then ₹20/month for 3 months". POS Pro add-on +₹7,000 a month.',
    verified: '2026-11-22',
  },
  click400Shopify: {
    id: 'click400Shopify',
    url: 'https://click400.com/shopify-development/',
    label: 'Click400 Shopify development',
    publisher: 'Click400 Technologies',
    claim:
      'Read 22 November 2026. Services: custom Shopify store development, Shopify Plus development, multi-store and international, platform migrations from WooCommerce, Magento and BigCommerce, custom Shopify apps, ERP, API and headless (Hydrogen). "Every Shopify build ships with a full year of complimentary support – bug fixes, performance checks and priority response, at no extra cost." Agency vs freelancer table lists "Shopify Partner status Verified" and "Post-launch support 1 year included". Home page (same day): "150+ Shopify Stores Built", "50+ Brands Scaled", services include UI/UX, CRO, performance marketing (Google Ads, Meta Ads) and SEO. About page: "300+ Projects Delivered", "7+ Years of Experience". Contact page: 19, Saraswati Nagar, near Hotel Monarch, Jodhpur 342005. Portfolio page lists Rohan, Cotton Curls, Greensense, Z1 Knee Brace, Hybite Foods, Highnotes Fashion, Myne Jewels, Revel Home and others.',
    verified: '2026-11-22',
  },
  klocPartnerProfile: {
    id: 'klocPartnerProfile',
    url: 'https://www.shopify.com/partners/directory/partner/kloc-technologies-pvt-ltd',
    label: 'KLoc Technologies on the Shopify Partner Directory',
    publisher: 'Shopify',
    claim:
      'Read 22 November 2026. Premier tier, Bangalore, India; English and Hindi; estimated team 51–200; estimated active projects 25+; partner since 2015; top markets United States, India, United Kingdom; top industries Apparel & Accessories, Home & Garden, Health & Beauty; top services storefront and theme customization, platform migration, custom app and API development, checkout and customer accounts customization, retail and POS, products and metafield management; featured clients verified by Shopify include curiospace and I was a Sari.',
    verified: '2026-11-22',
  },
  klocSite: {
    id: 'klocSite',
    url: 'https://kloctechnologies.com/',
    label: 'KLoc Technologies',
    publisher: 'KLoc Technologies',
    claim:
      'The website listed on the agency’s Shopify Partner Directory profile, read 22 November 2026. Facts in the post come from that profile, not from this site.',
    verified: '2026-11-22',
  },
  dynamicDreamzPartnerProfile: {
    id: 'dynamicDreamzPartnerProfile',
    url: 'https://www.shopify.com/partners/directory/partner/dynamic-dreamz',
    label: 'Dynamic Dreamz on the Shopify Partner Directory',
    publisher: 'Shopify',
    claim:
      'Read 22 November 2026. Platinum tier, Surat, India; English and Hindi; estimated team 11–50; estimated active projects 25+; partner since 2013; top markets United States, Australia, United Kingdom; top services storefront and theme customization, retail and POS, products and metafield management, platform migration, internationalization and markets, checkout and customer accounts customization.',
    verified: '2026-11-22',
  },
  dynamicDreamzSite: {
    id: 'dynamicDreamzSite',
    url: 'https://www.dynamicdreamz.com/',
    label: 'Dynamic Dreamz',
    publisher: 'Dynamic Dreamz',
    claim:
      'The website listed on the agency’s Shopify Partner Directory profile, read 22 November 2026. Facts in the post come from that profile, not from this site.',
    verified: '2026-11-22',
  },
  softpulsePartnerProfile: {
    id: 'softpulsePartnerProfile',
    url: 'https://www.shopify.com/partners/directory/partner/softpulse-infotech',
    label: 'Softpulse Infotech on the Shopify Partner Directory',
    publisher: 'Shopify',
    claim:
      'Read 22 November 2026. Select tier, Surat, India; English, Spanish, German; estimated team 11–50; estimated active projects 25+; partner since 2013; top markets India, United States, United Kingdom; top industries Apparel & Accessories, Health & Beauty, Home & Garden; top services storefront and theme customization, platform migration, retail and POS, checkout and customer accounts customization, new store setup, Shopify Functions.',
    verified: '2026-11-22',
  },
  softpulseSite: {
    id: 'softpulseSite',
    url: 'https://softpulseinfotech.com/',
    label: 'Softpulse Infotech',
    publisher: 'Softpulse Infotech',
    claim:
      'The website listed on the agency’s Shopify Partner Directory profile, read 22 November 2026. Facts in the post come from that profile, not from this site.',
    verified: '2026-11-22',
  },
  controlf5PartnerProfile: {
    id: 'controlf5PartnerProfile',
    url: 'https://www.shopify.com/partners/directory/partner/controlf5india',
    label: 'ControlF5 on the Shopify Partner Directory',
    publisher: 'Shopify',
    claim:
      'Read 22 November 2026. Select tier, Indore, India; English, French, Hindi; estimated team 11–50; estimated active projects 25+; partner since 2016 (5 September 2016); top markets United States, India, United Kingdom; top services storefront and theme customization, new store setup, internationalization and markets, platform migration, retail and POS, products and metafield management; featured clients verified by Shopify: B3books, The Alpine Apothecary, KatKare, Yallatoys, Isharya, Congo Clothing Company.',
    verified: '2026-11-22',
  },
  controlf5Site: {
    id: 'controlf5Site',
    url: 'https://www.controlf5.in/',
    label: 'ControlF5',
    publisher: 'ControlF5',
    claim:
      'The website listed on the agency’s Shopify Partner Directory profile, read 22 November 2026. Facts in the post come from that profile, not from this site.',
    verified: '2026-11-22',
  },
  codifyPartnerProfile: {
    id: 'codifyPartnerProfile',
    url: 'https://www.shopify.com/partners/directory/partner/codify-infotech',
    label: 'Codify Infotech on the Shopify Partner Directory',
    publisher: 'Shopify',
    claim:
      'Read 22 November 2026. Plus tier, Surat, India; English, Spanish, German; estimated team 11–50; estimated active projects 25+; partner since 2018; top markets United States, Netherlands, India; top services storefront and theme customization, platform migration, new store setup, checkout and customer accounts customization, retail and POS, internationalization and markets; featured clients verified by Shopify include ALVA, Ravel, Smotect Azaadi, Rejuva Fresh Canada, AHW Atelier and LAQARE.',
    verified: '2026-11-22',
  },
  codifySite: {
    id: 'codifySite',
    url: 'https://codifyinfotech.com/',
    label: 'Codify Infotech',
    publisher: 'Codify Infotech',
    claim:
      'The website listed on the agency’s Shopify Partner Directory profile, read 22 November 2026. Facts in the post come from that profile, not from this site.',
    verified: '2026-11-22',
  },
  stalwartPartnerProfile: {
    id: 'stalwartPartnerProfile',
    url: 'https://www.shopify.com/partners/directory/partner/stalwart-digital-co',
    label: 'Stalwart Digital on the Shopify Partner Directory',
    publisher: 'Shopify',
    claim:
      'Read 22 November 2026. Plus tier, Ahmedabad, India; Hindi and English; estimated team 11–50; estimated active projects 25+; partner since 2015; top markets United States, United Kingdom, Netherlands; top industries Apparel & Accessories, Food & Beverages, Health & Beauty; top services storefront and theme customization, custom app and API development, checkout and customer accounts customization, platform migration, Shopify Functions, new store setup; featured client verified by Shopify: Be Amazing.',
    verified: '2026-11-22',
  },
  stalwartSite: {
    id: 'stalwartSite',
    url: 'https://www.stalwartdigital.com/',
    label: 'Stalwart Digital',
    publisher: 'Stalwart Digital',
    claim:
      'The website listed on the agency’s Shopify Partner Directory profile, read 22 November 2026. Facts in the post come from that profile, not from this site.',
    verified: '2026-11-22',
  },
  ditInteractivePartnerProfile: {
    id: 'ditInteractivePartnerProfile',
    url: 'https://www.shopify.com/partners/directory/partner/ditindia',
    label: 'DIT Interactive on the Shopify Partner Directory',
    publisher: 'Shopify',
    claim:
      'Read 22 November 2026. Select tier, Ahmedabad, India; English and Hindi; estimated team 11–50; estimated active projects 6–25; partner since 2015; top markets United States, United Kingdom, Australia; top services storefront and theme customization, checkout and customer accounts customization, Shopify Functions, platform migration, internationalization and markets, custom app and API development.',
    verified: '2026-11-22',
  },
  ditInteractiveSite: {
    id: 'ditInteractiveSite',
    url: 'https://ditinteractive.com/',
    label: 'DIT Interactive',
    publisher: 'DIT Interactive',
    claim:
      'The website listed on the agency’s Shopify Partner Directory profile, read 22 November 2026. Facts in the post come from that profile, not from this site.',
    verified: '2026-11-22',
  },
  ptiWebtechPartnerProfile: {
    id: 'ptiWebtechPartnerProfile',
    url: 'https://www.shopify.com/partners/directory/partner/ptiwebtech',
    label: 'Prerna Trimurty Infotech (PTI WebTech) on the Shopify Partner Directory',
    publisher: 'Shopify',
    claim:
      'Read 22 November 2026. Select tier, Jaipur, India; English and Hindi; estimated team 1–10; estimated active projects 6–25; partner since 2013; top markets India, United Kingdom, United States; top services storefront and theme customization, platform migration, retail and POS, products and metafield management, internationalization and markets, new store setup; featured clients verified by Shopify: Vishal Prints, Pooja Kitchen Gallery, Saini World.',
    verified: '2026-11-22',
  },
  ptiWebtechSite: {
    id: 'ptiWebtechSite',
    url: 'https://www.ptiwebtech.com/',
    label: 'Prerna Trimurty Infotech (PTI WebTech)',
    publisher: 'Prerna Trimurty Infotech (PTI WebTech)',
    claim:
      'The website listed on the agency’s Shopify Partner Directory profile, read 22 November 2026. Facts in the post come from that profile, not from this site.',
    verified: '2026-11-22',
  },
  webkulPartnerProfile: {
    id: 'webkulPartnerProfile',
    url: 'https://www.shopify.com/partners/directory/partner/webkul',
    label: 'Webkul on the Shopify Partner Directory',
    publisher: 'Shopify',
    claim:
      'Read 22 November 2026. Select tier, Noida, India; English and Hindi; estimated team 11–50; estimated active projects 1–5; partner since 2014; top markets United States, Australia, Belgium; top services platform migration, storefront and theme customization, new store setup; featured clients verified by Shopify: UNICO (United Products & Instruments Inc.), Studio 100 Webshop, BidNWinStore.',
    verified: '2026-11-22',
  },
  webkulSite: {
    id: 'webkulSite',
    url: 'https://webkul.com/',
    label: 'Webkul',
    publisher: 'Webkul',
    claim:
      'The website listed on the agency’s Shopify Partner Directory profile, read 22 November 2026. Facts in the post come from that profile, not from this site.',
    verified: '2026-11-22',
  },
  metaMessagingLimits: {
    id: 'metaMessagingLimits',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits',
    label: 'Meta’s WhatsApp messaging limits documentation',
    publisher: 'Meta',
    claim:
      'Read 22 November 2026. "Messaging limits are the maximum number of unique WhatsApp user phone numbers your business can deliver messages to, outside of a customer service window, within a moving 24-hour period." Limits are set at the business portfolio level and shared by all its phone numbers. A business reaches the 2,000 limit by one of the scaling paths, including sending 2,000 delivered messages outside customer service windows to unique users within a 30-day moving period "using templates with a high quality rating"; higher tiers (10,000, 100,000, unlimited) come through automatic scaling for businesses sending high-quality messages. Re-read 30 November 2026 at developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits: newly created business portfolios have a messaging limit of 250; it can be increased to 2,000 by a scaling path (business verification, partner-led verification, or 2,000 delivered messages outside customer service windows to unique users in a 30-day moving period on high-quality templates), then to 10,000, 100,000 and unlimited via automatic scaling. Re-read 5 December 2026 (page header “Updated: May 21, 2026”): unchanged, and the automatic-scaling criteria are stated as sending high-quality messages across all business phone numbers and templates, and having used at least half the current messaging limit in the last 7 days, after which the portfolio’s limit increases by one level within 6 hours. Re-read 15 December 2026: unchanged (250, then 2,000, 10,000, 100,000, unlimited unique users in a moving 24 hours). Re-read 21 December 2026 (page header now “Updated: Dec 17, 2026”): 250, 2,000, 10,000, 100,000 and unlimited unchanged, same three scaling paths, but WITHDRAWN: the “at least half the current limit in the last 7 days” criterion and the 6-hour timing. The page now says increases depend “in part on your messaging quality and how much of your current limit you use” and that requirements can vary by business portfolio; see the Messaging limits tab in WhatsApp Manager. Completing a scaling path starts a quality analysis that Meta can approve or deny. Re-read 28 December 2026 (page updated 17 December 2026): 250, 2,000, 10,000, 100,000, unlimited; the three scaling paths and the wording on portfolio-specific requirements are unchanged. Re-read 29 December 2026: page updated 17 December 2026; limits are set at the business portfolio level and shared by all its numbers. Unchanged.',
    verified: '2026-12-29',
  },
  metaTemplatePausing: {
    id: 'metaTemplatePausing',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-pausing',
    label: 'Meta’s template pausing documentation',
    publisher: 'Meta',
    claim:
      'Read 5 December 2026 (page header “Updated: Jun 17, 2026”). A template that reaches the lowest quality rating (Active - Low quality in WhatsApp Manager, quality_score RED via the API) is paused automatically: 1st instance 3 hours, 2nd instance 6 hours, 3rd instance disabled. A paused template cannot be sent; attempts are rejected by the API, are not charged, and do not count against the messaging limit. Pausing “will initially not impact the business phone number” and other high-quality templates keep sending, but “if a business consistently sends message templates that reach a Low quality status, the phone number may eventually be impacted”. A template unpauses on its own after the pause duration and its quality rating resets from the most recent feedback, except for templates paused under Template Pacing, which must be unpaused manually through the API or WhatsApp Manager.  Re-read 19 December 2026: unchanged (header still “Updated: Jun 17, 2026”); it adds that editing a paused template and resubmitting it sets the status to In Review, and it cannot be sent until re-approved. Re-read 28 December 2026: unchanged (header still “Updated: Jun 17, 2026”).',
    verified: '2026-12-28',
  },
  metaTemplateReview: {
    id: 'metaTemplateReview',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-review',
    label: 'Meta’s template review page',
    publisher: 'Meta',
    claim:
      'Read 19 December 2026 (page header “Updated: Jun 17, 2026”). An approval decision “can take up to 24 hours”. Templates with variables must include sample values. Common rejection reasons: parameters missing or with mismatched braces, parameters containing special characters such as #, $ or %, parameters not sequential, too many parameters relative to message length, a template starting or ending with a parameter; content breaking the WhatsApp Commerce Policy or Business Policy (requesting full payment card, financial account or national ID numbers; partial identifiers are OK); abusive or threatening content such as threatening legal action or public shaming; character and emoji limits; a duplicate of an existing template with the same body and footer wording (not checked for AUTHENTICATION). The rejection notice with its reason appears in Business Support Home (Account Overview > View my accounts > business account > WABA > Rejected message templates) and by email; for a duplicate it names the existing template. Appeals must include a sample; in WhatsApp Manager: Account tools > Message templates, open the template, edit, Add Sample, Submit; “The appeal will be reviewed and a decision made within 24 hours.” A disabled approved template may be edited and resubmitted.',
    verified: '2026-12-19',
  },
  metaTemplateQuality: {
    id: 'metaTemplateQuality',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-quality',
    label: 'Meta’s template quality rating documentation',
    publisher: 'Meta',
    claim:
      'Read 22 November 2026. "Every template has a quality rating based on usage, customer feedback, and engagement." GREEN: high quality, little to no negative feedback. YELLOW: medium quality, negative feedback from multiple users or low read-rates, "may soon become paused or disabled". RED: low quality, "in danger of being paused or disabled soon". Re-read 5 December 2026 (page header “Updated: Jun 17, 2026”): unchanged, and it also lists UNKNOWN, the score a newly created template carries until WhatsApp has usage, feedback and read-rate data. Quality ratings feed template pacing and template pausing. Re-read 28 December 2026: unchanged (header still “Updated: Jun 17, 2026”).',
    verified: '2026-12-28',
  },
  click400PartnerProfile: {
    id: 'click400PartnerProfile',
    url: 'https://www.shopify.com/partners/directory/partner/click400-technologies2',
    label: 'Click400 Technologies on the Shopify Partner Directory',
    publisher: 'Shopify',
    claim:
      'Read 22 November 2026 (link supplied by the owner). Click400 Technologies: Select tier, Jodhpur, India; English, Spanish, Hindi; estimated team 1–10; estimated active projects 25+; partner since 2021; top markets India, Spain, United States; top industries Furniture, Apparel & Accessories, Health & Beauty; top services storefront and theme customization, new store setup, platform migration, retail and POS, products and metafield management, blog and content management; featured clients verified by Shopify: Lila Dry Fruits, z1kneebrace, Homes of Rajasthan, The Manukonda, Ai+ Store, Wooden Bazar.',
    verified: '2026-11-22',
  },
  bitespeedTerms: {
    id: 'bitespeedTerms',
    url: 'https://www.bitespeed.co/terms-and-conditions',
    label: 'Bitespeed’s Terms and Conditions',
    publisher: 'BiteSpeed (Actartly Technology Private Limited)',
    claim:
      'Read 8 December 2026 in a browser; no effective date shown. Fee by monthly, quarterly, half-yearly or annual instalments, payable in advance. Usage Fee separate, by number of conversations, prepaid from a Wallet or postpaid. Wallet: minimum balance “as discussed and agreed”; suspension and a 2% per month penalty if not recharged within 1 day; no refund of amounts deducted for the Fee. Invoice final unless disputed within 1 day; delayed payment 2% per month. “The lock-in for the Services shall be for a period of 1 year from the date of signing-up”, then automatic renewal until written notice 90 days in advance. The next clause says the User Account can be terminated at any time by the customer requesting it. On termination “Company shall not be liable to refund any advance amount”. Continued use after a pricing notice is acceptance. A discount confirmed by email or through the dashboard is binding. The terms supersede “all prior or contemporaneous communications and proposals (whether oral, written or electronic)”. Re-read 2 January 2027: unchanged: 1-year lock-in, automatic renewal.',
    verified: '2027-01-02',
  },
  bitespeedInternationalPricing: {
    id: 'bitespeedInternationalPricing',
    url: 'https://www.bitespeed.co/whatsapp/pricing-international',
    label: 'Bitespeed’s international pricing page',
    publisher: 'BiteSpeed',
    claim:
      'Read 8 December 2026: three cards, WhatsApp Stack, Omnichannel Starter and Omnichannel Full Stack, each with “Contact us” and no price. WhatsApp Stack: WhatsApp marketing use cases, chatbots, omnichannel support dashboard, white glove onboarding, Instagram comment automation, 1K free conversations a month. Starter adds email, SMS, WhatsApp and web push marketing, Instagram bots, 25k free emails a month. Full Stack adds a dedicated account manager and onboarding manager and 100k free emails a month. Footer © 2025. No mention of voice. Re-read 2 January 2027: unchanged, three plans with “Contact us”.',
    verified: '2027-01-02',
  },
  heltarBitespeed: {
    id: 'heltarBitespeed',
    url: 'https://www.heltar.com/blogs/bitespeed-pricing-explained-is-it-worth-it-2025-update',
    label: 'Heltar’s Bitespeed pricing article',
    publisher: 'Heltar (a competing WhatsApp vendor)',
    claim:
      'Third-party, not a Bitespeed source. Read 8 December 2026, dated 8 September 2025, updated 12 September 2025: says Bitespeed lists WhatsApp Stack $250, Omnichannel Starter $350 and Omnichannel Full Stack $500 a month, AI Chatbot and AI Marketing add-ons $100 a month each.',
    verified: '2026-12-08',
  },
  trustradiusBitespeed: {
    id: 'trustradiusBitespeed',
    url: 'https://www.trustradius.com/products/bitespeed/pricing',
    label: 'TrustRadius on Bitespeed pricing',
    publisher: 'TrustRadius',
    claim: 'Third-party directory. Read 8 December 2026: two plans, Business $249.99 and Enterprise $499.99 a month, no date.',
    verified: '2026-12-08',
  },
  metaNumberMigrationNewModel: {
    id: 'metaNumberMigrationNewModel',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/solution-providers/support/migrating-phone-numbers-among-solution-partners-via-embedded-signup',
    label: 'Meta: migrate a phone number via Embedded Signup',
    publisher: 'Meta for Developers',
    claim:
      'Read 13 December 2026, page “Updated: May 21, 2026”: “Phone number migration isn’t supported for accounts on the new WhatsApp account model.” If the destination WhatsApp account does not already own the number the request is rejected; the number cannot be moved between accounts, and disconnecting it does not make it available. “Sharing still works: your client can share the WhatsApp account that owns the number, which gives you access to it.” Moving a number between WhatsApp account hierarchies in the same business portfolio is done by linking and unlinking WhatsApp accounts in Meta Business Suite. Re-read 23 December 2026: still “Updated: May 21, 2026”, same wording.',
    verified: '2026-12-23',
  },
  shiprocketEngageListing: {
    id: 'shiprocketEngageListing',
    url: 'https://apps.shopify.com/shiprocket-engage',
    label: 'Shiprocket Engage on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 13 December 2026: “Shiprocket Engage - Reduce RTO. This app is not currently available on the Shopify App Store. If you have support questions, contact Shiprocket - Shipping in India directly.” A Shopify App Store search for “shiprocket engage” the same day returned no Engage app; it listed Shiprocket: eCommerce Shipping (3.9 from 648), Fastrr Cart (4.1 from 49), Fastrr COD (1.0 from 3, free, “COD blocking to reduce RTO for your store”), Fastrr Assist (1.0 from 1, “AI shopping assistant & order tracking, built for D2C”), Fastrr Login (1.0 from 3) and Rocketizer by Shiprocket (1.0 from 1).',
    verified: '2026-12-13',
  },
  fastrrEngage: {
    id: 'fastrrEngage',
    url: 'https://www.fastrr.ai/engage/',
    label: 'fastrr Engage by Shiprocket',
    publisher: 'Shiprocket (fastrr)',
    claim:
      'Read 13 December 2026: www.shiprocket.in/engage/ redirects here. Title “WhatsApp Business Solution for eCommerce - fastrr Engage”; headline “8× ROAS with one marketing platform”; sign-up by phone number or a 1:1 demo; “Join 3,000+ brands”. Features listed: Anonymous User Identification, Campaigns and Broadcasts, Instagram Chatbot, WhatsApp Care, Chatbot, Click-to-WhatsApp ads, and an RTO suite (“real-time order tracking and notifications”, “converting COD orders” to prepaid, “pre-ship and post-ship communications”); channels WhatsApp, Email and SMS; post-purchase targets “Unconfirmed orders, Incomplete addresses, COD Orders”. Claims “20% increased conversions, 70% more query resolutions, 45% lesser RTO cases” with no method. No price on the page; www.fastrr.ai/pricing/ returned 404 and the fastrr.ai home page showed no price. Legal links point to shiprocket.in/engage360/. A Google search for “shiprocket engage” from India the same day showed a Shiprocket sponsored result pointing to app-engage.shiprocket.in/shiprocket/engage360; that address redirected to app-engage.shiprocket.in/auth/login, titled “SR-Engage”, reading “Login to Engage 360” with no price.',
    verified: '2026-12-13',
  },
  whatsappPlatformPricingPage: {
    id: 'whatsappPlatformPricingPage',
    url: 'https://whatsappbusiness.com/products/platform-pricing/',
    label: 'WhatsApp Business Platform pricing page',
    publisher: 'WhatsApp',
    claim:
      'Read 14 December 2026: “When customers send you a message from an Ad that clicks to WhatsApp or Facebook Page call-to-action button, for the following 3 days (72 hours), all of your messages are not charged.” Meta’s developer documentation says the same free entry point window “may remain open for up to 7 days”. Read 1 January 2027, price tool for India: INR marketing ₹0.8631, utility, authentication and service ₹0.1150; USD marketing $0.0118, utility $0.0014, not yet moved to the January sheet.',
    verified: '2027-01-01',
  },
  metaBusinessAppOnboarding: {
    id: 'metaBusinessAppOnboarding',
    url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users',
    label: 'Meta’s guide to onboarding WhatsApp Business app users',
    publisher: 'Meta',
    claim:
      'Read 15 December 2026 (“Updated: Dec 7, 2026”). Also called coexistence: a business connects its existing WhatsApp Business app number to Cloud API through a partner’s Embedded Signup. Needs app version 2.24.17 or higher. Up to 6 months of one-to-one chats can sync if the business agrees; group chats do not sync. Broadcast lists are disabled and existing ones become read-only; disappearing, view-once and live location messages are turned off in one-to-one chats. Throughput fixed at 20 messages a second. Linked devices are unlinked and can be re-linked, except WhatsApp for Windows and WearOS. Messages sent from the app stay free; messages sent through Cloud API are charged. Up to four linked companion devices. Re-read 25 December 2026: unchanged.',
    verified: '2026-12-25',
  },
  whatsappBroadcastLists: {
    id: 'whatsappBroadcastLists',
    url: 'https://faq.whatsapp.com/861663048350950',
    label: 'WhatsApp’s help page on broadcast lists',
    publisher: 'WhatsApp',
    claim:
      'Read 15 December 2026. Up to 256 contacts in each broadcast list, any number of lists; only people who saved your number receive the message; not supported on Windows, Mac or Web. People in some countries might see a monthly broadcast limit. Re-read 25 December 2026: unchanged.',
    verified: '2026-12-25',
  },
  whatsappBroadcastLimits: {
    id: 'whatsappBroadcastLimits',
    url: 'https://faq.whatsapp.com/1176325363861991',
    label: 'WhatsApp’s help page on broadcast limits',
    publisher: 'WhatsApp',
    claim:
      'Read 15 December 2026. “You can send up to 35 free broadcast messages per month.” Rolling out gradually in some countries; the page does not name them. Re-read 25 December 2026: unchanged.',
    verified: '2026-12-25',
  },
  whatsappMultiAgent: {
    id: 'whatsappMultiAgent',
    url: 'https://faq.whatsapp.com/395911122612120',
    label: 'WhatsApp’s help page on multi-agent',
    publisher: 'WhatsApp',
    claim:
      'Read 15 December 2026. WhatsApp Business app: up to four linked devices without multi-agent, up to 10 with it, depending on a Meta Verified or Meta One subscription; multi-agent adds assigning chats and seeing which agent replied. Re-read 25 December 2026: unchanged.',
    verified: '2026-12-25',
  },
  whatsappBusinessAppFeatures: {
    id: 'whatsappBusinessAppFeatures',
    url: 'https://whatsappbusiness.com/products/business-app-features/',
    label: 'WhatsApp’s Business app features page',
    publisher: 'WhatsApp',
    claim:
      'Read 15 December 2026. Business app features: business profile, greeting message, away messages, quick replies, labels, catalog and cart. Business Broadcasts reach people who have not saved your number and can be scheduled, “available to eligible users in select countries”.',
    verified: '2026-12-15',
  },
  topedgeTrustpilot: {
    id: 'topedgeTrustpilot',
    url: 'https://www.trustpilot.com/review/topedgeai.com',
    label: 'TopEdge AI on Trustpilot',
    publisher: 'Trustpilot',
    claim:
      'Read 16 December 2026 in the browser: TrustScore 4.3 out of 5, “Excellent”, from 8 reviews; claimed profile since September 2026. Trustpilot notes the company has not invited reviews recently. Re-read 17 December 2026: 4.3, Excellent, 8 reviews. Re-read 18 December 2026: 4.3, 8 reviews. Re-read 29 December 2026: 4.3 out of 5 from 9 reviews. Re-read 31 December 2026: 4.3 out of 5 from 9 reviews. Re-read 2 January 2027: 4.3 out of 5 from 9 reviews, all 9 read in full.',
    verified: '2027-01-02',
  },
  shopifyMarketingAppListings: {
    id: 'shopifyMarketingAppListings',
    url: 'https://apps.shopify.com/categories/marketing-and-conversion',
    label: 'Shopify App Store marketing apps',
    publisher: 'Shopify',
    claim:
      'Read 19 December 2026 from India, each app’s listing; rupee figures are Shopify’s estimates at 1 INR = 0.0108 USD. Klaviyo (apps.shopify.com/klaviyo-email-marketing): 4.7 from 3,531; Free up to 250 active profiles and 500 emails a month; SMS ₹1,384.59 a month for 1,250 SMS/MMS credits; Email ₹1,846.13 a month for 251 to 500 contacts; external charges may be billed separately. Omnisend (apps.shopify.com/omnisend): 4.7 from 3,270; Free 250 people, 500 emails a month; Standard ₹1,476.90 a month from 500 contacts, 6,000 emails, unlimited web push; Pro ₹5,446.07 from 2,500 contacts, unlimited emails, SMS from $0.007 a message; 30% off first 3 months. Judge.me (apps.shopify.com/judgeme): 5.0 from 51,695; Forever Free unlimited reviews, photo and video, Google rich snippets; Awesome ₹1,384.59 a month with Google Shopping and Meta sync, 15-day trial. Brevo PushOwl (apps.shopify.com/pushowl): 4.8 from 2,347; Basic free with 500 web pushes a month and Brevo email and popups; Plus ₹1,753.82 a month, 10,000 pushes; Power ₹7,292.20, 25,000 pushes. Shopify Messaging (apps.shopify.com/shopify-messaging, shopify-email redirects there): 4.8 from 5,074; first 10,000 emails a month free, then from $1 per 1,000; billed in USD; email, SMS and WhatsApp campaigns. Smile (apps.shopify.com/smile-io): 4.9 from 4,707; Free up to 200 monthly orders; Essential ₹1,384.59 up to 500; Standard ₹7,292.20 up to 1,000; Growth ₹18,368.95 for 2,500 orders; 14-day trial. TopEdge AI (apps.shopify.com/topedge-ai): Launch ₹1,753.82, Growth ₹3,599.94, Scale ₹5,999.91 a month (estimates of $19, $39, $65); 0 reviews; launched 30 September 2026.',
    verified: '2026-12-19',
  },
  topedgeProductHunt: {
    id: 'topedgeProductHunt',
    url: 'https://www.producthunt.com/products/topedge-ai/reviews',
    label: 'TopEdge AI reviews on Product Hunt',
    publisher: 'Product Hunt',
    claim: 'Read 16 December 2026 in the browser: 5.0 out of 5 from 8 reviews. Re-read 17 December 2026: unchanged. Re-read 19 December 2026: 5.0, 8 reviews. Re-read 29 December 2026: 5.0 out of 5 from 8 reviews. Re-read 31 December 2026: 5.0 out of 5 from 8 reviews.',
    verified: '2026-12-31',
  },
  shopifyRepeatCustomersBlog: {
    id: 'shopifyRepeatCustomersBlog',
    url: 'https://www.shopify.com/blog/repeat-customers',
    label: 'Shopify Blog on repeat customers',
    publisher: 'Shopify',
    claim:
      'Read 18 December 2026, page updated 1 December 2026. Defines repeat customer rate as the number of customers who purchased more than once divided by total customers, multiplied by 100. Gives no benchmark rate for India or for any category.',
    verified: '2026-12-18',
  },
  shopifyCustomerReportsHelp: {
    id: 'shopifyCustomerReportsHelp',
    url: 'https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/customers-reports',
    label: 'Shopify Help Center: customers reports',
    publisher: 'Shopify',
    claim:
      'Read 18 December 2026. Customer reports are under Analytics > Reports, filtered by the Customers category. Reports named: New customers over time, New vs returning customers, Customers by location, Returning customers, One-time customers, Customer cohort analysis, Predicted spend tier, RFM customer analysis and RFM customer list. The Returning customers report lists customers with two or more orders, with first order date, most recent order date, number of orders, and average and total spent. Customer reports may not include data from the last 12 hours.',
    verified: '2026-12-18',
  },
  chatyAppStore: {
    id: 'chatyAppStore',
    url: 'https://apps.shopify.com/chaty',
    label: 'Chaty Chat Buttons & WhatsApp on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 16 December 2026 from India. Chaty Chat Buttons & WhatsApp, rated 4.9 from 340 reviews. Free plan for up to 500 visitors a month; one widget carries WhatsApp and other chat channels. It is one of the two apps Google’s AI Overview cited for “how to add whatsapp chat button to shopify” that day.',
    verified: '2026-12-16',
  },
  skWhatsappButtonAppStore: {
    id: 'skWhatsappButtonAppStore',
    url: 'https://apps.shopify.com/whatsapp-chat-button-squadkin',
    label: 'SK: WhatsApp Chat Button on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 16 December 2026 from India. SK: WhatsApp Chat Button, rated 4.8 from 86 reviews. Free plan with a chat pop-up, a welcome message and auto-open triggers.',
    verified: '2026-12-16',
  },
  shopifyLiquidUrlEncode: {
    id: 'shopifyLiquidUrlEncode',
    url: 'https://shopify.dev/docs/api/liquid/filters/url_encode',
    label: 'Shopify’s Liquid reference for the url_encode filter',
    publisher: 'Shopify',
    claim:
      'Read 16 December 2026. url_encode converts URL-unsafe characters in a string to percent-encoded characters. The Liquid shop object’s url is the full store URL with https; product.url is the relative URL of the product. Dawn’s main-product section offers a custom_liquid block labelled “Liquid code” / Custom Liquid in the theme editor.',
    verified: '2026-12-16',
  },
  razorpayCodAppStore: {
    id: 'razorpayCodAppStore',
    url: 'https://apps.shopify.com/razorpay-checkout',
    label: 'Razorpay COD & Magic Checkout on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 16 December 2026 from India. Razorpay COD & Magic Checkout, launched 8 August 2024, rated 1.7 from 38 reviews. Free to install; pricing points to Razorpay’s own pricing page; billed in USD. Listing names an embedded checkout, 200M+ saved addresses, OTP login and a COD on/off toggle by shipping method.',
    verified: '2026-12-16',
  },
  codfirmAppStore: {
    id: 'codfirmAppStore',
    url: 'https://apps.shopify.com/cod-order-confirmation-1',
    label: 'Cashfree CODFIRM on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 16 December 2026 from India. Cashfree CODFIRM (developer CODFIRM), launched 9 October 2020, rated 4.6 from 50 reviews. Free plan under 100 COD orders a month plus $0.02 per COD order in India; Pro ₹460.92 a month; Premium ₹920.92 a month (+$0.01 per OTP for customer login); Enterprise ₹4,609.19 a month with $0.01 per COD order in India. INR figures are Shopify’s estimates; billed in USD. Features: OTP on checkout, hide COD by pincode and other rules, COD to prepaid, WhatsApp alerts.',
    verified: '2026-12-16',
  },
  hillteckAppStore: {
    id: 'hillteckAppStore',
    url: 'https://apps.shopify.com/cod-order-verification',
    label: 'Hillteck: Verify COD Orders on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 16 December 2026 from India. Hillteck: Verify COD Orders, launched 18 June 2020, rated 4.8 from 152 reviews. Free to install, additional charges may apply, billed in USD. Features: automated IVR calls and WhatsApp verification, Shopify order labels, COD to prepaid.',
    verified: '2026-12-16',
  },
  codKingAppStore: {
    id: 'codKingAppStore',
    url: 'https://apps.shopify.com/cash-on-delivery-cod-order-confirmation',
    label: 'COD King, Part COD & OTP Verify on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 16 December 2026 from India. COD King, Part COD & OTP Verify by Notifik Technologies LLP, launched 20 May 2021, rated 5.0 from 1,035 reviews. Free to install: WhatsApp and SMS charged per message, 1.5% on partially paid orders, COD form up to 60 orders. Pro ₹920.92 a month: 0.8% on partially paid orders, 500 COD form orders, messages ₹0.3 in India. Enterprise ₹3,595.17 a month: 0.5%, own WhatsApp number at $0.001 a message plus Meta’s fee. INR figures are Shopify’s estimates; billed in USD. Features: COD form, OTP by SMS or WhatsApp, partial COD, WhatsApp/SMS/IVR confirmation, COD fees, prepaid discounts.',
    verified: '2026-12-16',
  },
  cwillAppStore: {
    id: 'cwillAppStore',
    url: 'https://apps.shopify.com/parcelpanel',
    label: 'CWILL Order Tracking (formerly Parcel Panel) on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 17 December 2026 from India. CWILL Order Tracking by CWILL INC, Built for Shopify, rated 4.9 from 3,229 reviews. Shopify’s INR estimates at 1 INR = 0.0109 USD: Free for 20 orders a month (1,600+ carriers, branded tracking page); Essential ₹1,012.14 a month or ₹9,937.34 a year for 200 orders (shipping notifications, post-purchase EDD, AI product recommendations); Professional ₹5,428.73 or ₹51,895.00 for 2,000 orders; Enterprise ₹44,073.94 or ₹418,472.41 for 25,000 orders; $0.05 per additional order; 7-day free trial. Re-read 31 December 2026: Rated 4.9 from 3,228 reviews. At 1 INR = 0.0107 USD: Free 20 orders; Essential ₹1,029.37 a month or ₹10,106.59 a year, 200 orders; Pro (named Professional on 17 December) ₹5,521.19 or ₹52,778.84, 2,000 orders; Enterprise ₹93,485.93 or ₹935,701.52, custom contract terms, no order count on its card; $0.05 per additional quota on each paid plan; 7-day free trial.',
    verified: '2026-12-31',
  },
  cwillCarriers: {
    id: 'cwillCarriers',
    url: 'https://www.cwill.com/carriers/',
    label: 'CWILL supported carriers',
    publisher: 'CWILL',
    claim: 'Read 17 December 2026: the carrier list includes Delhivery and Blue Dart. Re-read 31 December 2026: The page names Delhivery, Blue Dart, DTDC, Ecom Express, Ekart, India Post, Shadowfax and XpressBees.',
    verified: '2026-12-31',
  },
  track123AppStore: {
    id: 'track123AppStore',
    url: 'https://apps.shopify.com/track123',
    label: 'Track123 Order Tracking on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 17 December 2026 from India, rated 4.9 from 1,763 reviews. Starter free for 50 orders a month (branded multilingual tracking pages, Shopify native email notification, order status page widget); Growth ₹828.11 a month or ₹7,729.04 a year for 300 orders (custom shipping notifications); Advanced ₹4,508.61 or ₹43,061.80 for 2,000 orders; $0.05 per extra order; 7-day free trial. Re-read 31 December 2026: Rated 4.9 from 1,764 reviews. At 1 INR = 0.0107 USD: Starter free for 50 orders; Growth ₹842.22 a month or ₹7,860.68 a year, 300 orders; Advanced ₹4,585.40 or ₹43,795.21, 2,000 orders; $0.05 per extra order; 7-day free trial.',
    verified: '2026-12-31',
  },
  track123Delhivery: {
    id: 'track123Delhivery',
    url: 'https://www.track123.com/carriers/delhivery',
    label: 'Track123 Delhivery tracking page',
    publisher: 'Track123',
    claim: 'Read 17 December 2026: Track123 publishes a Delhivery tracking page. Re-read 31 December 2026: The Delhivery page is live. The carrier index showed no other Indian courier name.',
    verified: '2026-12-31',
  },
  track17AppStore: {
    id: 'track17AppStore',
    url: 'https://apps.shopify.com/17track',
    label: '17TRACK Order Tracking on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 17 December 2026 from India, rated 4.9 from 4,681 reviews, 3,600+ carriers. Free for 50 shipments a month (branded tracking page, dropshipping mode); Basic ₹828.11 a month or ₹7,913.07 a year for 200 shipments; Pro ₹4,508.61 or ₹43,245.83 for 1,000 (remove 17TRACK branding); Premium ₹14,629.97 or ₹140,410.93 for 2,000. Its carrier directory at 17track.net/en/carriers did not show Indian couriers in our browser that day. Re-read 31 December 2026: Rated 4.9 from 4,687 reviews, 3,600+ carriers. At 1 INR = 0.0107 USD: Free 50 shipments; Basic ₹842.22 a month or ₹8,047.84 a year, 200; Pro ₹4,585.40 or ₹43,982.37, 1,000 (removes 17TRACK branding); Premium ₹14,879.14 or ₹142,802.33, 2,000. Its carrier page opened and named no Indian courier.',
    verified: '2026-12-31',
  },
  aftershipAppStore: {
    id: 'aftershipAppStore',
    url: 'https://apps.shopify.com/aftership',
    label: 'AfterShip Tracking & Returns on the Shopify App Store',
    publisher: 'Shopify App Store',
    claim:
      'Read 17 December 2026 from India, rated 4.6 from 1,535 reviews. Free: 50 tracked shipments, 3 returns and 10 shipping labels a month. Tracking from ₹1,012.14 a month (Essentials from $11, 100 shipments; Premium from $70, 500); Shipping from ₹1,012.14; Returns from ₹5,428.73 (Essentials from $59, 100 returns). Its courier pages returned a Cloudflare security check in our browser that day. Re-read 31 December 2026: Rated 4.6 from 1,536 reviews. At 1 INR = 0.0107 USD: Free 50 tracked shipments, 3 returns, 10 shipping labels; Tracking from ₹1,029.37 a month (Essentials $11, 100 shipments; Premium $70, 500), extra shipments at 1.3 times the plan’s unit price; Shipping from ₹1,029.37; Returns from ₹5,521.19 ($59, 100 returns); 7-day free trial. Its carrier pages still returned a Cloudflare security check.',
    verified: '2026-12-31',
  },
  shopAppPlay: {
    id: 'shopAppPlay',
    url: 'https://play.google.com/store/apps/details?id=com.shopify.arrive',
    label: 'Shop on Google Play',
    publisher: 'Google Play',
    claim: 'Read 17 December 2026: “Shop: Track, Pay, Discover” by Shopify Inc., 50M+ downloads; the listing says “Track every order from every store, all in one spot.” The star rating differed by region that day (4.4 in Google’s India results, 3.5 on a direct fetch), so it is not quoted. Re-read 31 December 2026: Shopify Inc., 50M+ downloads, “Track every order from every store, all in one spot.” Unchanged.',
    verified: '2026-12-31',
  },
} as const satisfies Record<string, Source>;

export type SourceId = keyof typeof SOURCES;

/** Hosts a blog post may link to outside our own domain. */
export const ALLOWED_EXTERNAL_HOSTS = [
  ...new Set(Object.values(SOURCES).map((s) => new URL(s.url).hostname.replace(/^www\./, ''))),
  // Our own properties, and the competitor pricing pages the comparison posts
  // quote from. A comparison that names a rival's price has to link to where
  // that price is published, or the reader cannot check it either.
  'dash.topedgeai.com',
  'apps.shopify.com',
  'zoko.io',
  'dondy.net',
  'getgabs.com',
  'getkanal.com',
  'gupshup.ai',
  'fastrr.ai',
];
