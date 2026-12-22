import type { DitherTone } from '../components/effects/DitherCanvas';
import type { ProductPageId } from './productPages';

/**
 * Sample chats for the phone section. One illustrative store (Urban Thread) and one shopper,
 * the same cast as the films. What each chat shows must be something the feature page already says.
 */
export type ChatBeat =
  | {
      from: 'shop';
      photo?: boolean;
      title?: string;
      text: string;
      buttons?: { label: string; link?: boolean }[];
      /** A teammate, not the bot, wrote this. */
      agent?: string;
    }
  | { from: 'shopper'; text: string; /** Which button of the message above was tapped. */ taps?: number }
  | { from: 'note'; text: string };

export type PhoneScenario = {
  id: string;
  pill: string;
  lead: string;
  body: string;
  time: string;
  chat: ChatBeat[];
};

const SCENARIOS = {
  cart: {
    pill: 'Cart recovery',
    lead: 'She left at payment. The reminder brings her exact cart.',
    body: 'Live line items and a checkout link, sent after the wait you set. Three steps, and they stop once she orders.',
    time: '8:09',
    chat: [
      { from: 'shop', photo: true, title: 'Your cart is saved, Priya', text: 'Sky Linen Shirt, M for ₹2,419. We kept your size for you.', buttons: [{ label: 'Complete checkout', link: true }] },
      { from: 'shopper', text: 'COD milega?' },
      { from: 'shop', text: 'Yes, cash on delivery works in Pune. Pick it on the last step.' },
      { from: 'shopper', text: 'Done, ordered. Thank you' },
    ],
  },
  orderConfirmed: {
    pill: 'Order confirmed',
    lead: 'The receipt lands where she already is.',
    body: 'An order in Shopify starts the message, so nobody on your team has to send it.',
    time: '8:14',
    chat: [
      { from: 'shop', photo: true, title: 'Order #1042 is confirmed', text: 'Sky Linen Shirt, M. ₹2,419 paid by UPI. We will message you when it ships.', buttons: [{ label: 'View order', link: true }] },
      { from: 'shopper', text: 'Great, thanks' },
    ],
  },
  shipped: {
    pill: 'Shipping update',
    lead: 'Answer the delivery question before she asks it.',
    body: 'Fulfillment in Shopify triggers the update. The shipping journey comes pre-built.',
    time: '11:20',
    chat: [
      { from: 'shop', title: 'Your order is on its way', text: '#1042, Sky Linen Shirt, M. It left our warehouse this morning.', buttons: [{ label: 'Track order', link: true }] },
      { from: 'shopper', text: 'Will it come before Sunday?' },
      { from: 'shop', text: 'Yes, it is due on Saturday.' },
    ],
  },
  codConfirm: {
    pill: 'COD confirmation',
    lead: 'One tap tells you the order is real.',
    body: 'Every new COD order is asked to confirm before it reaches the courier. Included on every plan.',
    time: '6:32',
    chat: [
      { from: 'shop', photo: true, title: 'Please confirm your order', text: '#1042, Sky Linen Shirt, M. ₹2,419, cash on delivery.', buttons: [{ label: 'Confirm order' }, { label: 'Cancel order' }] },
      { from: 'shopper', text: 'Confirm order', taps: 0 },
      { from: 'shop', text: 'Confirmed, Priya. We are packing it now.' },
    ],
  },
  codPrepaid: {
    pill: 'COD to prepaid',
    lead: 'Turn cash at the door into money today.',
    body: 'A WhatsApp payment link, made from a Shopify draft invoice. On the Growth and Scale plans.',
    time: '6:34',
    chat: [
      { from: 'shop', title: 'Pay now, skip the cash', text: '#1042 is confirmed. You can pay ₹2,419 now instead of at delivery.', buttons: [{ label: 'Pay ₹2,419', link: true }, { label: 'Keep COD' }] },
      { from: 'shopper', text: 'Paid by UPI' },
      { from: 'shop', text: 'Received, thank you. Nothing to pay at the door.' },
    ],
  },
  codCancel: {
    pill: 'A clear no',
    lead: 'A no today beats a returned parcel next week.',
    body: 'If she cancels here, it never leaves your warehouse. If she says nothing, your rule decides: follow up, hold or call.',
    time: '6:35',
    chat: [
      { from: 'shop', title: 'Please confirm your order', text: '#1043, Sky Linen Shirt, L. ₹2,419, cash on delivery.', buttons: [{ label: 'Confirm order' }, { label: 'Cancel order' }] },
      { from: 'shopper', text: 'Cancel order', taps: 1 },
      { from: 'shop', text: 'Cancelled. Nothing will ship, and there is nothing to pay.' },
    ],
  },
  newDrop: {
    pill: 'New drop',
    lead: 'Tell the people who already buy linen.',
    body: 'Build the segment from Shopify purchases and on-site intent, then send a Meta-approved template.',
    time: '12:05',
    chat: [
      { from: 'shop', photo: true, title: 'New linen, live today', text: 'Hi Priya, the Sky Linen Shirt is back in M, your size.', buttons: [{ label: 'See the shirt', link: true }, { label: 'Stop promotions' }] },
      { from: 'shopper', text: 'Is it the same fabric as last time?' },
      { from: 'shop', text: 'Yes, the same pure linen. Shall I send the checkout link?' },
    ],
  },
  festiveOffer: {
    pill: 'Festive offer',
    lead: 'Know what the offer earned, not how many got it.',
    body: 'Each campaign shows its attributed Shopify orders, and the cost after Meta fees.',
    time: '10:00',
    chat: [
      { from: 'shop', title: 'A little early for Diwali', text: 'Priya, take 10% off linen till Sunday with DIWALI10.', buttons: [{ label: 'Shop linen', link: true }, { label: 'Copy code' }] },
      { from: 'shopper', text: 'Used it, thanks' },
    ],
  },
  welcomeCode: {
    pill: 'Welcome code',
    lead: 'She takes the coupon. You get a number you may message.',
    body: 'Name, phone, consent, source tool and time land in one WhatsApp-ready list.',
    time: '4:48',
    chat: [
      { from: 'shopper', text: 'Hi, I would like my 10% code' },
      { from: 'shop', photo: true, title: 'Welcome, Priya', text: 'Your code is WELCOME10. It takes 10% off your first order.', buttons: [{ label: 'Copy code' }, { label: 'Shop now', link: true }] },
      { from: 'shopper', text: 'Got it' },
    ],
  },
  chatButton: {
    pill: 'Chat button',
    lead: 'A question on the product page becomes a chat.',
    body: 'The floating button can ask for a phone number first, then opens WhatsApp. One live widget per store.',
    time: '4:52',
    chat: [
      { from: 'shopper', text: 'Hi, is the Sky Linen Shirt in stock in M?' },
      { from: 'shop', photo: true, text: 'Yes, M is in stock. It is ₹2,419 with free returns.', buttons: [{ label: 'Open the shirt', link: true }] },
      { from: 'shopper', text: 'Perfect' },
    ],
  },
  trackOrder: {
    pill: 'Where is my order?',
    lead: 'The bot reads the order, then answers.',
    body: 'Orders, checkouts and fulfillments come live from Shopify, so the reply is never last night’s data.',
    time: '1:15',
    chat: [
      { from: 'shopper', text: 'Where is my order?' },
      { from: 'shop', title: '#1042 has shipped', text: 'Sky Linen Shirt, M. It is due on Saturday.', buttons: [{ label: 'Track order', link: true }, { label: 'Change address' }, { label: 'Talk to a person' }] },
      { from: 'shopper', text: 'Saturday works' },
    ],
  },
  changeAddress: {
    pill: 'Change address',
    lead: 'She fixes the address herself, in the chat.',
    body: 'A Shopify tool on the canvas writes it to the order. No one copies it across by hand.',
    time: '1:18',
    chat: [
      { from: 'shop', text: 'What would you like to change on #1042?', buttons: [{ label: 'Delivery address' }, { label: 'Cancel order' }] },
      { from: 'shopper', text: 'Delivery address', taps: 0 },
      { from: 'shop', text: 'Please send the full new address.' },
      { from: 'shopper', text: 'Flat 402, Lake View, Baner, Pune 411045' },
      { from: 'shop', text: 'Done. #1042 will go to Baner.' },
    ],
  },
  handoff: {
    pill: 'Talk to a person',
    lead: 'The bot knows when to step back.',
    body: 'It pauses, and the chat opens in Live Chat with the order already attached.',
    time: '1:24',
    chat: [
      { from: 'shopper', text: 'I need to talk to someone' },
      { from: 'shop', text: 'Of course. Connecting you now.' },
      { from: 'note', text: 'Aditi joined the chat' },
      { from: 'shop', agent: 'Aditi', text: 'Hi Priya, I have #1042 open in front of me. How can I help?' },
    ],
  },
  hinglish: {
    pill: 'Order kab aayega?',
    lead: '“Kab aayega” is a shipping question. It gets a shipping answer.',
    body: 'Train each intent on 5 to 10 real phrases, Hinglish and slang included. A match starts the flow without using AI tokens.',
    time: '7:41',
    chat: [
      { from: 'shopper', text: 'bhaiya order kab aayega?' },
      { from: 'shop', title: '#1042 has shipped', text: 'It is due on Saturday.', buttons: [{ label: 'Track order', link: true }] },
      { from: 'shopper', text: 'ok thanks' },
    ],
  },
  returnIntent: {
    pill: 'Return karna hai',
    lead: 'A return request opens the return flow.',
    body: 'Set the reply, the flow or the teammate once per intent. It keeps matching while the intent is Active.',
    time: '7:44',
    chat: [
      { from: 'shopper', text: 'size chhota hai, return karna hai' },
      { from: 'shop', text: 'No problem. What would you like for the Sky Linen Shirt?', buttons: [{ label: 'Exchange size' }, { label: 'Return it' }] },
      { from: 'shopper', text: 'Exchange size', taps: 0 },
      { from: 'shop', text: 'Which size should we send?', buttons: [{ label: 'L' }, { label: 'XL' }] },
    ],
  },
  personIntent: {
    pill: 'Kisi se baat karni hai',
    lead: 'Some messages should go straight to your team.',
    body: 'A handoff intent assigns a person, and the bots stay quiet on that chat.',
    time: '7:46',
    chat: [
      { from: 'shopper', text: 'mujhe kisi se baat karni hai' },
      { from: 'note', text: 'Aditi joined the chat' },
      { from: 'shop', agent: 'Aditi', text: 'Hi Priya, Aditi here. Tell me what happened.' },
      { from: 'shopper', text: 'Ek button missing hai' },
    ],
  },
  sizeQuestion: {
    pill: 'Product question',
    lead: 'It answers from your store, in your voice.',
    body: 'Replies come from the pages and documents you import, on your own OpenAI, Claude or Gemini key.',
    time: '9:12',
    chat: [
      { from: 'shopper', text: 'Is this true to size? I usually wear M' },
      { from: 'shop', photo: true, text: 'It is a relaxed fit, so M sits a little loose. For a closer fit, take S.' },
      { from: 'shopper', text: 'S please' },
      { from: 'shop', text: 'S is in stock at ₹2,419.', buttons: [{ label: 'Open checkout', link: true }] },
    ],
  },
  policyQuestion: {
    pill: 'Exchange policy',
    lead: 'Your policy page is the source, not a guess.',
    body: 'Keep return, refund and shipping policies in the knowledge base. Quick FAQs hold any answer you want fixed.',
    time: '9:15',
    chat: [
      { from: 'shopper', text: 'Can I exchange it if it does not fit?' },
      { from: 'shop', text: 'Yes, within 7 days of delivery, unworn and with tags. Pickup is from your door.' },
      { from: 'shopper', text: 'And the refund?' },
      { from: 'shop', text: 'Back to the way you paid, once we receive the shirt.' },
    ],
  },
  agentTakeover: {
    pill: 'Your team steps in',
    lead: 'The moment a teammate joins, the AI stops.',
    body: 'Live Chat takeover pauses AI and flows on that chat, so two voices never talk over each other.',
    time: '9:20',
    chat: [
      { from: 'shopper', text: 'The shirt came with a torn seam' },
      { from: 'note', text: 'Aditi joined the chat' },
      { from: 'shop', agent: 'Aditi', text: 'I am sorry, Priya. A new one leaves today, and we will collect this one.' },
      { from: 'shopper', text: 'That was quick, thank you' },
    ],
  },
  warrantyRegister: {
    pill: 'Register a warranty',
    lead: 'One code on WhatsApp, and the warranty is registered.',
    body: 'She uses the number she ordered with, on a mobile page. No app and no login.',
    time: '5:10',
    chat: [
      { from: 'shop', title: 'Your code is 482 913', text: 'Use it to register the warranty for order #1042.', buttons: [{ label: 'Copy code' }] },
      { from: 'shop', title: 'Warranty registered', text: 'Travel Backpack, order #1042. Message us here if you ever need to claim.' },
      { from: 'shopper', text: 'That was easy, thanks' },
    ],
  },
  warrantyClaim: {
    pill: 'Claim status',
    lead: 'The claim stays tied to the order she bought.',
    body: 'Status updates reach her as WhatsApp utility messages, so nobody chases a spreadsheet.',
    time: '5:22',
    chat: [
      { from: 'shopper', text: 'The zip on my backpack broke' },
      { from: 'shop', text: 'Sorry about that, Priya. A claim is open on order #1042.' },
      { from: 'shop', title: 'Update on your claim', text: 'Your claim for the Travel Backpack now has a teammate working on it.', buttons: [{ label: 'See claim status', link: true }] },
      { from: 'shopper', text: 'Good, thank you' },
    ],
  },
  warrantyPerson: {
    pill: 'Your team replies',
    lead: 'The teammate on the claim already has the order.',
    body: 'Your team assigns and closes warranty work beside Live Chat, with the same order context.',
    time: '5:40',
    chat: [
      { from: 'shopper', text: 'Any news on my backpack claim?' },
      { from: 'note', text: 'Aditi joined the chat' },
      { from: 'shop', agent: 'Aditi', text: 'Hi Priya, I have your claim and order #1042 open. We will fix the zip.' },
      { from: 'shopper', text: 'Perfect' },
    ],
  },
  codRule: {
    pill: 'COD question',
    lead: 'She writes “COD”. The right person answers.',
    body: 'A keyword rule assigns the chat before anyone digs through the inbox.',
    time: '3:05',
    chat: [
      { from: 'shopper', text: 'I need to change my COD order' },
      { from: 'note', text: 'Rahul joined the chat' },
      { from: 'shop', agent: 'Rahul', text: 'Hi Priya, I look after COD orders. I have #1042 open. What should we change?' },
      { from: 'shopper', text: 'Size M to L please' },
    ],
  },
  refundRule: {
    pill: 'Refund request',
    lead: 'Refunds go to the person who owns refunds.',
    body: 'Match the word or the intent, then assign or escalate. The thread history comes along.',
    time: '3:18',
    chat: [
      { from: 'shopper', text: 'refund kab milega?' },
      { from: 'note', text: 'Neha joined the chat' },
      { from: 'shop', agent: 'Neha', text: 'Hi Priya, Neha from refunds. Let me check #1042 for you.' },
      { from: 'shopper', text: 'ok, thank you' },
    ],
  },
  vipRule: {
    pill: 'VIP shopper',
    lead: 'Your best shoppers skip the line.',
    body: 'High-LTV shoppers route when you say so. Bots stay quiet until your teammate releases the chat.',
    time: '3:30',
    chat: [
      { from: 'shopper', text: 'Hi, can I get two shirts by Friday?' },
      { from: 'note', text: 'Aditi joined the chat' },
      { from: 'shop', agent: 'Aditi', text: 'Hi Priya, good to see you again. Tell me the sizes and I will check.' },
      { from: 'shopper', text: 'One M, one L' },
    ],
  },
} satisfies Record<string, Omit<PhoneScenario, 'id'>>;

