'use client';

import { useEffect, useRef, useState } from 'react';
import { answer, type Reply } from '@/lib/demo';

type Message = { from: 'customer'; text: string } | { from: 'assistant'; reply: Reply };

const opening = 'Where is my parcel? It’s late.';
const prompts = ['How do refunds work?', 'I’m locked out of my account', 'Can you write me a poem?', 'Let me talk to a person'];

export function SupportDemo() {
  const [log, setLog] = useState<Message[]>([{ from: 'customer', text: opening }, { from: 'assistant', reply: answer(opening) }]);
  const [text, setText] = useState('');
  const [thinking, setThinking] = useState(false);
  const pane = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { if (pane.current) pane.current.scrollTop = pane.current.scrollHeight; }, [log, thinking]);

  const ask = (q: string) => {
    const question = q.trim();
    if (!question || thinking) return;
    setText('');
    setThinking(true);
    setLog((l) => [...l, { from: 'customer', text: question }]);
    timer.current = setTimeout(() => {
      setLog((l) => [...l, { from: 'assistant', reply: answer(question) }]);
      setThinking(false);
    }, 650);
  };

  const last = [...log].reverse().find((m) => m.from === 'assistant')!.reply;

  return (
    <div className="demo chat">
      <div className="demo-bar"><strong>Support inbox</strong><span>{last.handoff ? 'With a teammate' : 'Assistant replying'}</span></div>
      <div className="chat-body">
        <div className="chat-main">
          <div className="chat-log" ref={pane} aria-live="polite" tabIndex={0} role="log" aria-label="Conversation">
            {log.map((m, i) => m.from === 'customer'
              ? <p key={i} className="me">{m.text}</p>
              : <p key={i} className="bot">{m.reply.text}{m.reply.source && <small>Source: {m.reply.source.title}, {m.reply.source.id}</small>}</p>)}
            {thinking && <p className="bot thinking">Searching the help centre</p>}
          </div>
          <div className="chips">{prompts.map((p) => <button type="button" key={p} onClick={() => ask(p)}>{p}</button>)}</div>
          <form onSubmit={(e) => { e.preventDefault(); ask(text); }}>
            <input id="support-question" aria-label="Ask the assistant" placeholder="Ask a question" value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" />
            <button type="submit" className="run">Send</button>
          </form>
        </div>
        <dl className="chat-facts">
          <div><dt>Topic</dt><dd>{last.topic}</dd></div>
          <div><dt>Mood</dt><dd>{last.mood}</dd></div>
          <div><dt>Handled by</dt><dd>{last.handoff ? 'A person' : 'Assistant'}</dd></div>
        </dl>
      </div>
    </div>
  );
}
