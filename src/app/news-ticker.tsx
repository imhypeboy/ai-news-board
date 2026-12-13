'use client';

import { useEffect, useRef, useState } from 'react';
import { COMPANY_NAME, KIND_NAME, type Item } from '../lib/types.ts';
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

function positions(el: HTMLUListElement) {
  const end = el.scrollWidth - el.clientWidth;
  const stops = [0];
  for (const card of Array.from(el.children) as HTMLElement[]) {
    const left = Math.min(end, card.offsetLeft - (el.children[0] as HTMLElement).offsetLeft);
    if (left > (stops[stops.length - 1] ?? 0) + 1) stops.push(left);
  }
  const current = stops.reduce((best, x, i) =>
    Math.abs(x - el.scrollLeft) < Math.abs((stops[best] ?? 0) - el.scrollLeft) ? i : best, 0);
  return {stops, current};
}

function move(el: HTMLUListElement, direction: number) {
  const {stops, current} = positions(el);
  const left = stops[(current + direction + stops.length) % stops.length];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollTo({left, behavior: reduce ? 'instant' : 'smooth'});
}

export default function NewsTicker({items, today, label, onSelect, onOverChange}: Props) {
  const strip = useRef<HTMLUListElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [page, setPage] = useState({index: 1, count: items.length});
  const many = page.count > 1;
  const running = many && playing && !held && !hidden;

  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    function sync() {
      if (!el) return;
      const {stops, current} = positions(el);
      setPage(old => old.index === current + 1 && old.count === stops.length ? old : {index: current + 1, count: stops.length});
    }
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    el.addEventListener('scroll', sync);
    return () => { observer.disconnect(); el.removeEventListener('scroll', sync); };
  }, [items.length]);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setPlaying(!motion.matches);
    syncMotion();
    motion.addEventListener('change', syncMotion);
    const onVisibility = () => setHidden(document.hidden);
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => { motion.removeEventListener('change', syncMotion); document.removeEventListener('visibilitychange', onVisibility); };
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

  useEffect(() => {
    const el = strip.current;
    if (!running || !el) return;
    const timer = window.setInterval(() => move(el, 1), 6000);
    return () => window.clearInterval(timer);
  }, [running]);

  if (!items.length) return null;
  function step(direction: number) {
    setPlaying(false);
    if (strip.current) move(strip.current, direction);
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
        <span aria-label="현재 위치">{page.index} / {page.count}</span>
        <button type="button" className="hero-play" onClick={() => setPlaying(value => !value)}
          aria-label={playing ? '자동 넘김 멈추기' : '자동 넘김 시작하기'}>{playing ? <PauseIcon/> : <PlayIcon/>}</button>
        <button type="button" className="hero-step" onClick={() => step(-1)} aria-label="이전 소식"><ArrowIcon back/></button>
        <button type="button" className="hero-step" onClick={() => step(1)} aria-label="다음 소식"><ArrowIcon/></button>
      </div>}
    </div>
    </div>
    <ul className="hero-strip" ref={strip} aria-label="주요 공식 발표"
      onPointerEnter={event => { if (event.pointerType === 'mouse') setHeld(true); }}
      onPointerLeave={() => setHeld(false)} onFocus={() => setPlaying(false)}
      onTouchStart={() => setPlaying(false)} onWheel={event => { if (event.deltaX) setPlaying(false); }}
      onKeyDown={event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        const button = event.target as HTMLButtonElement;
        const card = button.closest('li');
        const next = event.key === 'ArrowLeft' ? card?.previousElementSibling : card?.nextElementSibling;
        next?.querySelector('button')?.focus();
        event.preventDefault();
      }}>
      {items.map(item => {
        const {title, caption} = cardCopy(item, label(item));
        return <li key={item.id}>
          <button type="button" className={`hero-card hero-${item.company}`} onClick={event => {setPlaying(false); onSelect(item, event.currentTarget);}}>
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
      })}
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