type ScenarioId = keyof typeof SCENARIOS;

const pick = (...ids: ScenarioId[]): PhoneScenario[] => ids.map((id) => ({ id, ...SCENARIOS[id] }));

/** Pages with a shopper-facing chat. The stage takes the page's own tone (ProductFeaturePage). */
export const PAGE_PHONE: Partial<Record<ProductPageId, PhoneScenario[]>> = {
  journeys: pick('cart', 'orderConfirmed', 'shipped'),
  'cod-confirmation': pick('codConfirm', 'codPrepaid', 'codCancel'),
  campaigns: pick('newDrop', 'festiveOffer'),
  'opt-in-tools': pick('welcomeCode', 'chatButton'),
  'flow-builder': pick('trackOrder', 'changeAddress', 'handoff'),
  'intent-detection': pick('hinglish', 'returnIntent', 'personIntent'),
  'ai-brain': pick('sizeQuestion', 'policyQuestion', 'agentTakeover'),
  'chat-rules': pick('codRule', 'refundRule', 'vipRule'),
  warranty: pick('warrantyRegister', 'warrantyClaim', 'warrantyPerson'),
};

type HomeScenario = PhoneScenario & { tone: DitherTone; href: string; cta: string };

const home = (id: ScenarioId, tone: DitherTone, href: string, cta: string): HomeScenario => ({ ...pick(id)[0], tone, href, cta });

export const HOME_PHONE: HomeScenario[] = [
  home('welcomeCode', 'amber', '/features/opt-in-tools', 'See opt-in tools'),
  home('sizeQuestion', 'violet', '/features/ai-brain', 'See the AI agent'),
  home('cart', 'coral', '/features/journeys', 'See cart recovery'),
  home('codConfirm', 'sand', '/features/cod-confirmation', 'See COD confirmation'),
  home('trackOrder', 'emerald', '/features/flow-builder', 'See Flow Builder'),
  home('newDrop', 'sky', '/features/campaigns', 'See campaigns'),
];
