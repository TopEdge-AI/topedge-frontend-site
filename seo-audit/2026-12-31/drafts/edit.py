import re
P='src/data/blogPostsQ4.ts'
s=open(P,encoding='utf-8').read()
def cut(s,a,b): 
    i=s.index(a); j=s.index(b,i); return i,j
# ---------- FAQs
i,j=cut(s,'const BEST_ORDER_TRACKING_APP_FAQS','const REPEAT_CUSTOMERS_FAQS')
f=s[i:j]
def rf(t,a,b):
    assert t.count(a)==1,(t.count(a),a[:80]); return t.replace(a,b)
f=rf(f,"'TopEdge AI, our own app, is the best order tracking app for most Indian Shopify brands, because it sends the shipped and delivered updates on WhatsApp, where Indian buyers read them. For a branded tracking page on your store, CWILL Order Tracking (4.9 from 3,229 reviews) and Track123 (4.9 from 1,763) are the strongest, both checked 17 December 2026.'",
"'CWILL Order Tracking is our pick for most Indian Shopify stores. It is rated 4.9 from 3,228 reviews, is free for 20 orders a month, and names Delhivery, Blue Dart, DTDC, Ekart and XpressBees on its carrier page. Track123 (4.9 from 1,764) costs less at 500 orders a month. Both were checked 31 December 2026.'")
f=rf(f,"among its integrations, checked 17 December 2026.","among its integrations, checked 31 December 2026.")
s=s[:i]+f+s[j:]
# ---------- post
i=s.index("title: 'Best Shopify Order Tracking App (2027): 7 Picks'"); j=s.index("\n  },\n",i)
p=s[i:j]
def r(a,b):
    global p
    assert p.count(a)==1,(p.count(a),a[:90]); p=p.replace(a,b)
r('(2027): 7 Picks','(2027): 6 Picks')
r("'Best Shopify order tracking app for India: TopEdge AI, CWILL, Track123, 17TRACK, AfterShip, ClickPost and Shop, on rupee price and Indian couriers.'",
  "'Best Shopify order tracking app for India: CWILL, Track123, 17TRACK, AfterShip, ClickPost and Shop compared on rupee price and Indian couriers.'")
