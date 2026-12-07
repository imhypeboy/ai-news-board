'use client';

import { useEffect, useRef, useState, type FocusEvent, type PointerEvent } from 'react';
import { COMPANY_NAME, KIND_NAME, type Item } from '../lib/types.ts';
import CompanyBadge from './company-badge';
import { relativeDay } from './relative-day';

type Props = {
  items: Item[];
  today: string;
  label: (item: Item) => string;
  onSelect: (item: Item, keyboard: boolean) => void;
};

/** 자동으로 넘어가는 간격. 두 줄 요약을 읽을 시간 */
const INTERVAL = 6000;
/** 손가락으로 이만큼 가로로 밀면 다음·이전 소식 */
const SWIPE = 40;

/* 주요 소식 캐러셀 (WAI-ARIA APG carousel).
   - 6초마다 다음 소식. 마우스를 올리거나 안에 초점이 있거나 탭이 숨으면 멈췄다가, 벗어나면 이어 감.
   - 이전·다음·위치 점을 직접 누르거나 밀면 자동 넘김을 끔 (사용자가 고른 소식을 빼앗지 않음).
   - 기기에서 동작 줄이기를 켜면 자동 넘김 없이 시작. 재생 버튼으로 켤 수 있음.
   - 슬라이드는 한 칸에 겹쳐 두고 투명도만 바꿔서, 높이와 위치가 흔들리지 않음. */
export default function NewsTicker({items, today, label, onSelect}: Props) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  const [hidden, setHidden] = useState(false);
  const start = useRef<{x: number; y: number} | null>(null);
  const count = items.length;
  const many = count > 1;
  const running = many && playing && !held && !hidden;

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true);
    const onVisibility = () => setHidden(document.hidden);
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex(value => (value + 1) % count), INTERVAL);
    return () => window.clearTimeout(timer);
  }, [running, index, count]);

  if (!count) return null;
  const current = index % count;

  function go(next: number) {
    setPlaying(false);
    setIndex((next + count) % count);
  }
  function onBlur(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHeld(false);
  }
  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    start.current = event.pointerType === 'mouse' ? null : {x: event.clientX, y: event.clientY};
  }
  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const from = start.current;
    start.current = null;
    if (!from || !many) return;
    const dx = event.clientX - from.x;
    if (Math.abs(dx) < SWIPE || Math.abs(dx) < Math.abs(event.clientY - from.y)) return;
    go(current + (dx < 0 ? 1 : -1));
  }

  return <section className="news-carousel" aria-roledescription="carousel" aria-label="주요 공식 발표"
    onPointerEnter={event => { if (event.pointerType === 'mouse') setHeld(true); }}
    onPointerLeave={event => { if (event.pointerType === 'mouse') setHeld(false); }}
    onFocus={() => setHeld(true)} onBlur={onBlur}>
    <div className="carousel-top">
      <h2 className="carousel-label">주요 소식</h2>
      {many && <div className="carousel-controls">
        <button type="button" className="carousel-play" onClick={() => setPlaying(value => !value)}
          aria-label={playing ? '자동 넘김 멈추기' : '자동 넘김 시작'}>
          {playing ? <PauseIcon/> : <PlayIcon/>}
        </button>
        <button type="button" onClick={() => go(current - 1)} aria-label="이전 소식"><ArrowIcon back/></button>
        <span className="carousel-dots">
          {items.map((item, i) => <button type="button" key={item.id} onClick={() => go(i)}
            aria-label={`${i + 1}번째 소식: ${COMPANY_NAME[item.company]}`} aria-current={i === current ? 'true' : undefined}>
            <span aria-hidden="true"/>
          </button>)}
        </span>
        <span className="carousel-count" aria-hidden="true">{current + 1} / {count}</span>
        <button type="button" onClick={() => go(current + 1)} aria-label="다음 소식"><ArrowIcon/></button>
      </div>}
    </div>
    <div className="carousel-slides" aria-live={running ? 'off' : 'polite'}
      onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => { start.current = null; }}>
      {items.map((item, i) => {
        const active = i === current;
        return <div key={item.id} className={active ? 'carousel-slide is-active' : 'carousel-slide'}
          role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${count}`}
          aria-hidden={active ? undefined : true} inert={!active}>
          <p className="carousel-meta">
            <CompanyBadge company={item.company} size="xs"/>
            <span className="carousel-company">{COMPANY_NAME[item.company]}</span>
            <span>{KIND_NAME[item.kind]}</span>
            <time dateTime={item.date}>{relativeDay(item.date, today)}</time>
          </p>
          <p className="carousel-text">{label(item)}</p>
          <div className="carousel-actions">
            <button type="button" className="carousel-primary" onClick={event => onSelect(item, event.detail === 0)}>자세히 보기</button>
            <a className="carousel-source" href={item.url} target="_blank" rel="noopener noreferrer">공식 발표 원문<span className="sr-only"> (새 창)</span></a>
          </div>
        </div>;
      })}
    </div>
  </section>;
}

function PauseIcon() {
  return <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="currentColor"><rect x="4" y="3" width="3" height="10" rx="1"/><rect x="9" y="3" width="3" height="10" rx="1"/></svg>;
}
function PlayIcon() {
  return <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="currentColor"><path d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5z"/></svg>;
}
function ArrowIcon({back = false}: {back?: boolean}) {
  return <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d={back ? 'M10 3.5 5.5 8l4.5 4.5' : 'M6 3.5 10.5 8 6 12.5'}/>
  </svg>;
}
