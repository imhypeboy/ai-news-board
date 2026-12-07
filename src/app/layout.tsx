import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import type { ReactNode } from 'react';
import '../styles/fonts.css';
import '../styles/global.css';
import '../styles/stageshow.css';
import '../styles/mvp.css';
import '../styles/mobile-board.css';
import '../styles/signal.css';
import '../styles/polish.css';
import '../styles/board-top.css';
import '../styles/theme.css';
import { THEME_SCRIPT } from './theme-script';

export const metadata: Metadata = {
  title: 'AI 소식 한눈에',
  description: 'OpenAI·Anthropic·Google·xAI·DeepSeek의 공식 발표를 매일 모아 한눈에 보여 줍니다.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#050505' },
  ],
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  // proxy.ts가 요청마다 만든 nonce를 읽어 페이지를 요청마다 그려요.
  // 그래야 Next.js가 자기 스크립트에 nonce를 붙이고, CSP가 그 스크립트만 허용해요.
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  // 화면 모드(data-theme)는 첫 스크립트가 그리기 전에 정함 → 서버 HTML과 달라도 경고하지 않게
  return (
    <html lang="ko" suppressHydrationWarning>
      <head><script nonce={nonce} dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }}/></head>
      <body>{children}</body>
    </html>
  );
}
