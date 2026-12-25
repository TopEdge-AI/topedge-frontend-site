# Review: the 38 docs pages, rewritten (25 December 2026)

Owner request in chat, 25 December: new screenshots with marks, simpler words and steps, full width, and the same text in the dashboard's help window. No page was added or removed and no address changed. Every page's text really changed, so all 38 carry 25 December as their updated date.

- What only we can say: 77 new screenshots of the current dashboard, taken on a sample store (no real customer in them), and steps followed in the product itself.
- Checked against: the dashboard page docs in the internal docs repo, and the running dashboard.
- Numbers: `fact-check.mjs` over all 38 built pages found 0 untraced. Meta's India rates (₹0.8631, ₹0.1150) match the reading of 24 December in `sources.ts`.
- Removed because the product no longer shows them: manual WhatsApp credentials, exit conditions, the old rules engine, team performance, delivery and RTO tables.
- The claude-seo plugin was not available in the session, so its audits did not run. The repo's own checks did (see the end).

**Please read at least:** quickstart, connect-whatsapp, abandoned-cart-recovery, cod-confirmation, conversation-pricing, limits-and-quotas, settings-billing.

Signed: _waiting_

## Titles, descriptions, H1 and questions as they will ship

### https://topedgeai.com/docs
- title, description and H1 unchanged
- FAQ: Do I need the WhatsApp Business app to use TopEdge AI?; Can I use TopEdge AI without Shopify?; How long does setup take?

### https://topedgeai.com/docs/quickstart
- description: "Go live with TopEdge AI in about 30 minutes: connect Shopify and WhatsApp, approve an order template, publish one journey and send yourself a test message." → **"Go live with TopEdge AI in about 30 minutes: connect Shopify and WhatsApp, get one order template approved, publish a journey and send yourself a test."**
- FAQ: Why has my test WhatsApp message not arrived?; Can I test without placing a real order?; Do I need a new phone number for WhatsApp?

### https://topedgeai.com/docs/connect-whatsapp
- description: "Connect your WhatsApp Business Account to TopEdge AI: embedded Meta signup, the messages webhook, permanent access tokens and fixing a dropped channel." → **"Connect your WhatsApp Business number to TopEdge AI: sign in with Meta, keep using the app on the same number, test it, and fix a dropped connection."**
- FAQ: Why is my WhatsApp inbox empty even though the channel is connected?; Can I keep using the WhatsApp Business app on the same number?; Will I lose my old chats?

### https://topedgeai.com/docs/connect-shopify
- description: "Install the TopEdge AI Shopify app, understand the permissions it asks for, verify that orders sync, and fix a store stuck on Reconnect." → **"Install the TopEdge AI Shopify app, see what each permission is for, check that orders and products come in, and fix a store that asks to reconnect."**
- FAQ: Does TopEdge AI edit my Shopify theme?; Why does Shopify ask me to reconnect?; Can I connect more than one Shopify store?

### https://topedgeai.com/docs/go-live-checklist
- title, description and H1 unchanged
- FAQ: What is the most common reason a WhatsApp automation does not send?; Do order confirmations need marketing consent?

### https://topedgeai.com/docs/guides/abandoned-cart-recovery
- description: "Turn on WhatsApp abandoned cart recovery for your Shopify store: check carts arrive with a phone number, approve three templates and publish the journey." → **"Turn on WhatsApp abandoned cart recovery for your Shopify store: check that carts arrive with a phone number, get three templates approved and publish."**
- FAQ: How soon should the first abandoned cart message go out?; Why is my abandoned cart missing a phone number?; How many cart recovery messages should I send?; Should I offer a discount in the first message?

### https://topedgeai.com/docs/guides/cod-confirmation
- description: "Confirm cash-on-delivery orders on WhatsApp with button replies, cancel unconfirmed ones, and offer a prepaid switch to cut return-to-origin losses." → **"Confirm cash on delivery orders on WhatsApp with one tap, hold the order until they answer, cancel the ones nobody wants and offer online payment."**
- FAQ: Does WhatsApp COD confirmation actually reduce RTO?; When should the COD confirmation message be sent?; What should I do when a customer never confirms?; Do I need a separate template for COD confirmation?

