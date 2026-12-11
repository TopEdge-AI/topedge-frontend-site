# Website tracking plan

Generated from `src/marketing/lib/tracking/catalogue.json` by `node scripts/check-tracking.mjs --write`.
Do not edit by hand: the build fails when this file and the catalogue disagree.

Where things live:

- React pages: `src/marketing/lib/tracking/` (`track(name, props)`, collectors, consent, first touch).
- Static pages (keyword landing pages, `/privacy`, `/terms`): `public/te-track.js`, built from
  `src/marketing/lib/tracking/static-entry.ts` by `scripts/build-static-tracker.mjs`.
- PostHog goes through `https://topedgeai.com/t/*` (rules in `public/_redirects`).
- Reports: the admin panel, **Website** page (`/admin/website`), fed by a daily pull of PostHog and
  Search Console in chatbot-backend (`services/admin/website/`).
- Meta pixel (`VITE_META_PIXEL_ID`, set in netlify.toml): `src/marketing/lib/tracking/metaPixel.ts`
  and the same rules in `static-entry.ts`. Consent-gated, off for internal browsers. Sends Meta
  standard events, not the catalogue names: PageView on every page, ViewContent on pricing,
  feature, compare and landing pages, Lead with `signup_click`, Contact with `whatsapp_sales_click`.
  The dashboard adds CompleteRegistration and InitiateCheckout; the API adds CompleteRegistration
  and Purchase over the Conversions API (same event ids, so Meta counts each once).

In PostHog the `page_view` event is the standard `$pageview`, carrying the properties below.
Events marked GA4 are also sent to Google Analytics.

## Properties on every event

| Property | Meaning |
|---|---|
| `page_path` | Path of the page the event happened on, no query string. |
| `page_type` | home, pricing, feature, compare, blog_post, blog_index, docs, tool, template_library, landing_page, partners, legal, company, not_found, other. |
| `page_slug` | Last path segment, or 'home'. |
| `surface` | react (the SPA) or static (generated landing pages, /privacy, /terms). |
| `viewport` | mobile (<640px), tablet (<1024px) or desktop. |
| `ft_channel` | First-touch channel from te_ft: organic_search, ai_assistant, paid_search, paid_social, social, referral, partner, email, direct. |
| `ft_source` | First-touch source host or utm_source. |
| `ft_landing` | First-touch landing path. |
| `lt_channel` | Last-touch channel (this visit). |
| `lt_source` | Last-touch source (this visit). |
| `is_internal` | true when the browser was marked with ?te_internal=1. Excluded from every report. |
| `consent_state` | not_required, pending, granted or denied. |
| `site_release` | Git short hash of the deployed build. |

## Events

| Event | When | Properties | GA4 |
|---|---|---|---|
| `page_view` | Each real page, once. Not for the /signup and /login redirect routes. Sent to PostHog as $pageview and to GA4 as page_view. | `referrer_host` (string), `is_entry` (boolean), `is_404` (boolean) |  |
| `section_view` | A marked section is at least half visible (or fills half the screen) for 1 second, once per page view. | `section_id` (string), `section_index` (number) |  |
| `scroll_depth` | First time past 25, 50, 75 and 100% of the page, once each per page view. | `percent` (number) |  |
| `cta_click` | Any marked button or link, and any link the fallback classifier recognises. | `cta_id` (string), `cta_label` (string), `section_id` (string), `destination` (string), `plan` (string), `cycle` (string), `href` (string) | yes |
| `signup_click` | Kept for the existing funnel and the Google Ads conversion. Fired alongside cta_click when destination is signup. | `link_text` (string), `plan` (string), `cycle` (string), `cta_id` (string), `section_id` (string) | yes |
| `app_store_click` | Kept for the existing funnel. Fired alongside cta_click when destination is app_store. | `link_text` (string), `cta_id` (string), `section_id` (string) | yes |
| `lead_form_open` | The /lp/suite quick setup form opened from a button (data-lf). | `cta_id` (string) |  |
| `lead_form_answer` | Shopify orders a month picked on the quick setup form. | `orders_band` (string) |  |
| `lead_form_submit` | Quick setup form sent. status: sent (reached TopEdge Ops) or fallback (the visitor is shown WhatsApp instead). Meta Lead fires only on sent, and never for 'No Shopify store'. | `orders_band` (string), `status` (string), `cta_id` (string) | yes |
| `whatsapp_sales_click` | Kept for the existing funnel. Fired alongside cta_click when the link opens a chat with OUR WhatsApp number only. | `link_text` (string), `cta_id` (string), `section_id` (string) | yes |
| `nav_menu_open` | Products menu or mobile menu opened. | `menu` (string) |  |
| `pricing_cycle_change` | Monthly / yearly toggle on pricing. | `cycle` (string), `section_id` (string) | yes |
| `faq_open` | An FAQ or details block opened. | `question` (string), `section_id` (string) |  |
| `tab_change` | Template, festival and other filter tabs. | `tab_group` (string), `tab` (string) |  |
| `calculator_use` | First input on a calculator (step=start), and each result shown (step=result). | `calculator` (string), `step` (string) | yes |
| `tool_finder_step` | Each quiz step answered, and the finish. | `step` (string), `answer` (string), `result` (string) | yes |
| `copy_click` | A copy button. | `item` (string), `format` (string) |  |
| `download_click` | A download button. | `item` (string), `format` (string) |  |
| `video_play` | A self-hosted video starts playing. | `video_id` (string) |  |
| `video_progress` | A video passes 25, 50, 75, 100%. | `video_id` (string), `percent` (number) |  |
| `video_unmute` | A video is unmuted. | `video_id` (string) |  |
| `video_fullscreen` | A video enters full screen. | `video_id` (string) |  |
| `docs_search` | Docs search settles for 1 second. | `query` (string), `results_count` (number) |  |
| `toc_click` | Blog or docs contents link. | `target` (string) |  |
| `convert_prompt_show` | The scroll/dwell prompt appears. | `trigger` (string) |  |
| `convert_prompt_dismiss` | The scroll/dwell prompt is closed. | `trigger` (string) |  |
| `announcement_click` | The top bar link. | `announcement_id` (string) |  |
| `announcement_dismiss` | The top bar is closed. | `announcement_id` (string) |  |
| `outbound_click` | Any other external link. | `host` (string), `cta_id` (string), `section_id` (string) |  |
| `not_found` | The 404 page rendered. | `path` (string), `referrer_host` (string) |  |
| `consent_choice` | A visitor in a consent region chose Accept or Reject (sent cookieless, carries no id beyond the session). | `choice` (string) |  |

## Automatic (PostHog)

Kept on: `$autocapture` (clicks carry `data-cta-id` / `data-section` as element attributes), `$rageclick`,
`$dead_click`, `$web_vitals`, `$exception`, `$pageleave` (with scroll depth), session replay (inputs masked)
and heatmaps. Replay and cookies only after Accept in the EEA, UK and Switzerland.

## Naming

Lowercase snake_case, object then action (`cta_click`, `faq_open`). One event with properties, never one
event per variant. Buttons: `data-cta-id="<page>.<section>.<name>"` (or `trackId` on PrimaryButton /
GhostButton). Sections: `data-section="<page>-<name>"` (or `section` / `id` on the Section component).
Unnamed links are still counted, with an id built from page type, section and label.

## Own visits

Open any page with `?te_internal=1` to mark the browser as staff for a year (`?te_internal=0` clears it).
Those events carry `is_internal: true`, are excluded from every admin report, and never send a Google Ads
conversion. Add `?te_region=EEA` to see the consent banner from outside Europe.
