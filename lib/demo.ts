// Pure logic behind the five prototypes. No DOM, so it can be tested directly.

/* Support desk: retrieval, sentiment and routing */
export type Article = { id: string; title: string; topic: string; keys: string[]; answer: string };

export const articles: Article[] = [
  { id: 'KB-12', title: 'Tracking a delivery', topic: 'Shipping', keys: ['track', 'delivery', 'shipping', 'arrive', 'where', 'late', 'package', 'parcel'], answer: 'Standard delivery takes 3 to 5 working days. Your tracking link is in the dispatch email, and it updates each time the parcel is scanned.' },
  { id: 'KB-27', title: 'Returns and refunds', topic: 'Billing', keys: ['refund', 'return', 'money', 'back', 'exchange', 'broken', 'damaged'], answer: 'You can return an item within 30 days. Refunds go to the original payment method within 5 working days of the item reaching us.' },
  { id: 'KB-31', title: 'Resetting a password', topic: 'Account', keys: ['password', 'login', 'log', 'sign', 'account', 'locked', 'reset'], answer: 'Choose “Forgot password” on the sign-in page. The reset link works for one hour, so request a new one if it has expired.' },
  { id: 'KB-44', title: 'Changing a subscription plan', topic: 'Billing', keys: ['plan', 'upgrade', 'subscription', 'cancel', 'downgrade', 'billing', 'invoice'], answer: 'Open Settings, then Plan. Upgrades start straight away and are charged pro rata. Downgrades and cancellations start at the next renewal.' },
];

const words = (s: string) => s.toLowerCase().match(/[a-z]+/g) ?? [];
const negative = new Set(['angry', 'terrible', 'awful', 'worst', 'broken', 'late', 'unacceptable', 'ridiculous', 'useless', 'frustrated', 'never', 'still']);
const human = new Set(['human', 'person', 'agent', 'someone', 'manager', 'representative']);

export type Reply = { text: string; source: Article | null; topic: string; mood: 'Calm' | 'Unhappy'; handoff: boolean };

export function answer(question: string): Reply {
  const ws = words(question);
  const mood = ws.some((w) => negative.has(w)) ? 'Unhappy' : 'Calm';
  const ranked = articles
    .map((a) => ({ a, score: ws.filter((w) => a.keys.some((k) => w === k || (k.length > 3 && w.startsWith(k)))).length }))
    .sort((x, y) => y.score - x.score);
  const best = ranked[0].score > 0 ? ranked[0].a : null;
  const topic = best?.topic ?? 'General';
  if (ws.some((w) => human.has(w)))
    return { text: 'I’m passing you to a teammate now. They can see this whole conversation, so you won’t need to repeat yourself.', source: null, topic, mood, handoff: true };
  if (!best)
    return { text: 'I can’t find that in the help centre, and I’d rather not guess. I’ve passed your question to a teammate.', source: null, topic, mood, handoff: true };
  return { text: best.answer, source: best, topic, mood, handoff: false };
}

/* Business platform: stock and invoicing */
export type Product = { sku: string; name: string; price: number; stock: number; reorder: number };
export type Basket = Record<string, number>;

export const products: Product[] = [
  { sku: 'CH-01', name: 'Task chair', price: 240, stock: 14, reorder: 6 },
  { sku: 'DK-02', name: 'Standing desk', price: 620, stock: 7, reorder: 5 },
  { sku: 'LP-03', name: 'Desk lamp', price: 58, stock: 32, reorder: 10 },
  { sku: 'MN-04', name: '27-inch monitor', price: 310, stock: 9, reorder: 8 },
];

export const TAX = 0.1;

export function totals(list: Product[], basket: Basket) {
  const subtotal = list.reduce((sum, p) => sum + p.price * (basket[p.sku] ?? 0), 0);
  const tax = Math.round(subtotal * TAX * 100) / 100;
  return { subtotal, tax, total: subtotal + tax };
}

export function setQuantity(list: Product[], basket: Basket, sku: string, qty: number): Basket {
  const stock = list.find((p) => p.sku === sku)?.stock ?? 0;
  return { ...basket, [sku]: Math.max(0, Math.min(stock, qty)) };
}

export const takeStock = (list: Product[], basket: Basket): Product[] =>
  list.map((p) => ({ ...p, stock: p.stock - (basket[p.sku] ?? 0) }));

export const money = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

/* Document pipeline: export */
export type Field = { key: string; label: string; value: string; confidence: number };

export const REVIEW_BELOW = 0.9;
const csvCell = (v: string) => (/[",\n]/.test(v) ? `"${v.replaceAll('"', '""')}"` : v);
export const toCsv = (fields: Field[]) =>
  `${fields.map((f) => csvCell(f.key)).join(',')}\n${fields.map((f) => csvCell(f.value)).join(',')}`;
export const toJson = (fields: Field[]) =>
  JSON.stringify(Object.fromEntries(fields.map((f) => [f.key, f.value])), null, 2);

/* Fleet: position along a route */
export type Point = readonly [number, number];

export function pointAt(route: readonly Point[], t: number): { x: number; y: number } {
  const clamped = Math.max(0, Math.min(1, t));
  const lengths = route.slice(1).map((p, i) => Math.hypot(p[0] - route[i][0], p[1] - route[i][1]));
  let left = clamped * lengths.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lengths.length; i++) {
    if (left <= lengths[i]) {
      const f = lengths[i] ? left / lengths[i] : 0;
      return { x: route[i][0] + (route[i + 1][0] - route[i][0]) * f, y: route[i][1] + (route[i + 1][1] - route[i][1]) * f };
    }
    left -= lengths[i];
  }
  const end = route[route.length - 1];
  return { x: end[0], y: end[1] };
}