### https://topedgeai.com/docs/guides/order-status-updates
- description: "Automate order confirmed, shipped, out for delivery and delivered messages on WhatsApp, and understand which Shopify event maps to which journey trigger." → **"Send order confirmed, shipped, out for delivery and delivered messages on WhatsApp by themselves, and see which Shopify event starts which journey."**
- FAQ: Which trigger should I use for a Shopify order confirmation?; Do order updates need marketing consent?; What if Shopify misses telling TopEdge AI about an order?

### https://topedgeai.com/docs/guides/build-your-first-flow
- description: "Build and publish a WhatsApp bot menu that answers order, shipping and returns questions, and hands over to a human agent when it cannot help." → **"Build a WhatsApp menu that answers order, return and product questions, passes the hard ones to your team, and goes live after a test on your phone."**
- FAQ: What is the difference between a flow and a journey?; Can I have more than one flow live?; Do I need to know how to code?

### https://topedgeai.com/docs/guides/whatsapp-broadcast
- description: "Send a promotional WhatsApp broadcast to a consented segment: pick the audience, use an approved Marketing template, pass preflight, and read the results." → **"Send a WhatsApp broadcast to customers who agreed to it: choose the group, pick an approved Marketing template, check the cost, send it and read the results."**
- FAQ: How many people can I send a WhatsApp broadcast to?; Can I send a broadcast to a phone list I bought?; Can a broadcast use an order update template?

### https://topedgeai.com/docs/guides/shared-inbox-handover
- description: "Work a shared WhatsApp inbox: take a conversation over from the bot, reply inside and outside the 24-hour window, assign to a teammate and release it back." → **"Answer customers from one WhatsApp inbox: take a chat over from the bot, reply inside the 24-hour window, assign it to a teammate and hand it back."**
- FAQ: Can several people use one WhatsApp number?; Does the bot come back on its own after I reply?; Can I still answer from my phone?

### https://topedgeai.com/docs/guides/website-opt-in
- description: "Add a popup, spin wheel or WhatsApp widget to your Shopify store, write consent wording that holds up, and confirm leads land in Audience." → **"Add a popup, spin wheel or WhatsApp button to your Shopify store, word the permission clearly, switch it on in your theme and see new contacts arrive."**
- FAQ: How do I collect WhatsApp opt-in on Shopify?; What should the consent text say?; Does the popup slow down my store?

### https://topedgeai.com/docs/guides/train-your-ai-brain
- description: "Add your own AI key, load store knowledge, train intents on real customer phrases, and test confidence before letting the AI reply to customers." → **"Teach the WhatsApp AI about your store: add your own AI key, let it read your website, add policies and saved answers, then test it before it replies."**
- FAQ: Do I need my own AI key?; Will the AI make things up?; Which languages can it answer in?

### https://topedgeai.com/docs/guides/warranty-registration
- title: "Run digital warranty registration on WhatsApp" → **"Set up digital warranty for a Shopify store"**
- description: "Set up warranty batches, share a mobile registration portal with WhatsApp OTP, and move claims through approved, shipped or rejected with auto updates." → **"Give every order a digital warranty: choose the products and months once, new orders get cover on their own, and customers get a WhatsApp confirmation."**
- h1: "How to set up warranty registration" → **"How to set up product warranty"**
- FAQ: Do customers have to register their product?; Can different products have different warranty lengths?

### https://topedgeai.com/docs/guides/segment-your-customers
- description: "Build dynamic customer segments from order history, spend, tags and consent, then launch a WhatsApp or email campaign straight from the segment." → **"Build a customer group from orders, spending, tags and permission, watch the count as you add rules, and send a WhatsApp or email campaign to it."**
- FAQ: Are TopEdge AI segments dynamic or a fixed list?; Why does my segment match zero customers?

### https://topedgeai.com/docs/reference/journeys
- description: "Complete reference for TopEdge AI Journeys, every trigger type, trigger filter, node type, wait behaviour, publishing rule and revenue attribution window." → **"Everything on the Journeys page: ready-made journeys, triggers, conditions, every step you can add, how to publish, and how sales are credited."**
- FAQ: Why is my published journey not sending?; Do conditions combine with AND or OR?; How is revenue credited to a journey?

### https://topedgeai.com/docs/reference/flow-builder
- description: "Reference for Flow Builder, the canvas, every node type, the simulator, publish validation, and how a published flow handles inbound WhatsApp messages." → **"Everything in Flow Builder: the flow list, the canvas, each step you can add, testing a flow, fixing issues, and what happens when you publish one."**
- FAQ: How many flows can be live at once?; Why will my flow not publish?

