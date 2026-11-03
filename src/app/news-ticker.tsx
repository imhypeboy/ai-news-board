'use client';

import { useEffect, useState } from 'react';
import type { Item } from '../lib/types.ts';
import { COMPANY_NAME } from '../lib/types.ts';

type Props = {
  items: Item[];
  label: (item: Item) => string;
  onSelect: (item: Item, keyboard: boolean) => void;
};

export default function NewsTicker({ items, label, onSelect }: Props) {
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const small = window.matchMedia('(max-width: 700px)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => { setMobile(small.matches); setReduced(motion.matches); };
    const visibility = () => setHidden(document.hidden);
    update(); visibility();
    small.addEventListener('change', update);
    motion.addEventListener('change', update);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      small.removeEventListener('change', update);
      motion.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  const multiple = items.length > 1;
  const stopped = paused || hovered || focused || hidden;
  useEffect(() => {
    if (!mobile || reduced || stopped || !multiple) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % items.length), 7000);
    return () => window.clearInterval(timer);
  }, [mobile, reduced, stopped, multiple, items.length]);

  if (!items.length) return null;
  const current = items[index % items.length]!;
  function choose(item: Item, keyboard: boolean) {
    setPaused(true);
    setHovered(false);
    setFocused(false);
    onSelect(item, keyboard);
  }
  return <section
    className={`news-ticker ${stopped ? 'is-paused' : ''} ${reduced || !multiple ? 'static-ticker' : ''}`}
    aria-label="주요 공식 발표"
    onPointerEnter={e => { if (e.pointerType === 'mouse') setHovered(true); }}
    onPointerLeave={() => setHovered(false)}
  >
    <span className="ticker-label">주요 소식</span>
    <div className="ticker-window"
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}>
      <div className="ticker-track">{(multiple && !reduced ? [0, 1] : [0]).map(copy =>
        <div className="ticker-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
          {items.map(item => <button key={item.id} tabIndex={copy ? -1 : 0} onClick={e => choose(item,e.detail===0)}>
            <span>{COMPANY_NAME[item.company]} · {item.date.slice(5).replace('-', '.')}</span>{label(item)}
          </button>)}
        </div>
      )}</div>
    </div>
    <button className="ticker-mobile" onClick={e => choose(current,e.detail===0)}
      onFocus={e => { if(e.currentTarget.matches(':focus-visible')) setFocused(true); }}
      onBlur={() => setFocused(false)}>
      <span>{COMPANY_NAME[current.company]} · {current.date.slice(5).replace('-', '.')}</span>
      <strong className="ticker-headline">{label(current)}</strong>
    </button>
    {multiple && <div className="ticker-controls">
      {mobile && <button onClick={() => {setPaused(true);setIndex(i => (i + 1) % items.length);}} aria-label="다음 주요 소식">다음</button>}
      {!reduced && <button onClick={() => setPaused(p => !p)} aria-label={paused ? '주요 소식 자동 이동 재생' : '주요 소식 자동 이동 일시정지'} aria-pressed={paused}>{paused ? '재생' : '정지'}</button>}
    </div>}
  </section>;
}
