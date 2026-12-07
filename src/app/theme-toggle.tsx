'use client';

import { useEffect, useState } from 'react';
import { THEME_KEY as KEY } from './theme-script';

type Theme = 'light' | 'dark';
/** 브라우저 위쪽 막대 색 (layout.tsx의 themeColor와 같은 값) */
const BAR: Record<Theme, string> = {light: '#ffffff', dark: '#050505'};

function stored(): Theme | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch { return null; }
}

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelectorAll('meta[name="theme-color"]').forEach(meta => meta.setAttribute('content', BAR[theme]));
}

/* 헤더 오른쪽 끝의 화면 모드 버튼 (라이트 ↔ 다크).
   - 아이콘은 누르면 바뀔 모드를 보여 줌(다크에서 해, 라이트에서 달). 아이콘 전환은 CSS가 data-theme으로 해서 첫 화면부터 맞음.
   - 고른 값은 이 기기에 저장. 고르기 전에는 기기 설정을 따르고, 기기 설정이 바뀌면 같이 바뀜. */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const current: Theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
    apply(current); // 저장된 값이 기기 설정과 다를 때 브라우저 막대 색도 맞춤
    setTheme(current);
    const media = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = () => {
      if (stored()) return;
      const next: Theme = media.matches ? 'light' : 'dark';
      apply(next);
      setTheme(next);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  function toggle() {
    const next: Theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    apply(next);
    setTheme(next);
    try { localStorage.setItem(KEY, next); } catch { /* 저장이 막혀도 이번 화면에서는 바뀜 */ }
  }

  return <button type="button" className="theme-toggle" onClick={toggle}
    aria-label={theme === 'light' ? '다크 모드로 바꾸기' : theme === 'dark' ? '라이트 모드로 바꾸기' : '화면 모드 바꾸기'}>
    <svg className="theme-sun" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="10" cy="10" r="3.6"/>
      <path d="M10 1.8v1.9M10 16.3v1.9M1.8 10h1.9M16.3 10h1.9M4.2 4.2l1.35 1.35M14.45 14.45l1.35 1.35M4.2 15.8l1.35-1.35M14.45 5.55l1.35-1.35"/>
    </svg>
    <svg className="theme-moon" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M16.6 12.4A7 7 0 0 1 7.6 3.4a7 7 0 1 0 9 9z"/>
    </svg>
  </button>;
}
