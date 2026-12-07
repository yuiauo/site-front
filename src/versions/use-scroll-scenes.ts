import { useCallback, useEffect, useState } from 'react';

const clampProgress = (progressValue: number) => Math.min(1, Math.max(0, progressValue));

export const useScrollScenes = () => {
  const [containerElement, setContainerElement] = useState<HTMLDivElement | null>(null);
  const attachContainer = useCallback((mountedElement: HTMLDivElement | null) => setContainerElement(mountedElement), []);

  useEffect(() => {
    if (!containerElement) return;
    const reducedMatcher = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sceneElements = Array.from(containerElement.querySelectorAll<HTMLElement>('[data-scene]'));
    const revealElements = Array.from(containerElement.querySelectorAll<HTMLElement>('[data-reveal]'));
    let animationFrame = 0;
    const updateScenes = () => {
      const viewportHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - viewportHeight;
      containerElement.style.setProperty('--page-progress', String(documentHeight > 0 ? window.scrollY / documentHeight : 0));
      for (const sceneElement of sceneElements) {
        const sceneBounds = sceneElement.getBoundingClientRect();
        const sceneProgress = clampProgress((viewportHeight - sceneBounds.top) / (viewportHeight + sceneBounds.height));
        const stickyProgress = clampProgress(-sceneBounds.top / Math.max(1, sceneBounds.height - viewportHeight));
        sceneElement.style.setProperty('--scene', String(reducedMatcher.matches ? .5 : sceneProgress));
        sceneElement.style.setProperty('--sticky', String(reducedMatcher.matches ? .5 : stickyProgress));
        const travelPath = sceneElement.querySelector<SVGPathElement>('[data-travel-path]');
        const pathTraveler = sceneElement.querySelector<SVGGElement>('[data-path-traveler]');
        if (travelPath && pathTraveler) {
          const travelPosition = travelPath.getPointAtLength(travelPath.getTotalLength() * stickyProgress);
          pathTraveler.setAttribute('transform', `translate(${travelPosition.x} ${travelPosition.y})`);
        }
      }
      animationFrame = 0;
    };
    const scheduleScenes = () => { if (!animationFrame) animationFrame = requestAnimationFrame(updateScenes); };
    const revealObserver = new IntersectionObserver((observerEntries) => {
      for (const observerEntry of observerEntries) {
        if (observerEntry.isIntersecting) { observerEntry.target.setAttribute('data-revealed', ''); revealObserver.unobserve(observerEntry.target); }
      }
    }, { threshold:.12 });
    revealElements.forEach((revealElement) => revealObserver.observe(revealElement));
    containerElement.setAttribute('data-motion-ready', '');
    window.addEventListener('scroll', scheduleScenes, { passive:true });
    window.addEventListener('resize', scheduleScenes);
    reducedMatcher.addEventListener('change', scheduleScenes);
    const anchorElement = document.getElementById(window.location.hash.slice(1));
    if (anchorElement && containerElement.contains(anchorElement)) anchorElement.scrollIntoView({ behavior:'instant' });
    updateScenes();
    return () => {
      window.removeEventListener('scroll', scheduleScenes);
      window.removeEventListener('resize', scheduleScenes);
      reducedMatcher.removeEventListener('change', scheduleScenes);
      revealObserver.disconnect();
      cancelAnimationFrame(animationFrame);
      containerElement.removeAttribute('data-motion-ready');
    };
  }, [containerElement]);

  return attachContainer;
};