### https://topedgeai.com/docs/reference/live-chat
- description: "Reference for the TopEdge AI shared WhatsApp inbox, conversation list, composer rules, agent takeover, assignment, customer context and inbox filters." → **"Everything on the Chats page: the conversation list, the customer panel, what you can send, taking over from the bot, and finding a chat with filters."**
- FAQ: Why can I not type a message?; Does Reply myself stop the bot everywhere?

### https://topedgeai.com/docs/reference/orders
- description: "Reference for the Orders screen, syncing from Shopify, changing status, reading per-order WhatsApp activity, and understanding skip reasons." → **"Everything on the Orders page: bringing orders in from Shopify, finding one, changing its status, and seeing which WhatsApp messages were sent for it."**
- FAQ: Why does an order say no message was sent?; Does changing a status here update Shopify?; What does an order count towards?

### https://topedgeai.com/docs/reference/audience-crm
- description: "Reference for Audience, the customer table, Customer 360, dynamic segment conditions, lead scoring, consent records and bulk actions." → **"All customers, customer groups and scoring: who your customers are, what they bought, whether you may message them, importing contacts and groups."**
- h1: "Audience" → **"Customers and groups"**
- FAQ: How do I prove a customer opted in?; Why is a customer missing from my list?; What happens when someone replies STOP?

### https://topedgeai.com/docs/reference/campaigns
- description: "Reference for Campaigns: audience sources, template selection, preflight checks, batching and pacing, scheduling, and delivery metrics per campaign." → **"Everything on the Campaigns page: choosing who gets a message, the template and its blanks, cost and checks, sending and scheduling, and the results."**
- FAQ: Why can I not pick a Utility template for a campaign?; What happens if I reach my plan limit during a campaign?; Can I stop a campaign that is already sending?

### https://topedgeai.com/docs/reference/email
- description: "Reference for the TopEdge AI email channel, connecting Gmail, the template studio, merge variables, and sending email alongside WhatsApp in journeys." → **"Send email from your own Gmail address: connect it, write and design templates, send to one person or a group, read replies and see what was opened."**
- FAQ: Do I need to verify a domain to send email?; Can I send the same message on WhatsApp and email?; Why did my email stop sending?

### https://topedgeai.com/docs/reference/meta-manager
- description: "Reference for Meta Manager: creating WhatsApp templates, journey blueprints, submitting for approval, syncing from Meta, the product catalog and QR codes." → **"WhatsApp templates and QR codes: create a message, use ready-made sets, see what Meta approved or rejected, and print a QR code that opens a chat."**
- FAQ: Where did the templates I made in Meta go?; Do I need a template to reply to a customer?; Can I change a QR code after printing it?

### https://topedgeai.com/docs/reference/opt-in-tools
- description: "Reference for opt-in tools: popup, spin wheel, mystery discount and WhatsApp widget, their display rules, publishing, app embed install and reports." → **"Everything on the Opt-in tools page: the five types, the editor, when a tool shows, A/B tests, the performance report and switching it on in Shopify."**
- FAQ: Why is my popup not showing on my store?; Can I ask for an email instead of a phone number?; Does the discount code work by itself?

### https://topedgeai.com/docs/reference/ai-brain
- description: "Reference for the AI brain: your own Gemini or OpenAI key, store knowledge, bot persona, intent training, intent actions and the confidence test tool." → **"The AI & API key page and intents: your own Gemini or OpenAI key, what the AI knows, how it talks, what it costs, and what happens for each question."**
- FAQ: How much does the AI cost?; Can I use the bot without an AI key?; Is my key safe?

### https://topedgeai.com/docs/reference/chat-rules
- title: "Chat rules reference: routing and escalation" → **"Who answers a WhatsApp chat: bot, AI or team"**
- description: "Reference for Automation Hub, routing conversations to agents, escalation conditions, and the smart rules engine where it is enabled on your workspace." → **"How TopEdge AI decides who answers a WhatsApp chat: your flow, the AI or a person, how a chat reaches your team, and how to assign it to a teammate."**
- h1: "Chat rules and routing" → **"Who answers a chat"**
- FAQ: How do I send a WhatsApp conversation to a specific agent?; How is my team told that someone is waiting?

