'use client';

import { useEffect, useRef, useState, type FocusEvent } from 'react';
import { COMPANY_NAME, KIND_NAME, type Item } from '../lib/types.ts';
import { INITIAL } from './company-badge';
import { relativeDay } from './relative-day';

export type HeroHeader = 'top' | 'glass' | 'off';

type Props = {
  items: Item[];
  today: string;
  label: (item: Item) => string;
  onSelect: (item: Item, keyboard: boolean) => void;
  /** 헤더 아래에 무엇이 있는지: 맨 위(투명) · 오로라 위(어두운 유리) · 벗어남(기본 재질) */
  onOverChange?: (state: HeroHeader) => void;
};

/** 카드가 왼쪽으로 흐르는 속도 (px/초) */
const SPEED = 36;

/* 첫 화면 히어로: 노을 오로라 무대(헤더 뒤까지, 화면 끝까지) 아래쪽 어두운 곳에 흰 두 줄 제목 + 설명 + 멈춤·이전·다음, 아래에 주요 소식 카드 줄.
   - 카드는 일정한 속도로 끊김 없이 계속 왼쪽으로 흐름. 끝에 닿으면 같은 카드 묶음(복제본)으로 이어져 되감기 없이 돎.
     자동 흐름이 켜져 있으면 scroll-snap을 끔(data-running, 잠시 멈출 때 카드가 튀지 않게). 이전·다음 버튼을 누르면 잠깐 흐름을 쉬고 한 장 넘긴 뒤 이어서 흐름.
   - 마우스를 올리거나, 안에 초점이 있거나, 손가락이 닿아 있거나, 탭이 숨으면 잠시 멈춤.
   - 멈춤 버튼으로 끌 수 있고(WCAG 2.2.2), 기기에서 동작 줄이기를 켜면 처음부터 꺼져 있음.
   - 복제본은 화면 읽기·Tab에서 빠짐 (inert).
   - 회사 로고 대신 회사 색 그라데이션과 첫 글자. */
export default function NewsTicker({items, today, label, onSelect, onOverChange}: Props) {
  const strip = useRef<HTMLUListElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  const [hidden, setHidden] = useState(false);
  /** 이전·다음 버튼으로 넘기는 동안 흐름을 쉬는 시각 */
  const pausedUntil = useRef(0);
  const many = items.length > 1;
  const running = many && playing && !held && !hidden;

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true);
    const onVisibility = () => setHidden(document.hidden);
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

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

  // 일정한 속도로 계속 흐름. 소수점 위치를 따로 들고 있어야 느린 속도에서도 멈칫하지 않음
  useEffect(() => {
    const el = strip.current;
    if (!running || !el) return;
    let frame = 0;
    let last = 0;
    let pos = el.scrollLeft;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = last ? Math.min(now - last, 64) : 0;
      last = now;
      if (now < pausedUntil.current) { pos = el.scrollLeft; return; }
      if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft; // 손으로 밀었거나 버튼으로 넘긴 뒤
      pos += SPEED * dt / 1000;
      const width = loopWidth(el);
      if (width > 0 && pos >= width) pos -= width;
      el.scrollLeft = pos;
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);

  if (!items.length) return null;

  /** 원본 묶음 한 벌의 폭 (첫 복제 카드까지의 거리) */
  function loopWidth(el: HTMLUListElement) {
    const cards = el.children;
    return many ? (cards[items.length] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft : 0;
  }
  function cardStep(el: HTMLUListElement) {
    const first = el.children[0] as HTMLElement;
    return first.getBoundingClientRect().width + (parseFloat(getComputedStyle(el).columnGap) || 0);
  }
  function step(direction: 1 | -1) {
    const el = strip.current;
    if (!el || !many) return;
    const size = cardStep(el);
    // 처음에서 뒤로 가면 복제 묶음의 같은 자리로 먼저 옮겨 두고 넘김
    if (direction < 0 && el.scrollLeft < size / 2) el.scrollLeft += loopWidth(el);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    pausedUntil.current = performance.now() + 700;
    el.scrollBy({left: direction * size, behavior: reduce ? 'auto' : 'smooth'});
  }
  /** 복제 묶음에 들어서면 원본의 같은 자리로 조용히 옮김 (눈에 보이는 내용은 같음) */
  function onScroll() {
    const el = strip.current;
    if (!el || !many) return;
    const width = loopWidth(el);
    if (width > 0 && el.scrollLeft >= width - 1) el.scrollLeft -= width;
  }
  function onBlur(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHeld(false);
  }

  const card = (item: Item, clone: boolean) => <li key={(clone ? 'copy-' : '') + item.id} aria-hidden={clone || undefined} inert={clone || undefined}>
    <button type="button" className={`hero-card hero-${item.company}`} tabIndex={clone ? -1 : undefined}
      onClick={event => onSelect(item, event.detail === 0)}>
      <span className="hero-visual" aria-hidden="true"><span className="hero-mark">{INITIAL[item.company]}</span></span>
      <span className="hero-body">
        <span className="hero-chips">
          <span>{COMPANY_NAME[item.company]}</span>
          <span>{KIND_NAME[item.kind]}</span>
        </span>
        <span className="hero-text">{label(item)}</span>
        <time className="hero-date" dateTime={item.date}>{relativeDay(item.date, today)}</time>
      </span>
    </button>
  </li>;

  return <section className="hero" aria-labelledby="hero-title"
    onPointerEnter={event => { if (event.pointerType === 'mouse') setHeld(true); }}
    onPointerLeave={event => { if (event.pointerType === 'mouse') setHeld(false); }}
    onFocus={() => setHeld(true)} onBlur={onBlur}>
    <div className="hero-stage" ref={stage}>
    <div className="hero-head">
      <div className="hero-copy">
        <p className="hero-eyebrow"><strong>AI INDEX</strong><span>OFFICIAL AI UPDATES</span></p>
        <h2 id="hero-title" className="hero-title">날마다 바뀌는 AI 소식을<br/>한눈에 보기 쉽게</h2>
        <p className="hero-sub">최근 2주 공식 발표 가운데 먼저 볼 소식을 골랐습니다</p>
      </div>
      {many && <div className="hero-arrows">
        <button type="button" className="hero-play" onClick={() => setPlaying(value => !value)}
          aria-label={playing ? '자동 넘김 멈추기' : '자동 넘김 시작하기'}>{playing ? <PauseIcon/> : <PlayIcon/>}</button>
        <button type="button" className="hero-step" onClick={() => step(-1)} aria-label="이전 소식"><ArrowIcon back/></button>
        <button type="button" className="hero-step" onClick={() => step(1)} aria-label="다음 소식"><ArrowIcon/></button>
      </div>}
    </div>
    </div>
    <ul className="hero-strip" ref={strip} onScroll={onScroll} aria-label="주요 공식 발표" data-running={(many && playing) || undefined}
      onTouchStart={() => setHeld(true)} onTouchEnd={() => setHeld(false)} onTouchCancel={() => setHeld(false)}>
      {items.map(item => card(item, false))}
      {many && items.map(item => card(item, true))}
    </ul>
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
