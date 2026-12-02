import { useEffect, useRef, useState } from 'react';

const TARGET_SELECTOR = 'a, button, [data-target="true"]';

/**
 * Rotating 4-corner aiming reticle cursor (desktop fine pointers only).
 * Idle: smoothly spins as a 28x28 aiming square around the pointer.
 * Hovering interactive elements: locks upright (0deg) and morphs to hug the element's rectangle.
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

    // Animated state
    let curX = mouseX;
    let curY = mouseY;
    let curW = 28;
    let curH = 28;
    let curAngle = 0;
    let dotX = mouseX;
    let dotY = mouseY;
    let raf = 0;

    const findTarget = (node: EventTarget | null): HTMLElement | null => {
      if (!(node instanceof Element)) return null;
      return node.closest<HTMLElement>(TARGET_SELECTOR);
    };

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      visible = true;
      hoveredEl = findTarget(e.target);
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
      // Clear stale hovered element if unmounted (e.g. closing modal)
      if (hoveredEl && !document.contains(hoveredEl)) {
        hoveredEl = null;
      }

      let targetX = mouseX;
      let targetY = mouseY;
      let targetW = 28;
      let targetH = 28;

      if (hoveredEl) {
        const rect = hoveredEl.getBoundingClientRect();
        const pad = rect.width < 36 ? 8 : 10;
        targetX = rect.left + rect.width * 0.5;
        targetY = rect.top + rect.height * 0.5;
        targetW = rect.width + pad * 2;
        targetH = rect.height + pad * 2;

        // Smoothly settle angle to nearest multiple of 360 (0deg upright)
        const nearestTurn = Math.round(curAngle / 360) * 360;
        curAngle += (nearestTurn - curAngle) * 0.24;
      } else {
        curAngle += 1.35;
      }

      const ease = hoveredEl ? 0.26 : 0.22;
      curX += (targetX - curX) * ease;
      curY += (targetY - curY) * ease;
      curW += (targetW - curW) * 0.26;
      curH += (targetH - curH) * 0.26;

      dotX += (mouseX - dotX) * 0.45;
      dotY += (mouseY - dotY) * 0.45;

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
        dot.style.transform = `translate3d(${dotX - 2}px, ${dotY - 2}px, 0)`;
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
      {/* 4-corner aiming square/rectangle */}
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

      {/* Tiny center aiming dot when idle */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[70] h-1 w-1 rounded-full bg-white opacity-0 transition-opacity duration-150"
      />
    </>
  );
}
