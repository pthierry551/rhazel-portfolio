'use client';

import { useState } from 'react';
import { money, products, setQuantity, takeStock, totals, type Basket } from '@/lib/demo';

export function BusinessDemo() {
  const [stock, setStock] = useState(products);
  const [basket, setBasket] = useState<Basket>({ 'CH-01': 2, 'MN-04': 1 });
  const [role, setRole] = useState<'Sales' | 'Warehouse'>('Sales');
  const [revenue, setRevenue] = useState(18460);
  const [issued, setIssued] = useState(41);
  const [note, setNote] = useState('');

  const sum = totals(stock, basket);
  const low = stock.filter((p) => p.stock <= p.reorder);
  const sales = role === 'Sales';

  return (
    <div className="demo erp">
      <div className="demo-bar">
        <strong>Northside Office Supply</strong>
        <div className="tabs" role="group" aria-label="View as">
          {(['Sales', 'Warehouse'] as const).map((r) => <button type="button" key={r} aria-pressed={role === r} onClick={() => setRole(r)}>{r}</button>)}
        </div>
      </div>
      <dl className="erp-stats">
        {sales && <div><dt>Revenue this month</dt><dd>{money(revenue).replace('.00', '')}</dd></div>}
        <div><dt>Invoices issued</dt><dd>{issued}</dd></div>
        <div className={low.length ? 'alert' : ''}><dt>Low on stock</dt><dd>{low.length}</dd></div>
      </dl>
      <ul className="erp-list">
        {stock.map((p) => {
          const qty = basket[p.sku] ?? 0;
          const isLow = p.stock <= p.reorder;
          return (
            <li key={p.sku}>
              <div><b>{p.name}</b><span className={isLow ? 'low' : ''}>{p.stock} in stock{isLow ? ', reorder' : ''}</span></div>
              {sales ? (
                <>
                  <span className="price">{money(p.price)}</span>
                  <div className="stepper">
                    <button type="button" aria-label={`Remove one ${p.name}`} disabled={!qty} onClick={() => setBasket((b) => setQuantity(stock, b, p.sku, qty - 1))}>−</button>
                    <output>{qty}</output>
                    <button type="button" aria-label={`Add one ${p.name}`} disabled={qty >= p.stock} onClick={() => setBasket((b) => setQuantity(stock, b, p.sku, qty + 1))}>+</button>
                  </div>
                </>
              ) : (
                <button type="button" className="restock" onClick={() => setStock((all) => all.map((x) => (x.sku === p.sku ? { ...x, stock: x.stock + 10 } : x)))}>Receive 10</button>
              )}
            </li>
          );
        })}
      </ul>
      <div className="erp-foot">
        {sales ? (
          <>
            <p>Tax {money(sum.tax)}<b>{money(sum.total)}</b></p>
            <button type="button" className="run" disabled={!sum.total} onClick={() => {
              setStock(takeStock(stock, basket));
              setRevenue(revenue + sum.subtotal);
              setIssued(issued + 1);
              setNote(`Invoice ${issued + 1} issued for ${money(sum.total)}. Stock updated.`);
              setBasket({});
            }}>Issue invoice</button>
          </>
        ) : <p>Warehouse staff see stock, not prices or revenue.</p>}
      </div>
      <p className="erp-note" role="status">{note}</p>
    </div>
  );
}
