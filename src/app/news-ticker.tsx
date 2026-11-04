'use client';

import { useState } from 'react';
import type { Item } from '../lib/types.ts';

type Props = {
  items: Item[];
  label: (item: Item) => string;
  onSelect: (item: Item, keyboard: boolean) => void;
};

export default function NewsTicker({items, label, onSelect}: Props) {
  const [index, setIndex] = useState(0);
  const current = items[index % items.length];
  if (!current) return null;

  return <section className="news-ticker" aria-label="주요 공식 발표">
    <span className="ticker-label">주요 소식</span>
    <div className="ticker-current" aria-live="polite">
      <button onClick={event => onSelect(current, event.detail === 0)}>{label(current)}</button>
    </div>
    {items.length > 1 && <div className="ticker-controls">
      <button onClick={() => setIndex(value => (value + 1) % items.length)} aria-label="다음 주요 소식">다음</button>
    </div>}
  </section>;
}
