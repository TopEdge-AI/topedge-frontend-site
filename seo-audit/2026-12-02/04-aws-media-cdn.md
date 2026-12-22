# Should TopEdge AI serve its videos and images from AWS? (2 Dec 2026)

Labels: Verified = measured or read today. Estimate = our arithmetic on stated inputs. Hypothesis = not tested yet.

## What we serve today (Verified, 2 Dec 2026)

- **Media in the repo:** 266 video files, 227 MB in total; largest films 21 MB (topedge-launch.mp4, not referenced anywhere), 13 MB (launch v2, flow builder), 11 MB (opt-in), 9.7 MB (COD to prepaid), 9.1 MB (cart recovery). Images 28 MB in total; two unreferenced PNGs of 1.9 MB and 1.3 MB in public/journey-sub-feature/.
- **How films load:** feature and demo films use `preload="none"` with a poster (nothing downloads until play); only the home hero film preloads (hero, not to be touched).
- **Host:** Netlify. Media carries `Cache-Control: public, max-age=2592000` (30 days in the browser).
- **Edge behaviour from this Mac (India):** two back-to-back range requests for cart-recovery.mp4 both returned `cache-status: "Netlify Edge"; fwd=miss`, first byte in 0.54 s and 0.61 s. The blog cover WebP also took 0.55 s. So repeat visitors are fast (browser cache), but a first visit waits about half a second per media file for the edge to fetch from origin.
- **Traffic:** PostHog, 7 days to 1 Dec: 249 page views (about 1,100 a month).

## AWS cost (prices read 2 Dec 2026 on aws.amazon.com/cloudfront/pricing)

CloudFront now sells flat-rate plans with **no overage charges**:

| Plan | Price | Requests a month | Data transfer a month | Includes |
|---|---|---|---|---|
| Free | $0 | 1 million | 100 GB | CDN, WAF and DDoS protection, Route 53 DNS, TLS certificate, S3 storage credits |
| Pro | $15 (about ₹1,409 at ₹93.92) | 10 million | 50 TB | as Free, plus more |
| Business | $200 | 125 million | 50 TB | |

**Our usage (Estimate):** about 1,100 page views a month × at most ~10 MB of video actually played per view = ~11 GB, and well under 100,000 requests. That is about 11% of the Free plan's transfer and 10% of its requests. S3 storage for ~255 MB is covered by the plan's storage credits (and would be about $0.01 a month at standard S3 rates anyway).

**Monthly cost: ₹0 on the CloudFront Free plan at today's traffic (Estimate).** Even 9x today's traffic stays inside 100 GB. If we outgrow it, Pro is a fixed $15 a month.

## Will it make the site faster?

- **Likely yes for first visits in India (Hypothesis):** CloudFront runs edge locations in India (not re-checked today); a warm edge usually answers in tens of milliseconds instead of the ~0.55 s we measured. Test before switching: one film on a trial distribution, 20 requests from India, compare first-byte times.
- **No change for repeat visits:** the browser already caches media for 30 days.
- **The bigger, free wins come first:**
  1. Delete unreferenced media (topedge-launch.mp4 21 MB, the two 1.9 MB and 1.3 MB PNGs): no user-facing effect, smaller deploys.
  2. Re-encode the 9 to 13 MB desktop films at a lower bitrate (same footage, same length) once you approve it: the film itself must not change, only the file size, so this needs your yes.
  3. Track D (M23): posters on films that still lack one, outside hero sections.

## What switching would take

1. You create the AWS account and choose the CloudFront Free plan (I cannot create accounts or enter card details).
2. An S3 bucket in ap-south-1 (Mumbai) with the media, private, read by CloudFront only.
3. A CNAME such as media.topedgeai.com at your DNS host; the TLS certificate is included.
4. One code change: a media base URL in homeFeatureMedia.ts, productPages.ts, productDemoVideos.ts and the landing-page generator, so film paths point to media.topedgeai.com. Film files and heroes stay exactly as they are.
5. Measure before and after with the same 20-request test; keep Netlify copies for 30 days as a fallback.

**Recommendation:** worth trying because it costs ₹0 at our size, but only after a one-film test proves the first-byte gain from India. Do the free clean-up first.
