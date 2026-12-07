import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import styled, { createGlobalStyle } from 'styled-components';

type CursorProperties = { overlayTarget: HTMLElement | null };

const CURSOR_DELAY = 70;
const CURSOR_MEDIA = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
const CursorGlobalStyle = createGlobalStyle`
  @media ${CURSOR_MEDIA} {
    html[data-personal-cursor] body, html[data-personal-cursor] body * { cursor: none !important; }
  }
`;
const CursorOverlay = styled.div`
  display:none; position:fixed; inset:0; z-index:2147483647; pointer-events:none; overflow:hidden;
  @media ${CURSOR_MEDIA} { display:block; }
  & > span { position:absolute; top:0; left:0; border-radius:50%; pointer-events:none; will-change:transform; opacity:0; }
  & > span:first-child { width:20px; height:20px; background:yellow; }
  & > span:last-child { width:5px; height:5px; background:black; }
  &[data-visible] > span:first-child { opacity:.4; }
  &[data-visible] > span:last-child { opacity:1; }
`;

export const DelayedCursor = ({ overlayTarget }: CursorProperties) => {
  const overlayElement = useRef<HTMLDivElement>(null);
  const shadowElement = useRef<HTMLSpanElement>(null);
  const pointerElement = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mediaMatcher = window.matchMedia(CURSOR_MEDIA);
    const pendingTimers = new Set<ReturnType<typeof setTimeout>>();
    let cursorVisible = false;
    const clearPending = () => { pendingTimers.forEach(clearTimeout); pendingTimers.clear(); };
    const hidePointer = () => {
      cursorVisible = false;
      clearPending();
      overlayElement.current?.removeAttribute('data-visible');
      document.documentElement.removeAttribute('data-personal-cursor');
    };
    const movePointer = (pointerEvent: PointerEvent) => {
      if (!mediaMatcher.matches || pointerEvent.pointerType !== 'mouse') { hidePointer(); return; }
      const horizontalPosition = pointerEvent.clientX;
      const verticalPosition = pointerEvent.clientY;
      const cursorTransform = `translate3d(${horizontalPosition}px, ${verticalPosition}px, 0) translate(-50%, -50%)`;
      if (pointerElement.current) pointerElement.current.style.transform = cursorTransform;
      if (!cursorVisible) {
        if (shadowElement.current) shadowElement.current.style.transform = cursorTransform;
        overlayElement.current?.setAttribute('data-visible', '');
        document.documentElement.setAttribute('data-personal-cursor', '');
        cursorVisible = true;
      }
      const pendingTimer = setTimeout(() => {
        if (shadowElement.current) shadowElement.current.style.transform = cursorTransform;
        pendingTimers.delete(pendingTimer);
      }, CURSOR_DELAY);
      pendingTimers.add(pendingTimer);
    };
    const handleVisibility = () => { if (document.hidden) hidePointer(); };
    document.addEventListener('pointermove', movePointer, { passive:true });
    document.documentElement.addEventListener('pointerleave', hidePointer);
    document.addEventListener('pointercancel', hidePointer);
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('blur', hidePointer);
    mediaMatcher.addEventListener('change', hidePointer);
    return () => {
      hidePointer();
      document.removeEventListener('pointermove', movePointer);
      document.documentElement.removeEventListener('pointerleave', hidePointer);
      document.removeEventListener('pointercancel', hidePointer);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('blur', hidePointer);
      mediaMatcher.removeEventListener('change', hidePointer);
    };
  }, [overlayTarget]);

  return <><CursorGlobalStyle />{createPortal(<CursorOverlay ref={overlayElement} aria-hidden="true"><span ref={shadowElement} /><span ref={pointerElement} /></CursorOverlay>, overlayTarget ?? document.body)}</>;
};
