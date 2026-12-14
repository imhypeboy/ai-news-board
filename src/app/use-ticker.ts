import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { nextStop, wrap } from '../lib/ticker.ts';

const SPEED = 36; // CSS px/s

export function useTicker(count: number) {
  const strip = useRef<HTMLUListElement>(null);
  const clock = useRef<Animation | null>(null);
  const pitch = useRef(1);
  const savedPosition = useRef(0);
  const tween = useRef(0);
  const [copies, setCopies] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const running = playing && visible && !held;
  const wasRunning = useRef(false);

  function position() {
    return Number(clock.current?.currentTime ?? 0) * SPEED / 1000 / pitch.current;
  }
  function seek(value: number) {
    if (clock.current) clock.current.currentTime = wrap(value, count) * pitch.current * 1000 / SPEED;
  }
  function stop() {
    cancelAnimationFrame(tween.current);
    clock.current?.pause();
    setPlaying(false);
  }

  // CSS에서 정한 실제 카드 간격을 크기가 바뀔 때만 측정합니다.
  useLayoutEffect(() => {
    const el = strip.current;
    const viewport = el?.parentElement;
    if (!el || !viewport || count < 2) return;
    const measure = () => {
      const first = el.querySelector<HTMLElement>('[data-original]');
      if (!first) return;
      const distance = first.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap);
      const span = distance * count;
      const width = viewport.clientWidth;
      const needed = Math.ceil(width / span);
      if (copies !== needed) {
        setCopies(needed);
        return;
      }
      const previous = clock.current ? position() : savedPosition.current;
      cancelAnimationFrame(tween.current);
      clock.current?.cancel();
      pitch.current = distance;
      // 앞쪽 여백에도 직전 카드가 보이도록 마지막 카드 한 장을 앞에 둡니다.
      const start = -distance;
      const animation = el.animate([
        {transform: 'translate3d(' + start + 'px,0,0)'},
        {transform: 'translate3d(' + (start - span) + 'px,0,0)'},
      ], {duration: span / SPEED * 1000, iterations: Infinity, easing: 'linear'});
      clock.current = animation;
      animation.pause();
      seek(previous);
      if (wasRunning.current) animation.play();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    return () => {
      if (clock.current) savedPosition.current = position();
      ro.disconnect();
      cancelAnimationFrame(tween.current);
      clock.current?.cancel();
      clock.current = null;
    };
  }, [count, copies]);

  useEffect(() => {
    const el = strip.current?.parentElement;
    if (!el || count < 2) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setPlaying(!motion.matches);
    let inView = false;
    const sync = () => setVisible(!document.hidden && inView);
    // 고정 헤더 뒤에 카드 그림자만 남은 경우에도 멈춥니다.
    const io = new IntersectionObserver(([entry]) => {
      inView = (entry?.intersectionRatio ?? 0) >= 0.1;
      sync();
    }, {rootMargin: '-80px 0px 0px 0px', threshold: 0.1});
    io.observe(el);
    syncMotion();
    motion.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', sync);
    return () => {
      io.disconnect();
      motion.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [count]);

  useLayoutEffect(() => {
    wasRunning.current = running;
    if (running) {
      cancelAnimationFrame(tween.current);
      clock.current?.play();
    } else clock.current?.pause();
  }, [running, copies]);

  function glide(end: number) {
    stop();
    const start = position();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return seek(end);
    const begin = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, now - begin) / 300);
      seek(start + (end - start) * (1 - (1 - t) ** 3));
      if (t < 1) tween.current = requestAnimationFrame(tick);
    };
    tween.current = requestAnimationFrame(tick);
  }
  const touch = useRef({x: 0, y: 0, start: 0, dragging: false});
  return {
    strip, copies, playing, setPlaying, setHeld, stop,
    step: (direction: number) => glide(nextStop(position(), direction)),
    focus(index: number) {
      stop();
      if (copies) seek(index);
    },
    start(x: number, y: number) {
      touch.current = {x, y, start: position(), dragging: false};
      setHeld(true);
    },
    drag(x: number, y: number) {
      const t = touch.current;
      if (!t.dragging) {
        if (Math.abs(t.x - x) <= Math.max(6, Math.abs(t.y - y))) return;
        t.dragging = true;
        stop();
      }
      seek(t.start + (t.x - x) / pitch.current);
    },
    end() {
      setHeld(false);
      if (touch.current.dragging) glide(Math.round(position()));
    },
    wheel(delta: number) {
      stop();
      seek(position() + delta / pitch.current);
    },
  };
}