### https://topedgeai.com/docs/reference/analytics
- title: "Analytics reference: revenue, team, delivery" → **"Analytics and product reports for Shopify stores"**
- description: "Reference for Insights, revenue and recovery analytics, team performance, delivery and RTO reporting, and how attribution windows change the numbers." → **"What each number in TopEdge AI Analytics and Product insights means, how WhatsApp sales are credited, and why your totals can differ from Shopify."**
- FAQ: Why does TopEdge AI show different revenue than Shopify?; How far back can I look?

### https://topedgeai.com/docs/reference/store-growth
- description: "Reference for website tracking, the abandoned carts list, product insights, stock, and how to connect a third-party checkout to TopEdge AI." → **"Abandoned carts and website tracking: what each number means, who left what in their cart, live visitors on a map, and how to connect a checkout app."**
- FAQ: Why are my abandoned carts missing phone numbers?; Does website tracking slow down my store?; Does it follow shoppers who say no to cookies?

### https://topedgeai.com/docs/reference/commerce
- title: "Shopify suite: products, profit and discount codes" → **"Products, stock, profit and discount codes"**
- description: "Reference for the commerce hub, product catalogue sync, store economics with cost of goods and RTO, and Shopify discount codes used in automations." → **"The Shopify suite in TopEdge AI: products and stock, ordering from suppliers on WhatsApp, real profit after costs and returns, and discount codes."**
- FAQ: Why do my products not appear?; Can I change prices in TopEdge AI?; Is GST taken out of my profit?

### https://topedgeai.com/docs/reference/warranty-hub
- title: "Warranty hub reference: batches and claims" → **"Warranty page: records, batches and status"**
- description: "Reference for the warranty hub, product batches and coverage rules, the public registration portal with WhatsApp OTP, and the claim status workflow." → **"Everything on the Warranty page: each customer’s cover and end date, product batches, orders without a warranty, adding one by hand, and what a status means."**
- FAQ: Do customers get told about their warranty?; What happens to the warranty if an order is refunded?

### https://topedgeai.com/docs/reference/settings-billing
- description: "Reference for Settings, workspace and brand identity, channel connections, team access, account security, GST invoices and changing your plan or cycle." → **"Settings in TopEdge AI: your brand, alert contacts, sending limits, team access, connections, your plan and usage, GST invoices and how to cancel."**
- FAQ: How do I give a teammate access?; Can I get a GST invoice?; What happens when my trial ends?

### https://topedgeai.com/docs/platform/whatsapp-service-window
- title, description and H1 unchanged
- FAQ: What is the WhatsApp 24-hour rule?; Does sending a template restart the 24 hours?; Can I send a photo after 24 hours?

### https://topedgeai.com/docs/platform/message-templates
- title, description and H1 unchanged
- FAQ: What is the difference between Utility and Marketing templates?; Why does Meta keep rejecting my template?; Can an approved template stop working?

### https://topedgeai.com/docs/platform/conversation-pricing
- title, description and H1 unchanged
- FAQ: Does TopEdge AI add a markup to Meta’s charges?; Why do I get two bills?; What is the cheapest way to cut messaging costs?

### https://topedgeai.com/docs/platform/limits-and-quotas
- title, description and H1 unchanged
- FAQ: How many WhatsApp messages can I send a day?; What happens when I reach my plan limit?; How do I raise my WhatsApp limit?

### https://topedgeai.com/docs/troubleshooting
- title, description and H1 unchanged
- FAQ: Why is my WhatsApp automation not sending messages?; Why is my WhatsApp inbox empty?; Who do I contact for help with TopEdge AI?

### https://topedgeai.com/docs/guides/turn-journeys-on-off
- description: "How to publish a journey in TopEdge AI so it starts sending, check that it is live, stop it with the Live switch, and edit a journey that is running." → **"How to turn a WhatsApp journey on or off in TopEdge AI: publish it once, then use the Live switch to stop it and start it again. What drafts do."**
- FAQ: Does turning a journey off delete it?; Why does my journey say pending changes?; Can I test a journey before it goes live?

### https://topedgeai.com/docs/guides/create-whatsapp-template
- title, description and H1 unchanged
- FAQ: How long does Meta take to approve a template?; Why was my template rejected?; Can I edit a template after it is approved?
