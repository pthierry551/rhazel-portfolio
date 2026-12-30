'use client';

import { useState } from 'react';
import { REVIEW_BELOW, toCsv, toJson, type Field } from '@/lib/demo';

const initial: Field[] = [
  { key: 'vendor', label: 'Vendor', value: 'Harbour Paper Supply', confidence: 0.99 },
  { key: 'invoice_number', label: 'Invoice number', value: 'HPS-20418', confidence: 0.98 },
  { key: 'date', label: 'Date', value: '2026-11-09', confidence: 0.96 },
  { key: 'tax', label: 'Tax', value: '38.40', confidence: 0.94 },
  { key: 'total', label: 'Total due', value: '422.4O', confidence: 0.61 },
];

export function DocumentDemo() {
  const [fields, setFields] = useState(initial);
  const [checked, setChecked] = useState<string[]>([]);
  const [focus, setFocus] = useState('total');
  const [format, setFormat] = useState<'fields' | 'json' | 'csv'>('fields');

  const waiting = fields.filter((f) => f.confidence < REVIEW_BELOW && !checked.includes(f.key));
  const mark = (key: string) => (focus === key ? `mark ${waiting.some((f) => f.key === key) ? 'warn' : ''}` : '');
  const output = format === 'csv' ? toCsv(fields) : toJson(fields);

  const download = () => {
    const url = URL.createObjectURL(new Blob([output], { type: format === 'csv' ? 'text/csv' : 'application/json' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: `invoice.${format}` });
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="demo doc">
      <div className="demo-bar">
        <strong>invoice-scan.pdf</strong>
        <div className="tabs" role="group" aria-label="View">
          {(['fields', 'json', 'csv'] as const).map((f) => (
            <button type="button" key={f} aria-pressed={format === f} onClick={() => setFormat(f)}>{f === 'fields' ? 'Fields' : f.toUpperCase()}</button>
          ))}
        </div>
      </div>
      <div className="doc-body">
        <div className="paper-bed">
          <div className="paper" aria-label="Scanned sample invoice">
            <b className={mark('vendor')}>Harbour Paper Supply</b>
            <p>14 Quay Street</p>
            <h4>Invoice</h4>
            <p><span className={mark('invoice_number')}>HPS-20418</span><span className={mark('date')}>9 Nov 2026</span></p>
            <ul>
              <li><span>A4 paper, 20 reams</span><span>184.00</span></li>
              <li><span>Archive boxes, 40</span><span>120.00</span></li>
              <li><span>Labels, 10 rolls</span><span>80.00</span></li>
            </ul>
            <p><span>Tax 10%</span><span className={mark('tax')}>38.40</span></p>
            <p className="due"><span>Total due</span><span className={mark('total')}>422.40</span></p>
          </div>
        </div>
        <div className="doc-side">
          {format === 'fields' ? (
            <>
              <p className="doc-status" role="status">{waiting.length ? 'One field needs your eyes. The scan read a zero as the letter O.' : 'Every field is verified and ready to export.'}</p>
              {fields.map((f) => {
                const ok = !waiting.includes(f);
                return (
                  <div key={f.key} className={ok ? 'field' : 'field warn'} onPointerEnter={() => setFocus(f.key)} onFocus={() => setFocus(f.key)}>
                    <label htmlFor={`doc-${f.key}`}>{f.label}</label>
                    <input id={`doc-${f.key}`} value={f.value} onChange={(e) => setFields((all) => all.map((x) => (x.key === f.key ? { ...x, value: e.target.value } : x)))} />
                    {ok ? <span>{checked.includes(f.key) ? 'Checked' : `${Math.round(f.confidence * 100)}%`}</span> : (
                      <button type="button" onClick={() => {
                        setFields((all) => all.map((x) => (x.key === f.key ? { ...x, value: x.value.replace(/o/gi, '0') } : x)));
                        setChecked((c) => [...c, f.key]);
                      }}>Fix</button>
                    )}
                  </div>
                );
              })}
            </>
          ) : (
            <>
              <pre>{output}</pre>
              <button type="button" className="run" disabled={waiting.length > 0} onClick={download}>Download {format.toUpperCase()}</button>
              {waiting.length > 0 && <p className="doc-status">Fix the flagged total under Fields first.</p>}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
