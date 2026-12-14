'use client';

import { useEffect, useRef } from 'react';
import { COMPANY_NAME, KIND_NAME, type Item } from '../lib/types.ts';
import { useTicker } from './use-ticker';
import TopicArt from './topic-art';
import { cardCopy } from '../lib/card-copy.ts';
import { relativeDay } from './relative-day';

export type HeroHeader = 'top' | 'glass' | 'off';

type Props = {
  items: Item[];
  today: string;
  label: (item: Item) => string;
  onSelect: (item: Item, origin: HTMLButtonElement) => void;
  /** 헤더 아래에 무엇이 있는지: 맨 위(투명) · 오로라 위(어두운 유리) · 벗어남(기본 재질) */
  onOverChange?: (state: HeroHeader) => void;
};

export default function NewsTicker({items, today, label, onSelect, onOverChange}: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const ticker = useTicker(items.length);
  const {strip, copies, playing, setPlaying, setHeld, step} = ticker;
  const many = items.length > 1;

  // 무대 아래 끝(바탕으로 녹는 부분 제외)이 헤더 아래에 있는 동안은 헤더를 투명하게
  useEffect(() => {
    if (!onOverChange) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      const header = document.querySelector<HTMLElement>('.header');
      const box = stage.current?.getBoundingClientRect();
      // 아래쪽 카드가 걸치는 부분(약 260px)은 빼고, 어두운 하늘·노을이 헤더 아래에 있을 때만
      const over = Boolean(box && box.bottom - 260 > (header?.offsetHeight ?? 0));
      onOverChange(!over ? 'off' : window.scrollY < 8 ? 'top' : 'glass');
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(check); };
    check();
    window.addEventListener('scroll', schedule, {passive: true});
    window.addEventListener('resize', schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); };
  }, [onOverChange]);

  if (!items.length) return null;
  function card(item: Item, index: number, copy: number) {
    const {title, caption} = cardCopy(item, label(item));
    return <li key={copy + item.id} data-original={copy === 0 || undefined} aria-hidden={copy !== 0 || undefined}>
      <button type="button" className={`hero-card hero-${item.company}`} tabIndex={copy ? -1 : 0}
        onMouseDown={event => event.preventDefault()}
        onFocus={event => { if (!copy && event.currentTarget.matches(':focus-visible')) ticker.focus(index); }}
        onClick={event => {
          ticker.stop();
          const original = strip.current?.querySelectorAll<HTMLButtonElement>('[data-original] button')[index];
          onSelect(item, original ?? event.currentTarget);
        }}>
        <span className="hero-visual">
          <TopicArt item={item}/>
          <span className="hero-mark">{COMPANY_NAME[item.company]}</span>
          <span className="hero-text">{title}</span>
        </span>
        <span className="hero-body">
          <span className="hero-meta"><span>{KIND_NAME[item.kind]}</span>
            <time dateTime={item.date}>{relativeDay(item.date, today)}</time>
          </span>
          <span className="hero-caption" lang={/[가-힣]/.test(caption) ? 'ko' : 'en'}>{caption}</span>
        </span>
      </button>
    </li>;
  }

  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-stage" ref={stage}>
    <div className="hero-head">
      <div className="hero-copy">
        <p className="hero-eyebrow"><span>OFFICIAL AI UPDATES</span></p>
        <h2 id="hero-title" className="hero-title">날마다 바뀌는<br/>AI 소식을 한눈에</h2>
        <p className="hero-sub">최근 2주간 주요 공식 발표를 모았습니다.</p>
      </div>
      {many && <div className="hero-arrows">
        <span>주요 소식 {items.length}건</span>
        <button type="button" className="hero-play" onClick={() => setPlaying(value => !value)}
          aria-label={playing ? '자동 이동 멈추기' : '자동 이동 시작하기'}>{playing ? <PauseIcon/> : <PlayIcon/>}</button>
        <button type="button" className="hero-step" onClick={() => step(-1)} aria-label="이전 소식"><ArrowIcon back/></button>
        <button type="button" className="hero-step" onClick={() => step(1)} aria-label="다음 소식"><ArrowIcon/></button>
      </div>}
    </div>
    </div>
    <div className="hero-window"
      onPointerEnter={event => { if (event.pointerType === 'mouse') setHeld(true); }}
      onPointerLeave={() => setHeld(false)}
      onTouchStart={event => {
        const point = event.touches[0];
        if (point) ticker.start(point.clientX, point.clientY);
      }}
      onTouchMove={event => {
        const point = event.touches[0];
        if (point && event.touches.length === 1) ticker.drag(point.clientX, point.clientY);
      }}
      onTouchEnd={ticker.end} onTouchCancel={ticker.end}
      onWheel={event => { if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) ticker.wheel(event.deltaX); }}>
      <ul className="hero-strip" ref={strip} aria-label="주요 공식 발표"
        onKeyDown={event => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
          const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[data-original] button'));
          const index = buttons.indexOf(event.target as HTMLButtonElement);
          const direction = event.key === 'ArrowLeft' ? -1 : 1;
          buttons[(index + direction + buttons.length) % buttons.length]?.focus({preventScroll: true});
          event.preventDefault();
        }}>
        {copies > 0 && card(items[items.length - 1]!, items.length - 1, -1)}
        {items.map((item, i) => card(item, i, 0))}
        {Array.from({length: copies}, (_, n) => items.map((item, i) => card(item, i, n + 1)))}
      </ul>
    </div>
  </section>;
}

function PauseIcon() {
  return <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="currentColor"><rect x="5" y="4" width="3.5" height="12" rx="1"/><rect x="11.5" y="4" width="3.5" height="12" rx="1"/></svg>;
}
function PlayIcon() {
  return <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="currentColor"><path d="M6.5 4.2v11.6a.7.7 0 0 0 1.1.6l9-5.8a.7.7 0 0 0 0-1.2l-9-5.8a.7.7 0 0 0-1.1.6z"/></svg>;
}
function ArrowIcon({back = false}: {back?: boolean}) {
  return <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={back ? 'M16 10H4M9 5l-5 5 5 5' : 'M4 10h12M11 5l5 5-5 5'}/>
  </svg>;
}
