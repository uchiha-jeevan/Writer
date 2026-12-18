import { useEffect, useRef, useState } from 'react';

type CursorMode = 'default' | 'interactive' | 'story';

interface CustomCursorProps {
  motionPaused: boolean;
}

/**
 * Lightweight desktop-only editorial cursor that enhances hover feedback
 * without ever intercepting clicks or overriding system reduced-motion.
 */
export function CustomCursor({ motionPaused }: CustomCursorProps) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches && !motionPaused);
    };

    update();
    finePointer.addEventListener('change', update);
    reducedMotion.addEventListener('change', update);
    return () => {
      finePointer.removeEventListener('change', update);
      reducedMotion.removeEventListener('change', update);
    };
  }, [motionPaused]);

  useEffect(() => {
    if (!enabled) {
      setVisible(false);
      return;
    }

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest<HTMLElement>('[data-cursor]');
      if (cursorTarget?.dataset.cursor === 'story') {
        setMode('story');
      } else if (
        cursorTarget?.dataset.cursor === 'interactive' ||
        target?.closest('a, button')
      ) {
        setMode('interactive');
      } else {
        setMode('default');
      }
    };

    const onPointerLeave = () => {
      setVisible(false);
    };

    const tick = () => {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        className="custom-cursor-ring"
        data-visible={visible}
        data-mode={mode}
        aria-hidden="true"
      >
        {mode === 'story' ? <span>Read</span> : null}
      </div>
      <div
        ref={dotRef}
        className="custom-cursor-dot"
        data-visible={visible}
        data-mode={mode}
        aria-hidden="true"
      />
    </>
  );
}
