import re,sys
SH='<a href="https://apps.shopify.com/bitespeed-fb-messenger-chatbot" target="_blank" rel="noopener noreferrer">'
def run(path, edits):
    s=open(path,encoding='utf8').read(); bad=0
    for i,(a,b,n) in enumerate(edits):
        c=s.count(a)
        if c!=n: print('MISS',path,i,c,a[:90]); bad=1; continue
        s=s.replace(a,b)
    return s,bad
q4=[
# pricing FAQs
("'No, only the install is free. Bitespeed’s listing says “Free to install. Additional charges may apply.” and shows one plan block with no price. Subscription and message charges are agreed with its sales team.'",
 "'Yes, for a basic plan. Bitespeed’s listing shows a free plan with abandoned cart recovery, broadcasts and a support inbox. The paid plans are WhatsApp Insta Pro at ₹23,359.66 a month and Omnichannel at ₹32,741.05 a month, and usage-based charges are billed on top.'",1),
("'Bitespeed’s website and App Store listing show no trial length, as of 8 December 2026. QuickReply, a competitor, describes a 14-day trial, so ask Bitespeed whether it still applies before you approve any charge in Shopify.'",
 "'Yes. Both paid plans on Bitespeed’s Shopify listing show a 14-day free trial, checked 2 January 2027. Its public terms also set a 1-year lock-in, so ask in writing how you leave when the trial ends.'",1),
# pricing head
("'Bitespeed pricing in India: the $250 to $500 a month others report, the 1-year lock-in in its terms, and six questions to ask before you pay.'",
 "'Bitespeed pricing in India: ₹23,360 and ₹32,741 a month on its Shopify listing, the 1-year lock-in in its terms, and six questions to ask before you pay.'",1),
("'Bitespeed publishes three plans but no prices. You get a number after a sales demo.'","'Bitespeed’s Shopify listing shows two paid plans: about ₹23,360 and ₹32,741 a month, each with a 14-day free trial.'",1),
("'Other vendors report $250 to $500 a month, about ₹23,182 to ₹46,365 before message charges.'","'There is a free plan below them. Usage charges come on top, and no per-message rate is published.'",1),
("'Ask for the plan fee, the message rates and the exit terms in one email before you approve a charge.'","'Ask for the message rates, the GST basis and the exit terms in one email before you approve a charge.'",1),
("    date: '2026-12-08',\n    readTime: '6 min',\n    category: 'Comparisons',","    date: '2026-12-08',\n    updated: '2027-01-02',\n    readTime: '6 min',\n    category: 'Comparisons',",1),
("bitespeed-pricing-india-v2.","bitespeed-pricing-india-v3.",2),
("'Bitespeed pricing in India: reported $250 to $500 a month and a 1-year lock-in, beside a woman in a navy blazer'","'Bitespeed pricing in India: paid plans from ₹23,360 a month and a 1-year lock-in, beside a woman in a navy blazer'",1),
("<p>Bitespeed does not publish its prices. Competing vendors report <strong>$250 to $500 a month</strong>, about <strong>₹23,182 to ₹46,365</strong>, with WhatsApp messages on top. Its public terms also set a <strong>1-year lock-in</strong>. Checked 8 December 2026.</p>",
 "<p>Bitespeed costs <strong>₹23,359.66 a month</strong> for WhatsApp Insta Pro and <strong>₹32,741.05 a month</strong> for Omnichannel on its Shopify listing. Both have a 14-day free trial, and a free plan sits below them. Usage charges come on top, and its public terms set a <strong>1-year lock-in</strong>. Checked 2 January 2027.</p>",1),
("<p>Plan for roughly ₹23,000 to ₹46,000 a month before message charges, and treat that range as an estimate. Every public figure comes from another company. Bitespeed’s own pages show none.</p>",
 "<p>Bitespeed’s paid plans cost ₹23,359.66 and ₹32,741.05 a month before message charges, which is about $249 and $349. Bitespeed shows these prices on its Shopify listing only. Its own pricing link still opens a demo form.</p>",1),
("<td>Free to install, extra charges not listed</td><td>Yes</td>","<td>Free plan, then ₹23,359.66 and ₹32,741.05 a month</td><td>Yes</td>",1),
("<p>On 8 December 2026, Google’s AI answer gave this range as ₹21,000 to ₹42,000. That conversion is out of date: at the current rate, $500 is ₹46,365.</p>",
 "<p>Older articles still repeat the $250 to $500 range. Use the Shopify listing when you compare, because it is the only one of these sources that shows Bitespeed’s own price.</p>",1),
("""<p class="mkt-blog-footnote">All pages checked 8 December 2026. Rupee figures use the <a href="https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html" target="_blank" rel="noopener noreferrer">ECB reference rate</a> for 7 December, ₹92.73 a dollar.</p>""",
 """<p class="mkt-blog-footnote">Bitespeed’s own pages checked 2 January 2027, the other four on 8 December 2026. The dollar figures are our estimate at ₹93.81 a dollar, the rate behind Shopify’s rupee prices that day.</p>""",1),
("<p>Bitespeed names three plans on an older <a","<p>Bitespeed’s Shopify listing has a free plan and two paid plans. The biggest step is from free to ₹23,359.66 a month:</p>\nTABLEHERE\n<p class=\"mkt-blog-footnote\">Source: "+SH+"Bitespeed on the Shopify App Store</a>, checked 2 January 2027. The listing does not say whether GST is included.</p>\n<p>Bitespeed also names three different plans on an older <a",1),
("<p class=\"mkt-blog-footnote\">Bitespeed’s international pricing page, captured 8 December 2026.</p>\n","<p class=\"mkt-blog-footnote\">Bitespeed’s international pricing page, captured 8 December 2026. It looked the same on 2 January 2027.</p>\n",1),
("<p>The page’s footer says 2025 and it does not mention AI voice calls, which Bitespeed now leads with. Confirm the current plan names on your call.</p>",
 "<p>That page’s footer says 2025 and it does not mention AI voice calls, which Bitespeed now leads with. Go by the Shopify listing, and ask which plan includes the calls.</p>",1),
("<p>At the reported $250 a month, a full year comes to $3,000, or about ₹2.78 lakh before messages.","<p>At ₹23,359.66 a month, a full year comes to about ₹2.80 lakh before messages.",1),
("Source: Bitespeed’s Terms and Conditions, checked 8 December 2026.","Source: Bitespeed’s Terms and Conditions, checked 2 January 2027.",1),
("<p>A store with 500 orders a month could pay about ₹32,216 on Bitespeed’s lowest reported plan, including Meta’s message fees. This estimate assumes Bitespeed adds nothing to Meta’s rates, which it does not confirm.</p>",
 "<p>A store with 500 orders a month could pay about ₹32,394 on Bitespeed’s WhatsApp Insta Pro plan, including Meta’s message fees. This estimate assumes that Bitespeed adds nothing to Meta’s rates and that its listed price is before GST. It confirms neither.</p>",1),
("<tr><td>Bitespeed plan, at the reported $250</td><td>₹23,182</td><td>₹23,182</td><td>₹23,182</td></tr>","<tr><td>Bitespeed WhatsApp Insta Pro</td><td>₹23,360</td><td>₹23,360</td><td>₹23,360</td></tr>",1),
("<td><strong>₹24,943</strong></td><td><strong>₹32,216</strong></td><td><strong>₹50,513</strong></td>","<td><strong>₹25,121</strong></td><td><strong>₹32,394</strong></td><td><strong>₹50,691</strong></td>",1),
("and its dearer plans add more channels.","and its dearer plan adds more channels.",1),
("<li>What is the plan fee in rupees, and does it include GST?</li>","<li>Is the plan price on your Shopify listing before or after GST?</li>",1),
("<li>Does the 1-year lock-in apply to me, and can I leave after a 1-month trial?</li>","<li>Does the 1-year lock-in apply to me, and can I leave after the 14-day trial?</li>",1),
("The answers turn a sales quote into a number you can compare.","The answers turn a listed price into a bill you can compare.",1),
("Bitespeed is rated 4.4 from 410 reviews on the Shopify App Store (re-read 20 December 2026).","Bitespeed is rated 4.4 from 409 reviews on the Shopify App Store (checked 2 January 2027).",1),
("<p>A fixed-price app fits better when you run WhatsApp first, ship mostly COD and want to see the bill before a call.","<p>TopEdge AI fits better when you run WhatsApp first, ship mostly COD and want the message rate in writing before a call.",1),
("<strong>Want a price without a demo?</strong>","<strong>Want to try it on your own orders?</strong>",1),
# alternative post
("TopEdge AI is the closest fit that publishes a price: ₹1,999 a month including GST, or $19 on the Shopify App Store, with COD confirmation on every plan. It does","TopEdge AI is the closest fit: ₹1,999 a month including GST, or $19 on the Shopify App Store, with COD confirmation on every plan. It does",1),
("'Bitespeed does not publish a price: on 20 December 2026 bitespeed.co/pricing redirected to a demo request form. Pages from two competing vendors quote about $250 a month for its WhatsApp plan and up to about $500 for the full stack, but Bitespeed confirms neither figure, so ask for a written quote.'",
 "'Bitespeed costs ₹23,359.66 a month for WhatsApp Insta Pro and ₹32,741.05 for Omnichannel on its Shopify listing, each with a 14-day free trial (checked 2 January 2027). A free plan is listed too. No per-message rate is shown, so ask for that in writing.'",1),
("rated 4.4 from 410 reviews on 20 December 2026, and free to install with additional charges it does not list.'","rated 4.4 from 409 reviews on 2 January 2027. It shows a free plan and two paid plans, at ₹23,359.66 and ₹32,741.05 a month.'",1),
("'Bitespeed alternative for Shopify India, read 20 Dec 2026: Bitespeed publishes no price, so here are four apps that do, from ₹1,999 or $19 a month.'",
 "'Bitespeed alternative for Shopify India, checked 2 Jan 2027: Bitespeed’s paid plans start at ₹23,360 a month. Four apps that start lower, from ₹1,999 or $19.'",1),
("'Bitespeed publishes no price: on 20 December 2026 bitespeed.co/pricing redirected to a demo request form.'","'Bitespeed’s Shopify listing shows a free plan, then ₹23,360 a month for WhatsApp Insta Pro and ₹32,741 for Omnichannel, each with a 14-day trial.'",1),
("'Pages from two competing vendors put its WhatsApp plan near $250 a month. Bitespeed confirms none of it, so get a written quote.'","'Bitespeed publishes no per-message rate, and its own website still sends you to a demo form, so get the rate in writing.'",1),
("    slug: 'bitespeed-alternative-shopify-india',\n    date: '2026-10-08',\n    updated: '2026-12-20',","    slug: 'bitespeed-alternative-shopify-india',\n    date: '2026-10-08',\n    updated: '2027-01-02',",1),
("across WhatsApp, AI voice, email and SMS, priced after a sales demo.'","across WhatsApp, AI voice, email and SMS, with a free plan and paid plans from about ₹23,360 a month.'",1),
("<p><strong>Bitespeed publishes no price.</strong> On 20 December 2026 bitespeed.co/pricing redirected to a demo request form, so every comparison starts with a sales call. If you want a price you can read first, TopEdge AI (our own app) is ₹1,999 a month",
 "<p><strong>Bitespeed’s paid plans start at ₹23,359.66 a month</strong> on its Shopify listing (checked 2 January 2027). For an Indian store that runs WhatsApp first and ships mostly COD, TopEdge AI (our own app) costs less: ₹1,999 a month",1),
("<p>Most people searching for a <strong>Bitespeed alternative</strong> hit the same wall: there is no price to compare against. This guide lists the tools that do publish one, checked 20 December 2026, and says plainly where Bitespeed is still the better buy.",
 "<p>A <strong>Bitespeed alternative</strong> makes sense when its first paid plan costs more than the work you need done. This guide lists four tools with a lower entry price, and says plainly where Bitespeed is still the better buy.",1),
("TopEdge AI is the closest fit that publishes a price. The other three","TopEdge AI is the closest fit. The other three",1),
("<li><strong>No price before a sales call.</strong> <a href=\"https://www.bitespeed.co/pricing\" target=\"_blank\" rel=\"noopener noreferrer\">bitespeed.co/pricing</a> redirects to a demo request page titled “Book a Demo” (read 20 December 2026). A founder who wants to model the bill first cannot.</li>",
 "<li><strong>A big step from free to paid.</strong> Bitespeed’s Shopify listing goes from a free plan to ₹23,359.66 a month. A founder who starts at <a href=\"https://www.bitespeed.co/pricing\" target=\"_blank\" rel=\"noopener noreferrer\">bitespeed.co/pricing</a> sees no price at all, because it still opens a demo request page (checked 2 January 2027).</li>",1),
("<p>Bitespeed does not publish a price. Competing vendors report $250 to $500 a month, which Bitespeed does not confirm. Our <a href=\"/blog/bitespeed-pricing-india\">Bitespeed pricing guide</a> lists every public figure, the 1-year lock-in in its terms and what to ask for in writing.</p>",
 "<p>Bitespeed costs ₹23,359.66 a month for WhatsApp Insta Pro and ₹32,741.05 a month for Omnichannel, with a free plan below them. Our <a href=\"/blog/bitespeed-pricing-india\">Bitespeed pricing guide</a> covers what each plan includes, the 1-year lock-in in its terms and what to ask for in writing.</p>",1),
("<tr><td>Bitespeed</td><td>Not published</td><td>Not published</td><td>Not published</td><td>COD confirmation by AI voice call","<tr><td>Bitespeed</td><td>Free plan, then ₹23,359.66 a month (checked 2 January 2027)</td><td>USD or INR through Shopify</td><td>Not published</td><td>COD confirmation by AI voice call",1),
("<td>No published price</td>","<td>₹23,359.66 a month</td>",3),
("<p>For scale only: the $250 a month that other vendors quote for Bitespeed’s WhatsApp plan is $3,000 a year before any AI add-on, and ChatMitra converts it to about ₹21,480 a month. That is an estimate from a competitor, so price your own quote against the TopEdge AI row for your volume, not against it.</p>",
 "<p>The Bitespeed column shows WhatsApp Insta Pro, its first paid plan, and comes to about ₹2.80 lakh over 12 months. Its listing does not tie plans to order volume or say whether GST is included. TopEdge AI’s rupee prices include GST.</p>",1),
("Bitespeed’s breadth is worth paying for. Get the quote and stay.</p>","Bitespeed’s breadth is worth paying for, so stay.</p>",1),
("Bitespeed is rated 4.4 from 410 reviews on the Shopify App Store. TopEdge AI had none counted on 20 December 2026.","Bitespeed is rated 4.4 from 409 reviews on the Shopify App Store. TopEdge AI had none counted on 2 January 2027.",1),
("when you want a price you can read before you talk to anyone, when you run","when you want a plan from ₹1,999 a month, when you run",1),
# cart app post
("    slug: 'best-shopify-app-for-abandoned-cart-recovery-india',\n    date: '2026-10-30',\n    updated: '2027-01-01',","    slug: 'best-shopify-app-for-abandoned-cart-recovery-india',\n    date: '2026-10-30',\n    updated: '2027-01-02',",1),
("<tr><td><strong>BiteSpeed</strong></td><td>Not published</td><td>Not published</td><td>Not published</td></tr>","<tr><td><strong>BiteSpeed</strong></td><td>Free plan, then ₹23,359.66/mo</td><td>USD or INR</td><td>Not published</td></tr>",1),
("<td>Free to install, prices not published</td>","<td>Free plan; 14-day trial on paid plans</td>",1),
("<p><strong>Skip if:</strong> you want a published price before a sales call.</p>","<p><strong>Skip if:</strong> you want a low first paid plan or a published message rate.</p>",1),
("<p><strong>Price:</strong> not published. Its Shopify listing reads “Free to install. Additional charges may apply.” and is rated 4.4 from 411 reviews (re-read 22 December 2026).</p>",
 "<p><strong>Price:</strong> a free plan, then ₹23,359.66 a month (WhatsApp Insta Pro) or ₹32,741.05 (Omnichannel), each with a 14-day trial. Rated 4.4 from 409 reviews on its Shopify listing (checked 2 January 2027).</p>",1),
("<p><strong>The pricing problem is the first thing you will hit.</strong> BiteSpeed publishes no prices at all. <a href=\"https://www.bitespeed.co/pricing\" target=\"_blank\" rel=\"noopener noreferrer\">Requesting their pricing page</a> returned a redirect straight to a demo request form on 22 December 2026, so there is no plan, tier or per-message rate you can read before you talk to sales. You cannot put BiteSpeed in a spreadsheet next to Interakt from $21 and WATI from ₹2,699 until someone quotes you, and a quote is negotiated per account, which means the number you get is not the number your neighbour got. The public figures are in our",
 "<p><strong>The step from free to paid is the first thing you will hit.</strong> The free plan lists abandoned cart recovery, and the next plan up is ₹23,359.66 a month, against Interakt from $21 and WATI from ₹2,699. No per-message rate is shown, and <a href=\"https://www.bitespeed.co/pricing\" target=\"_blank\" rel=\"noopener noreferrer\">its own pricing page</a> still redirects to a demo request form. What each plan includes is in our",1),
("And ask which tier carries recovery, because on a campaign-priced platform the automation you actually want is frequently a step above the plan you were quoted.</p>","And ask what recovery on the free plan leaves out, because the listing puts customer segmentation, send-time optimisation and AI chatbots on the paid plans.</p>",1),
("you are buying the secondary feature of a broadcast product and paying an unpublished price for it.","you are buying the secondary feature of a broadcast product, and its message rate is not published.",1),
]
T="""<div class="mkt-blog-table-wrap">
<table>
<thead><tr><th>Bitespeed plan</th><th>What the listing includes</th><th>Price a month</th></tr></thead>
<tbody>
<tr><td><strong>Free</strong></td><td>Chat button, AI voice agent, cart recovery, broadcasts, support inbox, popup and spin wheel</td><td>₹0</td></tr>
<tr><td><strong>WhatsApp Insta Pro</strong></td><td>Adds upsell journeys, green tick, omnichannel inbox, RFM segments, AI chatbots, white glove onboarding</td><td>₹23,359.66</td></tr>
<tr><td><strong>Omnichannel</strong></td><td>Adds email and SMS broadcasts, 25,000 free emails a month, push, inbound and outbound calling, an account manager</td><td>₹32,741.05</td></tr>
</tbody>
</table>
</div>"""
p4='src/data/blogPostsQ4.ts'; s4,b4=run(p4,q4)
s4=s4.replace('TABLEHERE',T)
# drop the old plan table (prices others report)
a=s4.find('<div class="mkt-blog-table-wrap">\n<table>\n<thead><tr><th>Bitespeed plan</th><th>What the page lists</th><th>Price others report</th></tr></thead>')
e=s4.find('</table>\n</div>\n',a); assert a>0 and e-a<1500; s4=s4[:a]+s4[e+len('</table>\n</div>\n'):]
p='src/data/blogPosts.ts'
bp=[
("description: 'Publishes no price. Its pricing page redirects to a demo request, so the figure is negotiated per account.'","description: 'WhatsApp, email, SMS and AI calls from one vendor. A free plan, then ₹23,359.66 a month on the Shopify App Store.'",1),
("<tr><td>10</td><td>Bitespeed</td><td>A sales-led quote</td><td>Not published</td><td>-</td><td>-</td></tr>","<tr><td>10</td><td>Bitespeed</td><td>WhatsApp, email, SMS and calls from one vendor</td><td>Free plan, then ₹23,359.66/mo</td><td>-</td><td>COD verification listed</td></tr>",1),
("<p><strong>Price:</strong> Not published. bitespeed.co/pricing redirected to a demo request form on 24 November 2026 and again on 18 December 2026. The App Store listing shows free to install.</p>",
 "<p><strong>Price:</strong> Free plan, then ₹23,359.66 a month (WhatsApp Insta Pro) or ₹32,741.05 (Omnichannel) on the Shopify App Store, each with a 14-day free trial (checked 2 January 2027).</p>",1),
("<p><strong>Rating:</strong> 4.4 from 409 reviews on the Shopify App Store, 371 of them five-star (re-read 18 December 2026).</p>","<p><strong>Rating:</strong> 4.4 from 409 reviews on the Shopify App Store, 371 of them five-star (checked 2 January 2027).</p>",1),
("<p><strong>Best for:</strong> larger brands with a buyer who would rather negotiate a bundle than read a rate card.</p>","<p><strong>Best for:</strong> larger brands that want WhatsApp, email, SMS and calls in one bundle, with onboarding included.</p>",1),
("<p><strong>Skip if:</strong> you want to compare before you talk. There is no plan, tier or per-message rate a buyer can read without speaking to sales.</p>","<p><strong>Skip if:</strong> you need a low first paid plan. The next step after free is ₹23,359.66 a month, and no per-message rate is published.</p>",1),
("<p>There is nothing to compare before you speak to sales, so the figure you get is negotiated per account. Get the quote in writing with the recovery tier named, and ask what is added to Meta's rate as a number, not a yes or no.","<p>The plan prices are on its Shopify listing, while bitespeed.co/pricing still opens a demo request form. Ask what is added to Meta's rate as a number, not a yes or no, and get it in writing.",1),
("Getgabs, Zoko and WATI pricing and the Bitespeed pricing redirect re-read 18 December 2026;","Getgabs, Zoko and WATI pricing re-read 18 December 2026; Bitespeed's and Interakt's listings re-read 2 January 2027;",1),
("from 8 reviews (checked 18 December 2026) and 5.0 out of 5","from 9 reviews and 5.0 out of 5",1),
("from 8 reviews (checked 17 December 2026). The App Store listing joined","from 8 reviews (both checked 2 January 2027). The App Store listing joined",1),
("<p><strong>Rating:</strong> 4.3 from 246 reviews on the Shopify App Store, 174 five-star and 48 one-star (re-read 18 December 2026).</p>","<p><strong>Rating:</strong> 4.3 from 248 reviews on the Shopify App Store (checked 2 January 2027).</p>",1),
("    slug: 'best-whatsapp-apps-for-shopify',\n    date: '2026-09-22',\n    updated: '2026-12-24',","    slug: 'best-whatsapp-apps-for-shopify',\n    date: '2026-09-22',\n    updated: '2027-01-02',",1),
("BiteSpeed publishes nothing at all, because its pricing page redirects to a demo form; our <a href=\"/blog/bitespeed-pricing-india\">Bitespeed pricing notes</a> list what to ask for in the quote.","BiteSpeed shows plan prices on its Shopify listing but no per-message rate (checked 2 January 2027); our <a href=\"/blog/bitespeed-pricing-india\">Bitespeed pricing notes</a> list what to ask for.",1),
("    date: '2026-09-20',\n    updated: '2026-12-25',","    date: '2026-09-20',\n    updated: '2027-01-02',",1),
]
s,b=run(p,bp)
if b4 or b: sys.exit('nothing written')
assert '—' not in ''.join(x[1] for x in q4+bp)+T
open(p4,'w',encoding='utf8').write(s4); open(p,'w',encoding='utf8').write(s); print('written')