a=p.index("    summary: [\n"); b=p.index("    slug:",a)
p=p[:a]+"""    summary: [
      'Best for most Indian stores: CWILL Order Tracking, 4.9 from 3,228 reviews. Its carrier page names Delhivery, Blue Dart, DTDC and Ekart, and it is free for 20 orders a month.',
      'The lowest bill at 500 orders: Track123, about ₹1,777 a month, and free up to 50 orders.',
      'Large brands on several Indian couriers: ClickPost, on a custom quote.',
      'TopEdge AI, our own app, is not ranked. It sends order updates on WhatsApp and has no tracking page.',
    ],
"""+p[b:]
r("    date: '2026-12-17',\n","    date: '2026-12-17',\n    updated: '2026-12-31',\n")
a=p.index("      {\n        name: 'TopEdge AI',"); b=p.index("      {\n        name: 'CWILL",a); p=p[:a]+p[b:]
r("'Best for a branded tracking page: free for 20 orders a month, Delhivery and Blue Dart on its carrier list. Rated 4.9 from 3,229 reviews.'","'Best for most Indian stores: a branded tracking page, free for 20 orders a month, with Delhivery, Blue Dart, DTDC and Ekart on its carrier page. Rated 4.9 from 3,228 reviews.'")
r("'Best free plan: 50 orders a month with a branded tracking page and an order lookup. Rated 4.9 from 1,763 reviews.'","'Best for a low monthly bill: free for 50 orders a month with a branded tracking page and an order lookup. Rated 4.9 from 1,764 reviews.'")
r("Rated 4.9 from 4,681 reviews.'","Rated 4.9 from 4,687 reviews.'")
r("Rated 4.6 from 1,535 reviews.'","Rated 4.6 from 1,536 reviews.'")
a=p.index("<p>The best Shopify order tracking app for Indian stores"); b=p.index("<h2>What is the best app to track Shopify orders?",a)
p=p[:a]+"""<p>The best Shopify order tracking app for most Indian stores is <strong>CWILL Order Tracking</strong>. It is rated 4.9 from 3,228 reviews and names Delhivery, Blue Dart, DTDC and Ekart on its carrier page. It is free for 20 orders a month, then <strong>₹1,029.37</strong> for 200. For a lower bill, pick <strong>Track123</strong> (4.9 from 1,764): about <strong>₹1,777 a month</strong> at 500 orders. Checked on <strong>31 December 2026</strong>.</p>
</details>

<p>TopEdge AI is our own app, and it is not ranked here because it has no tracking page. It does the other half of the job, <a href="/shopify-whatsapp-order-notifications">Shopify WhatsApp order notifications</a>, and it has its own section after the list. We ranked the six from their App Store listings and carrier pages, not from installing them.</p>

"""+p[b:]
r("<p>For most Indian Shopify brands, TopEdge AI, because the update reaches the buyer on WhatsApp without them opening your site. Order tracking apps do one of two jobs, and the best stores cover both.</p>",
"<p>CWILL Order Tracking is our pick for most Indian stores, because it names the most Indian couriers of the four App Store apps here. Track123 costs less once you pass 200 orders a month. Before you choose, decide which of two jobs you need done.</p>")
r("<p>Most lists that rank for this search compare page apps. None of the four we read on 17 December 2026 names an Indian courier or prices an app in rupees. The table does both.</p>",
"<p>The four lists we checked for this search on 31 December 2026 name no Indian courier and show no app price in rupees. Here are the rupee prices, and the couriers are further down.</p>")
r("""<tr><td>1</td><td><strong>TopEdge AI</strong> (ours)</td><td>WhatsApp updates: placed, shipped, delivered</td><td>Best overall for Indian COD-heavy stores</td><td>₹1,999 a month incl. GST, or $19 on the App Store</td><td>4.3 Trustpilot (8), 5.0 Product Hunt (8)</td></tr>
""","")
r("<tr><td>2</td><td><strong>CWILL Order Tracking</strong></td><td>Branded tracking page, shipping notifications</td><td>A tracking page on your store</td><td>Free to 20 orders; Essential ₹1,012.14 a month</td><td>4.9 (3,229)</td></tr>","<tr><td>1</td><td><strong>CWILL Order Tracking</strong></td><td>Branded tracking page, shipping notifications</td><td>Most Indian stores that want a tracking page</td><td>Free to 20 orders; Essential ₹1,029.37 a month</td><td>4.9 (3,228)</td></tr>")
r("<tr><td>3</td><td><strong>Track123</strong></td><td>Branded tracking page, order lookup</td><td>The largest free plan</td><td>Free to 50 orders; Growth ₹828.11 a month</td><td>4.9 (1,763)</td></tr>","<tr><td>2</td><td><strong>Track123</strong></td><td>Branded tracking page, order lookup</td><td>A low monthly bill</td><td>Free to 50 orders; Growth ₹842.22 a month</td><td>4.9 (1,764)</td></tr>")
r("<tr><td>4</td><td><strong>17TRACK</strong></td>","<tr><td>3</td><td><strong>17TRACK</strong></td>")
r("Basic ₹828.11 a month</td><td>4.9 (4,681)</td>","Basic ₹842.22 a month</td><td>4.9 (4,687)</td>")
r("<tr><td>5</td><td><strong>AfterShip</strong></td>","<tr><td>4</td><td><strong>AfterShip</strong></td>")
r("Tracking from ₹1,012.14 a month</td><td>4.6 (1,535)</td>","Tracking from ₹1,029.37 a month</td><td>4.6 (1,536)</td>")
r("<tr><td>6</td><td><strong>ClickPost</strong></td>","<tr><td>5</td><td><strong>ClickPost</strong></td>")
r("<tr><td>7</td><td><strong>Shop</strong></td>","<tr><td>6</td><td><strong>Shop</strong></td>")
a=p.index('<p class="mkt-blog-footnote">Plans, ratings'); b=p.index("\n",a)
p=p[:a]+"""<p class="mkt-blog-footnote">Plans, ratings and review counts from each app’s Shopify App Store listing, checked 31 December 2026 from India. Rupee figures are Shopify’s estimates at 1 INR = 0.0107 USD; the apps bill in US dollars. ClickPost from <a href="https://www.clickpost.ai/" target="_blank" rel="noopener noreferrer">its own site</a>.</p>"""+p[b:]
r("<tr><td><strong>Who sends it here</strong></td><td>TopEdge AI</td>","<tr><td><strong>Who does it here</strong></td><td>TopEdge AI (ours, not ranked)</td>")
# take the TopEdge AI section out of the ranking
a=p.index("<h2>1. TopEdge AI: Best overall"); b=p.index("<h2>2. CWILL Order Tracking",a)
old=p[a:b]; p=p[:a]+p[b:]
fig=old[old.index("<figure"):old.index("</figure>")+9]
r("<h2>2. CWILL Order Tracking: Best for a branded tracking page</h2>","<h2>1. CWILL Order Tracking: Best for most Indian Shopify stores</h2>")
r("""carrier list</a> includes Delhivery and Blue Dart.</p>""","""carrier page</a> names Delhivery, Blue Dart, DTDC, Ekart, India Post, Shadowfax and XpressBees.</p>""")
r("<p><strong>Skip if:</strong> You ship more than 200 orders a month and want a low bill. Professional, for 2,000 orders, is ₹5,428.73 a month.</p>","<p><strong>Skip if:</strong> You want the lowest bill. At 500 orders it comes to about ₹2,431 a month, against ₹1,777 on Track123.</p>")
r("<p><strong>Pricing:</strong> Free for 20 orders a month. Essential ₹1,012.14 a month for 200 orders, Professional ₹5,428.73 for 2,000, Enterprise ₹44,073.94 for 25,000. Extra orders are $0.05 each.</p>","<p><strong>Pricing:</strong> Free for 20 orders a month. Essential ₹1,029.37 a month for 200 orders, Pro ₹5,521.19 for 2,000. Enterprise is ₹93,485.93, and its listing shows no order limit. Extra orders are $0.05 each.</p>")
r("4.9 out of 5 from 3,229 reviews.","4.9 out of 5 from 3,228 reviews.")
r("<p><strong>Verdict:</strong> The page app to pair with WhatsApp updates if you care how the page looks.</p>","<p><strong>Verdict:</strong> Start here if you ship with Indian couriers and want a tracking page that looks like your store.</p>")
r("<h2>3. Track123: Best free plan for a tracking page</h2>","<h2>2. Track123: Best for a low monthly bill</h2>")
r("gives the largest free plan here: 50 orders a month with a branded, multilingual tracking page,","is free for 50 orders a month, the same count as 17TRACK and AfterShip. That plan has a branded, multilingual tracking page,")
r("Growth ₹828.11 a month for 300 orders, Advanced ₹4,508.61 for 2,000.","Growth ₹842.22 a month for 300 orders, Advanced ₹4,585.40 for 2,000.")
r("4.9 out of 5 from 1,763 reviews.","4.9 out of 5 from 1,764 reviews.")
r("<p><strong>Verdict:</strong> The cheapest way to put a tracking page on your store.</p>","<p><strong>Verdict:</strong> The cheapest page here at 500 orders a month. Confirm your courier first, because we found only Delhivery on its site.</p>")
r("<h2>4. 17TRACK","<h2>3. 17TRACK")
r("We could not confirm Indian courier coverage: its carrier list did not load for us on 17 December 2026, so check your courier before you install.","Its carrier page named no Indian courier when we checked on 31 December 2026, so ask before you install.")
r("Basic ₹828.11 for 200, Pro ₹4,508.61 for 1,000, Premium ₹14,629.97 for 2,000.","Basic ₹842.22 for 200, Pro ₹4,585.40 for 1,000, Premium ₹14,879.14 for 2,000.")
r("4.9 out of 5 from 4,681 reviews.","4.9 out of 5 from 4,687 reviews.")
r("<h2>5. AfterShip","<h2>4. AfterShip")
r("Its carrier pages sat behind a security check when we tried on 17 December 2026, so we could not confirm its Indian couriers.","Its carrier pages sat behind a security check on 31 December 2026, so we could not confirm its Indian couriers.")
r("Tracking from ₹1,012.14 a month ($11, 100 shipments). Returns from ₹5,428.73 a month.","Tracking from ₹1,029.37 a month ($11, 100 shipments). Returns from ₹5,521.19 a month.")
r("4.6 out of 5 from 1,535 reviews.","4.6 out of 5 from 1,536 reviews.")
r("<h2>6. ClickPost","<h2>5. ClickPost"); r("<h2>7. Shop","<h2>6. Shop")
fits="""<h2>Where TopEdge AI fits next to an order tracking app</h2>
<p>TopEdge AI is our own app. It is all-in-one D2C software for Shopify stores, built as one suite, and order updates on WhatsApp are one module of it. It sends a message when an order is placed, shipped and delivered, each an approved utility template with a tracking button. Shopify’s order and fulfilment events start them, as our <a href="/docs/guides/order-status-updates">order status updates guide</a> shows.</p>
"""+fig+"""
<p><strong>Who it fits:</strong> Indian Shopify brands at 100 to 1,500 orders a month that also want <a href="/features/cod-confirmation">COD confirmation</a> before dispatch and cart recovery before the order, on the same customer record.</p>
<p><strong>Not ideal for:</strong> stores that only need a tracking page. TopEdge AI has none. It also does not read courier scans itself or handle failed deliveries.</p>
<p><strong>How to run both:</strong> let TopEdge AI send the messages and turn the page app’s own notifications off, so the buyer hears once.</p>
<p><strong>Pricing:</strong> Launch ₹1,999, Growth ₹3,999 and Scale ₹6,499 a month including 18% GST, for 100, 800 and 1,500 orders. On the App Store it is $19, $39 and $65, billed in US dollars. Order updates are on every plan, and Meta’s ₹0.1150 per update is passed through at 0% markup. See <a href="/pricing">all plans</a>.</p>
<p><strong>Rating:</strong> 4.3 out of 5 on <a href="https://www.trustpilot.com/review/topedgeai.com" target="_blank" rel="noopener noreferrer">Trustpilot</a> from 9 reviews and 5.0 out of 5 on <a href="https://www.producthunt.com/products/topedge-ai/reviews" target="_blank" rel="noopener noreferrer">Product Hunt</a> from 8, checked 31 December 2026. Its App Store listing is new and shows no rating yet.</p>
<p>The ready-made messages are in our <a href="/whatsapp-journey-examples/order-status-updates">order status update journey</a>. The trial is 14 days, 20 orders and 200 sends.</p>
<p class="mkt-blog-pick-cta"><a href="https://dash.topedgeai.com/signup" class="mkt-btn-primary">Start a 14-day trial</a><a href="https://apps.shopify.com/topedge-ai" target="_blank" rel="noopener noreferrer">See on App Store</a></p>

"""
r("<h2>What does order tracking cost at 500 orders a month?</h2>",fits+"<h2>What does order tracking cost at 500 orders a month?</h2>")
r("<p>Less than most stores guess. Here is our own sum for a store shipping 500 orders a month, with prices checked 17 December 2026 and dollars at Shopify’s rate of about ₹92.01.</p>",
"<p>A tracking page costs about ₹1,777 a month on Track123 and ₹2,431 on CWILL at 500 orders. These are our own sums from prices checked 31 December 2026, with a dollar at about ₹93.46, the rate Shopify uses.</p>")
a=p.index("<tr><td><strong>WhatsApp updates on TopEdge AI</strong>"); b=p.index("</tbody>",a)
p=p[:a]+"""<tr><td><strong>Track123 page</strong></td><td>About ₹1,777</td><td>Growth ₹842.22 for 300 orders, plus 200 × $0.05 = $10, about ₹935</td></tr>
<tr><td><strong>CWILL page</strong></td><td>About ₹2,431</td><td>Essential ₹1,029.37 for 200 orders, plus 300 × $0.05 = $15, about ₹1,402</td></tr>
<tr><td><strong>17TRACK page</strong></td><td>₹4,585.40</td><td>Basic stops at 200 shipments, so Pro for 1,000</td></tr>
<tr><td><strong>WhatsApp updates beside a page</strong> (TopEdge AI)</td><td>₹3,999 for Growth, plus ₹172.50 to Meta</td><td>500 orders × 3 utility updates × ₹0.1150, before GST. Growth also covers COD confirmation and cart recovery</td></tr>
"""+p[b:]
a=p.index("<p><strong>TopEdge AI insight:</strong> the messages"); b=p.index("</p>",a)
p=p[:a]+"<p><strong>TopEdge AI insight:</strong> do not move up a plan the month you pass its limit. At $0.05 an extra order, Track123 Growth stays cheaper than Advanced until about 1,100 orders a month, and CWILL Essential stays cheaper than Pro until about 1,160."+p[b:]
r("<p>Check your own courier before you install anything. Here is what we could confirm on 17 December 2026.</p>","<p>CWILL and ClickPost name the most Indian couriers on their own pages, checked 31 December 2026. Look for yours before you install anything.</p>")
r("<li><strong>CWILL:</strong> Delhivery and Blue Dart on its carrier page.</li>","<li><strong>CWILL:</strong> Delhivery, Blue Dart, DTDC, Ekart, India Post, Shadowfax and XpressBees on its carrier page.</li>")
r("<li><strong>17TRACK and AfterShip:</strong> not confirmed; their carrier pages did not load for us.</li>","<li><strong>17TRACK:</strong> no Indian courier named on its carrier page.</li>\n<li><strong>AfterShip:</strong> not confirmed, because its carrier pages would not open.</li>")
r("Overage on page apps is $0.05 an order.","CWILL and Track123 charge $0.05 for each order over the plan.")
a=p.index("<h2>What to add next to TopEdge AI</h2>"); b=p.index("${faqHtml(BEST_ORDER",a); p=p[:a]+p[b:]
r("listing, checked 17 December 2026 from India;","listing, checked 31 December 2026 from India;")
assert '17 December' not in p, [m.start() for m in re.finditer('17 December',p)]
assert '—' not in p
s=s[:i]+p+s[j:]
open(P,'w',encoding='utf-8').write(s)
# ---------- sources
P='src/data/sources.ts'; s=open(P,encoding='utf-8').read()
add={
'cwillAppStore':'Rated 4.9 from 3,228 reviews. At 1 INR = 0.0107 USD: Free 20 orders; Essential ₹1,029.37 a month or ₹10,106.59 a year, 200 orders; Pro (named Professional on 17 December) ₹5,521.19 or ₹52,778.84, 2,000 orders; Enterprise ₹93,485.93 or ₹935,701.52, custom contract terms, no order count on its card; $0.05 per additional quota on each paid plan; 7-day free trial.',
'cwillCarriers':'The page names Delhivery, Blue Dart, DTDC, Ecom Express, Ekart, India Post, Shadowfax and XpressBees.',
'track123AppStore':'Rated 4.9 from 1,764 reviews. At 1 INR = 0.0107 USD: Starter free for 50 orders; Growth ₹842.22 a month or ₹7,860.68 a year, 300 orders; Advanced ₹4,585.40 or ₹43,795.21, 2,000 orders; $0.05 per extra order; 7-day free trial.',
'track123Delhivery':'The Delhivery page is live. The carrier index showed no other Indian courier name.',
'track17AppStore':'Rated 4.9 from 4,687 reviews, 3,600+ carriers. At 1 INR = 0.0107 USD: Free 50 shipments; Basic ₹842.22 a month or ₹8,047.84 a year, 200; Pro ₹4,585.40 or ₹43,982.37, 1,000 (removes 17TRACK branding); Premium ₹14,879.14 or ₹142,802.33, 2,000. Its carrier page opened and named no Indian courier.',
'aftershipAppStore':'Rated 4.6 from 1,536 reviews. At 1 INR = 0.0107 USD: Free 50 tracked shipments, 3 returns, 10 shipping labels; Tracking from ₹1,029.37 a month (Essentials $11, 100 shipments; Premium $70, 500), extra shipments at 1.3 times the plan’s unit price; Shipping from ₹1,029.37; Returns from ₹5,521.19 ($59, 100 returns); 7-day free trial. Its carrier pages still returned a Cloudflare security check.',
'shopAppPlay':'Shopify Inc., 50M+ downloads, “Track every order from every store, all in one spot.” Unchanged.',
'clickpostHome':'700+ carriers across 30+ countries; Delhivery, Blue Dart, Xpressbees, Shadowfax and India Post named; branded tracking, returns and exchanges, failed delivery management.',
'clickpostPricing':'Still Contact Sales and Get Custom Quote, same custom-pricing FAQ.',
'topedgeTrustpilot':'4.3 out of 5 from 9 reviews.',
'topedgeProductHunt':'5.0 out of 5 from 8 reviews.',
'topedgeShopifyListing':'Launch ₹1,778.01, Growth ₹3,649.60, Scale ₹6,082.67 a month as Shopify’s estimates at 1 INR = 0.0107 USD; rating 0.0, 0 reviews.',
}
for k,t in add.items():
    m=re.search(r"\n  "+k+r": \{\n.*?\n  \},",s,re.S); e=m.group(0)
    e2=re.sub(r"',\n    verified: '[\d-]+'",lambda _:" Re-read 31 December 2026: "+t+"',\n    verified: '2026-12-31'",e)
    assert e2!=e,k; s=s.replace(e,e2)
open(P,'w',encoding='utf-8').write(s)
# ---------- image sizes
P='src/marketing/components/ProofWall.tsx'; s=open(P).read()
print('ok')
