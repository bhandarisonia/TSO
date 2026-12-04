import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../hooks/useTheme';

const SPARKLE_POOL_SIZE = 6;
const INTERACTIVE_SELECTOR = 'a, button, input, select, textarea, [role="button"], label';

export default function CursorShine() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [enabled, setEnabled] = useState(false);
  const coreRef = useRef(null);
  const auraRef = useRef(null);
  const starRef = useRef(null);
  const sparklesRef = useRef([]);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateEnabled = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };
    updateEnabled();

    finePointer.addEventListener?.('change', updateEnabled);
    reducedMotion.addEventListener?.('change', updateEnabled);
    return () => {
      finePointer.removeEventListener?.('change', updateEnabled);
      reducedMotion.removeEventListener?.('change', updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const state = {
      targetX: -100,
      targetY: -100,
      x: -100,
      y: -100,
      visible: false,
      interactive: false,
      lastSparkX: -100,
      lastSparkY: -100,
      sparkIndex: 0,
      rafId: 0,
    };

    const setVisibility = (show) => {
      state.visible = show;
      if (coreRef.current) {
        coreRef.current.style.opacity = show ? '1' : '0';
      }
    };

    const emitSparkle = (x, y, isWarm) => {
      const node = sparklesRef.current[state.sparkIndex];
      state.sparkIndex = (state.sparkIndex + 1) % SPARKLE_POOL_SIZE;
      if (!node || typeof node.animate !== 'function') return;

      const offsetX = (Math.random() - 0.5) * 12;
      const offsetY = (Math.random() - 0.5) * 12;
      const driftX = offsetX + (Math.random() - 0.5) * 8;
      const driftY = offsetY + (Math.random() - 0.5) * 8 - 3;

      const colors = isWarm
        ? ['#F97316', '#FDBA74', '#14B8A6']
        : isDark
        ? ['#5EEAD4', '#FFFFFF', '#FDBA74']
        : ['#0D9488', '#14B8A6', '#F97316'];

      node.style.color = colors[state.sparkIndex % colors.length];
      node.animate(
        [
          {
            transform: `translate3d(${x + offsetX}px, ${y + offsetY}px, 0) scale(0.35) rotate(0deg)`,
            opacity: 0.95,
          },
          {
            transform: `translate3d(${x + driftX}px, ${y + driftY}px, 0) scale(1) rotate(45deg)`,
            opacity: 0.7,
            offset: 0.45,
          },
          {
            transform: `translate3d(${x + driftX * 1.3}px, ${y + driftY * 1.3}px, 0) scale(0) rotate(90deg)`,
            opacity: 0,
          },
        ],
        {
          duration: 420,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards',
        }
      );
    };

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') {
        if (state.visible) setVisibility(false);
        return;
      }
      state.targetX = e.clientX;
      state.targetY = e.clientY;
      if (!state.visible) {
        state.x = e.clientX;
        state.y = e.clientY;
        state.lastSparkX = e.clientX;
        state.lastSparkY = e.clientY;
        setVisibility(true);
      }

      const overInteractive = Boolean(e.target?.closest?.(INTERACTIVE_SELECTOR));
      if (overInteractive !== state.interactive) {
        state.interactive = overInteractive;
        if (auraRef.current) {
          auraRef.current.dataset.active = overInteractive ? 'true' : 'false';
        }
        if (starRef.current) {
          starRef.current.style.color = overInteractive
            ? '#F97316'
            : isDark
            ? '#5EEAD4'
            : '#0D9488';
        }
      }

      const dx = e.clientX - state.lastSparkX;
      const dy = e.clientY - state.lastSparkY;
      if (dx * dx + dy * dy >= 784) {
        state.lastSparkX = e.clientX;
        state.lastSparkY = e.clientY;
        emitSparkle(e.clientX, e.clientY, overInteractive);
      }
    };

    const onPointerDown = (e) => {
      if (e.pointerType === 'touch' || !state.visible) return;
      emitSparkle(e.clientX, e.clientY, true);
      if (starRef.current && typeof starRef.current.animate === 'function') {
        starRef.current.animate(
          [
            { transform: 'scale(1) rotate(0deg)' },
            { transform: 'scale(1.45) rotate(35deg)' },
            { transform: 'scale(1) rotate(45deg)' },
          ],
          { duration: 240, easing: 'ease-out' }
        );
      }
    };

    const onMouseLeave = () => setVisibility(false);

    const tick = () => {
      state.x += (state.targetX - state.x) * 0.36;
      state.y += (state.targetY - state.y) * 0.36;

      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${state.x - 10}px, ${state.y - 10}px, 0)`;
      }
      state.rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.documentElement.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('blur', onMouseLeave);
    state.rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(state.rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('blur', onMouseLeave);
    };
  }, [enabled, isDark]);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
      aria-hidden="true"
    >
      {/* Tiny Micro-Halo + Crisp 4-Point Glint */}
      <div
        ref={coreRef}
        className="fixed top-0 left-0 w-5 h-5 flex items-center justify-center opacity-0 transition-opacity duration-150 will-change-transform"
      >
        <span
          ref={auraRef}
          data-active="false"
          className="absolute inset-0 rounded-full transition-transform duration-200 data-[active=true]:scale-125"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(255,255,255,0.42) 0%, rgba(20,184,166,0.34) 45%, rgba(249,115,22,0.12) 72%, transparent 100%)'
              : 'radial-gradient(circle, rgba(20,184,166,0.38) 0%, rgba(249,115,22,0.18) 60%, transparent 100%)',
          }}
        />
        <svg
          ref={starRef}
          viewBox="0 0 24 24"
          fill="currentColor"
          className="relative w-2.5 h-2.5 animate-[spin_8s_linear_infinite]"
          style={{
            color: isDark ? '#5EEAD4' : '#0D9488',
            filter: isDark
              ? 'drop-shadow(0 0 4px rgba(255,255,255,0.85))'
              : 'drop-shadow(0 0 3px rgba(20,184,166,0.55))',
          }}
        >
          <path d="M12 0L14.4 9.6L24 12L14.4 14.4L12 24L9.6 14.4L0 12L9.6 9.6L12 0Z" />
        </svg>
      </div>

      {/* Tiny Fading Sparkle Pool */}
      {Array.from({ length: SPARKLE_POOL_SIZE }).map((_, idx) => (
        <svg
          key={idx}
          ref={(el) => {
            sparklesRef.current[idx] = el;
          }}
          viewBox="0 0 24 24"
          fill="currentColor"
          className="fixed top-0 left-0 -ml-1 -mt-1 w-2 h-2 opacity-0 will-change-transform"
        >
          <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8L12 0Z" />
        </svg>
      ))}
    </div>
  );
}
