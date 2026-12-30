import test from 'node:test';
import assert from 'node:assert/strict';
import { answer, pointAt, products, setQuantity, takeStock, toCsv, toJson, totals } from './demo.ts';

test('support: answers from the matching article', () => {
  const r = answer('How do I get a refund?');
  assert.equal(r.source?.id, 'KB-27');
  assert.equal(r.handoff, false);
});
test('support: hands over rather than guessing', () => {
  const r = answer('Do you sell giraffes');
  assert.equal(r.source, null);
  assert.equal(r.handoff, true);
});
test('support: a request for a person wins, and mood is read', () => {
  const r = answer('This is ridiculous, my parcel is late, get me a human');
  assert.deepEqual([r.handoff, r.mood, r.topic], [true, 'Unhappy', 'Shipping']);
});
test('business: totals, stock limits and stock movement', () => {
  const basket = setQuantity(products, { 'CH-01': 2 }, 'DK-02', 99);
  assert.equal(basket['DK-02'], 7);
  assert.equal(setQuantity(products, basket, 'CH-01', -3)['CH-01'], 0);
  assert.deepEqual(totals(products, { 'CH-01': 2 }), { subtotal: 480, tax: 48, total: 528 });
  assert.equal(takeStock(products, { 'CH-01': 2 })[0].stock, 12);
});
test('documents: CSV quoting and JSON export', () => {
  const f = [{ key: 'vendor', label: '', value: 'Lumen, "Co"', confidence: 1 }];
  assert.equal(toCsv(f), 'vendor\n"Lumen, ""Co"""');
  assert.deepEqual(JSON.parse(toJson(f)), { vendor: 'Lumen, "Co"' });
});
test('fleet: position follows route length and clamps', () => {
  const route = [[0, 0], [30, 0], [30, 10]] as const;
  assert.deepEqual(pointAt(route, 0.5), { x: 20, y: 0 });
  assert.deepEqual(pointAt(route, 2), { x: 30, y: 10 });
});
