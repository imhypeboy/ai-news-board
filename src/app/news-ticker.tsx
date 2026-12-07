'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { COMPANY_NAME, KIND_NAME, type Item } from '../lib/types.ts';
import { INITIAL } from './company-badge';
import { relativeDay } from './relative-day';

type Props = {
  items: Item[];
  today: string;
  label: (item: Item) => string;
  onSelect: (item: Item, keyboard: boolean) => void;
};

/* 첫 화면 히어로: 큰 두 줄 제목 + 설명 + 이전·다음, 아래에 주요 소식 카드 줄.
   - 카드 줄은 가로 스크롤(밀기·트랙패드·Tab 이동). 화살표는 카드 한 장만큼 이동하고 끝에 닿으면 꺼짐.
   - 저절로 넘어가지 않음 (읽는 중에 내용이 바뀌지 않게, 멈춤 버튼도 필요 없음).
   - 카드 높낮이는 고정 값으로 엇갈려 둘 뿐, 움직이지 않음.
   - 회사 로고 대신 회사 색 그라데이션과 이름 첫 글자. */
export default function NewsTicker({items, today, label, onSelect}: Props) {
  const strip = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({start: true, end: true});

  const measure = useCallback(() => {
    const el = strip.current;
    if (!el) return;
    setEdge({start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4});
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure, items.length]);

  if (!items.length) return null;

  function move(direction: 1 | -1) {
    const el = strip.current;
    const card = el?.querySelector('li');
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({left: direction * (card.getBoundingClientRect().width + gap), behavior: reduce ? 'auto' : 'smooth'});
  }

  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-head">
      <div className="hero-copy">
        <h2 id="hero-title" className="hero-title">AI 회사들은 지금,<br/><span className="hero-title-accent">무엇을 바꾸고 있을까요?</span></h2>
        <p className="hero-sub">최근 2주 공식 발표 가운데 먼저 볼 소식을 골랐어요</p>
      </div>
      {items.length > 1 && <div className="hero-arrows">
        <button type="button" onClick={() => move(-1)} disabled={edge.start} aria-label="이전 소식"><ArrowIcon back/></button>
        <button type="button" onClick={() => move(1)} disabled={edge.end} aria-label="다음 소식"><ArrowIcon/></button>
      </div>}
    </div>
    <ul className="hero-strip" ref={strip} onScroll={measure} aria-label="주요 공식 발표">
      {items.map(item => <li key={item.id}>
        <button type="button" className={`hero-card hero-${item.company}`} onClick={event => onSelect(item, event.detail === 0)}>
          <span className="hero-visual" aria-hidden="true"><span>{INITIAL[item.company]}</span></span>
          <span className="hero-body">
            <span className="hero-chips">
              <span>{COMPANY_NAME[item.company]}</span>
              <span>{KIND_NAME[item.kind]}</span>
            </span>
            <span className="hero-text">{label(item)}</span>
            <time className="hero-date" dateTime={item.date}>{relativeDay(item.date, today)}</time>
          </span>
        </button>
      </li>)}
    </ul>
  </section>;
}

function ArrowIcon({back = false}: {back?: boolean}) {
  return <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={back ? 'M16 10H4M9 5l-5 5 5 5' : 'M4 10h12M11 5l5 5-5 5'}/>
  </svg>;
}
