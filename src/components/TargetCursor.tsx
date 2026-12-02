import { useEffect, useRef, useState } from 'react';

const TARGET_SELECTOR = 'a, button, [data-aim="true"]';
const MAX_AIM_WIDTH = 260;
const MAX_AIM_HEIGHT = 88;

/**
 * Rotating 4-corner aiming reticle cursor (desktop fine pointers only).
 * Locks onto small buttons/links/pills (<= 260x88) and keeps both the
 * corner brackets and center dot matched to the active theme color.
 */
export function TargetCursor() {
  const [enabled, setEnabled] = useState(false);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const sync = () => {
      const ok = mq.matches;
      setEnabled(ok);
      document.documentElement.classList.toggle('reticle-active', ok);
    };
    sync();
    mq.addEventListener('change', sync);
    return () => {
      mq.removeEventListener('change', sync);
      document.documentElement.classList.remove('reticle-active');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = window.innerWidth * 0.5;
    let mouseY = window.innerHeight * 0.5;
    let visible = false;
    let pressed = false;
    let hoveredEl: HTMLElement | null = null;

    let curX = mouseX;
    let curY = mouseY;
    let curW = 28;
    let curH = 28;
    let curAngle = 0;
    let dotX = mouseX;
    let dotY = mouseY;
    let raf = 0;

    const findSmallTarget = (node: EventTarget | null): HTMLElement | null => {
      if (!(node instanceof Element)) return null;
      const el = node.closest<HTMLElement>(TARGET_SELECTOR);
      if (!el || el.hasAttribute('data-no-aim')) return null;
      const rect = el.getBoundingClientRect();
      if (rect.width > MAX_AIM_WIDTH || rect.height > MAX_AIM_HEIGHT) {
        return null;
      }
      return el;
    };

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      visible = true;
      hoveredEl = findSmallTarget(e.target);
    };

    const onPointerDown = () => {
      pressed = true;
    };

    const onPointerUp = () => {
      pressed = false;
    };

    const onMouseLeave = () => {
      visible = false;
      hoveredEl = null;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    const tick = () => {
      if (hoveredEl && !document.contains(hoveredEl)) {
        hoveredEl = null;
      }

      let targetX = mouseX;
      let targetY = mouseY;
      let targetW = 28;
      let targetH = 28;

      if (hoveredEl) {
        const rect = hoveredEl.getBoundingClientRect();
        if (rect.width > MAX_AIM_WIDTH || rect.height > MAX_AIM_HEIGHT) {
          hoveredEl = null;
        } else {
          const pad = rect.width < 36 ? 7 : 9;
          targetX = rect.left + rect.width * 0.5;
          targetY = rect.top + rect.height * 0.5;
          targetW = rect.width + pad * 2;
          targetH = rect.height + pad * 2;

          const nearestTurn = Math.round(curAngle / 360) * 360;
          curAngle += (nearestTurn - curAngle) * 0.26;
        }
      }

      if (!hoveredEl) {
        curAngle += 1.35;
      }

      const ease = hoveredEl ? 0.28 : 0.22;
      curX += (targetX - curX) * ease;
      curY += (targetY - curY) * ease;
      curW += (targetW - curW) * 0.28;
      curH += (targetH - curH) * 0.28;

      dotX += (mouseX - dotX) * 0.48;
      dotY += (mouseY - dotY) * 0.48;

      const box = boxRef.current;
      const dot = dotRef.current;

      if (box) {
        const scale = pressed ? 0.92 : 1;
        box.style.opacity = visible ? '1' : '0';
        box.style.width = `${curW}px`;
        box.style.height = `${curH}px`;
        box.style.transform = `translate3d(${curX - curW * 0.5}px, ${
          curY - curH * 0.5
        }px, 0) rotate(${curAngle}deg) scale(${scale})`;
      }

      if (dot) {
        dot.style.opacity = visible && !hoveredEl ? '1' : '0';
        dot.style.transform = `translate3d(${dotX - 2.5}px, ${dotY - 2.5}px, 0)`;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={boxRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[70] opacity-0 transition-opacity duration-150"
        style={{
          willChange: 'transform, width, height',
          filter: 'drop-shadow(0 0 8px var(--accent-soft))',
        }}
      >
        <span
          className="absolute top-0 left-0 h-2.5 w-2.5 rounded-tl-[2px] border-t-[1.8px] border-l-[1.8px]"
          style={{ borderColor: 'var(--accent)' }}
        />
        <span
          className="absolute top-0 right-0 h-2.5 w-2.5 rounded-tr-[2px] border-t-[1.8px] border-r-[1.8px]"
          style={{ borderColor: 'var(--accent)' }}
        />
        <span
          className="absolute bottom-0 left-0 h-2.5 w-2.5 rounded-bl-[2px] border-b-[1.8px] border-l-[1.8px]"
          style={{ borderColor: 'var(--accent)' }}
        />
        <span
          className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-br-[2px] border-r-[1.8px] border-b-[1.8px]"
          style={{ borderColor: 'var(--accent)' }}
        />
      </div>

      {/* Center aiming dot tinted with active theme color */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[70] h-[5px] w-[5px] rounded-full opacity-0 transition-opacity duration-150"
        style={{
          backgroundColor: 'var(--accent)',
          boxShadow: '0 0 8px var(--accent-ring)',
        }}
      />
    </>
  );
}
