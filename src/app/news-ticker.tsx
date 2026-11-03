'use client';
import { useEffect, useState } from 'react';
import type { Item } from '../lib/types.ts';
import { COMPANY_NAME } from '../lib/types.ts';

export default function NewsTicker({ items, label, onSelect }: { items: Item[]; label: (item: Item) => string; onSelect: (item: Item) => void }) {
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const small = window.matchMedia('(max-width: 700px)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => { setMobile(small.matches); setReduced(motion.matches); };
    update(); small.addEventListener('change', update); motion.addEventListener('change', update);
    return () => { small.removeEventListener('change', update); motion.removeEventListener('change', update); };
  }, []);
  useEffect(() => {
    if (!mobile || reduced || paused || interacting || items.length < 2) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % items.length), 7000);
    return () => window.clearInterval(timer);
  }, [mobile, reduced, paused, interacting, items.length]);
  if (!items.length) return null;
  const choose = (item: Item) => { setPaused(true); onSelect(item); };
  const current = items[index % items.length]!;
  return <section className={`news-ticker ${paused || interacting ? 'is-paused' : ''} ${reduced ? 'reduce-motion' : ''}`} aria-label="주요 공식 발표" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocusCapture={() => setInteracting(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setInteracting(false); }}>
    <span className="ticker-label">주요 소식</span>
    <div className="ticker-window"><div className="ticker-track">{[0, 1].map(copy => <div className="ticker-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>{items.map(item => <button key={item.id} tabIndex={copy ? -1 : 0} onClick={() => choose(item)}><span>{COMPANY_NAME[item.company]} · {item.date.slice(5).replace('-', '.')}</span>{label(item)}</button>)}</div>)}</div></div>
    <button className="ticker-mobile" onClick={() => choose(current)}><span>{COMPANY_NAME[current.company]} · {current.date.slice(5).replace('-', '.')}</span><strong className="ticker-headline">{label(current)}</strong></button>
    <div className="ticker-controls">{mobile && items.length > 1 && <button onClick={() => {setPaused(true);setIndex(i => (i + 1) % items.length);}} aria-label="다음 주요 소식">다음</button>}<button onClick={() => setPaused(p => !p)} aria-label={paused ? '주요 소식 자동 이동 재생' : '주요 소식 자동 이동 일시정지'} aria-pressed={paused}>{paused ? '재생' : '정지'}</button></div>
  </section>;
}
