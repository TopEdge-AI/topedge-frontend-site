import CostCalculator from '../../components/CostCalculator';
import ToolPageLayout from '../../components/tools/ToolPageLayout';
import type { TopicBlock } from '../../components/topic/TopicBlocks';

const FAQS = [
  {
    question: 'How many abandoned carts do I need before cart recovery is worth paying for?',
    answer:
      'Enough that the profit on recovered orders covers the plan and the messages. Divide the monthly plan plus message cost by your profit per order. If an order leaves you ₹375 and recovery costs ₹4,166 a month, you need 12 recovered orders: 4% of 300 abandoned checkouts.',
  },
  {
    question: 'How many abandoned carts can WhatsApp recover?',
    answer:
      'It varies a lot by store, product and price, and we do not know of an independent Indian benchmark worth quoting. That is why the calculator asks for your own estimate. Start with a conservative figure, run the sequence for a month, then put in your real number.',
  },
  {
    question: 'What does a WhatsApp cart reminder cost?',
    answer:
      'Cart reminders are marketing messages, which Meta charges at ₹0.8631 each in India. Three reminders to one cart cost at most about ₹2.59. On TopEdge AI, Meta bills that to your own account with no markup.',
  },
  {
    question: 'How many reminders should I send?',
    answer:
      'Three over about 72 hours is the usual sequence: one within the hour, one the next day offering help, and a last reminder. Beyond three, extra messages tend to hurt your WhatsApp quality rating more than they help.',
  },
  {
    question: 'Where do I find my abandoned checkouts?',
    answer:
      'In your Shopify admin, under Orders, then Abandoned checkouts. Shopify counts a checkout as abandoned once it has been left incomplete for more than ten minutes after the customer gave their contact details.',
  },
];

// Meta marketing rate ₹0.8631; plan prices before GST from the billing catalog
// (Launch ₹1,694, Growth ₹3,389). Order value, profit share and recovery share
// are made-up inputs and the page says so.
const BLOCKS: TopicBlock[] = [
  {
    kind: 'specTable',
    id: 'worked-example',
    h2: 'Is cart recovery worth it? Two stores worked out',
    accent: 'worth it',
    intro:
      'The calculator shows recovered revenue. Profit is what pays for the app, so this example takes off the plan and the messages too. Both stores are made up: use your own numbers.',
    columns: ['Each month', 'Small store', 'Growing store'],
    rows: [
      { label: 'Abandoned checkouts you can message', cells: ['60', '300'] },
      { label: 'Orders recovered at 10%', cells: ['6', '30'] },
      { label: 'Profit per order', note: '25% of the order value, after product, shipping and returns', cells: ['₹200 on ₹800', '₹375 on ₹1,500'] },
      { label: 'Profit from recovered orders', cells: ['₹1,200', '₹11,250'] },
      { label: 'Three reminders each, Meta fees', cells: ['₹155', '₹777'] },
      { label: 'TopEdge AI plan before GST', cells: ['₹1,694 (Launch)', '₹3,389 (Growth)'] },
      { label: 'Left over', cells: ['Loss of ₹649', '₹7,084'] },
      { label: 'Recovered orders needed to break even', cells: ['10 of 60', '12 of 300'] },
    ],
    footnote:
      'The small store should not pay for cart recovery alone. Shopify’s free abandoned checkout email is the better start until volume grows.',
  },
  {
    kind: 'figures',
    id: 'numbers',
    h2: 'Where these numbers come from',
    accent: 'numbers come from',
    figures: [
      {
        value: '70.22%',
        label: 'Average share of online shopping carts abandoned without a purchase, across 50 studies.',
        source: 'baymardCart',
      },
      {
        value: '₹0.8631',
        label: 'What Meta charges per WhatsApp marketing message in India. Every cart reminder is a marketing message.',
        source: 'metaPricing',
      },
      {
        value: '10 minutes',
        label: 'How long a checkout has to sit incomplete before Shopify counts it as abandoned.',
        source: 'shopifyAbandoned',
      },
    ],
  },
  {
    kind: 'checklist',
    id: 'practice',
    h2: 'What makes a cart reminder work',
    accent: 'cart reminder work',
    doLabel: 'Do this',
    dontLabel: 'Avoid this',
    doItems: [
      'Send the first reminder within an hour',
      'Show the product photo and the price',
      'Add a button straight back to the same checkout',
      'Stop the reminders the moment they buy or reply',
    ],
    dontItems: [
      'More than three reminders',
      'A discount in the very first message',
      'Messaging numbers that never opted in',
      'Judging success by opens instead of orders',
    ],
  },
  {
    kind: 'callout',
    id: 'journey',
    tone: 'note',
    title: 'See the full cart recovery journey',
    body: 'The three reminders, word for word, with their timing and what each one costs.',
    link: { label: 'Open the journey', href: '/whatsapp-journey-examples/abandoned-cart-recovery' },
  },
  {
    kind: 'callout',
    id: 'shopify-messaging',
    tone: 'note',
    title: 'Can Shopify send the reminders itself?',
    body: 'Yes. Shopify Messaging sends WhatsApp cart reminders with no monthly fee, at a higher price per message.',
    link: { label: 'Compare TopEdge AI and Shopify Messaging', href: '/compare/shopify-messaging' },
  },
];

export default function CartRecoveryCalculatorPage() {
  return (
    <ToolPageLayout
      slug="cart-recovery-calculator"
      path="/tools/cart-recovery-calculator"
      seoTitle="Abandoned Cart Recovery Calculator for Shopify India"
      description="A free abandoned cart recovery calculator for Shopify India: estimate the revenue WhatsApp reminders win back and what the messages cost in Meta fees."
      keywords="cart recovery calculator, abandoned cart calculator, abandoned cart revenue Shopify, WhatsApp cart recovery cost, cart recovery ROI India"
      name="Cart recovery revenue calculator"
      h1="Cart recovery revenue calculator"
      accent="Cart recovery"
      subtitle="This abandoned cart recovery calculator shows what WhatsApp reminders could win back, and what the messages cost."
      privacy="Runs in your browser. Nothing you type is saved or sent anywhere."
      blocks={BLOCKS}
      faqs={FAQS}
      cta={{
        title: 'Start recovering carts on WhatsApp',
        subtitle: 'Switch on the ready-made cart recovery journey on your Shopify store. Free for 14 days.',
      }}
    >
      <CostCalculator calc="cart-recovery" tone="emerald">
        <p>
          At 1,000 abandoned checkouts a month, a ₹1,500 order value and 10% recovered, three
          reminders bring back about ₹1,50,000 a month for at most ₹2,589 in Meta message fees.
        </p>
      </CostCalculator>
    </ToolPageLayout>
  );
}
