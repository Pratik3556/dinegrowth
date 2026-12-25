import { useEffect, useRef } from 'react';

const REVEAL_GROUPS = [
  '.hero > div:first-child > *',
  '.bento > .tile',
  '.channels > *',
  '.sectionhead > *',
  '.about > div',
  '.reality-top > div',
  '.gap-grid > .gap-card',
  '.policy-grid > .gap-card',
  '.home-cards > .home-card',
  '.photo-pair > *',
  '.spotlight > div',
  '.moments-grid > .moment-card',
  '.servicegrid > .service',
  '.segment-grid > .service',
  '.spotlight-row > *',
  '.format-list > .format-item',
  '.steps > .step',
  '.phase-list > .phase-card',
  '.plans > .plan',
  '.faqgrid > div:first-child',
  '.faqgrid details',
  '.contact > div',
  '.contact form > *',
  '.ctaband > *',
  '.footer > *',
];

const CARD_GROUPS = new Set([
  '.bento > .tile',
  '.gap-grid > .gap-card',
  '.policy-grid > .gap-card',
  '.home-cards > .home-card',
  '.photo-pair > *',
  '.moments-grid > .moment-card',
  '.servicegrid > .service',
  '.segment-grid > .service',
  '.steps > .step',
  '.plans > .plan',
  '.channels > *',
]);

export function useScrollReveal(routeKey: string) {
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches || !('IntersectionObserver' in window)) {
      return;
    }

    const targets = new Set<Element>();

    REVEAL_GROUPS.forEach((selector) => {
      const rows = new Map<number, number>();
      document.querySelectorAll(selector).forEach((el, i) => {
        if (targets.has(el)) return;
        let delay = 0;

        if (selector === '.footer > *') {
          delay = Math.min(i % 6, 5) * 65;
        } else if (CARD_GROUPS.has(selector)) {
          const top = el.getBoundingClientRect().top;
          let row = [...rows.keys()].find((y) => Math.abs(y - top) < 8);
          if (row === undefined) row = top;
          const index = rows.get(row) || 0;
          delay = Math.min(index, 5) * 65;
          rows.set(row, index + 1);
        }

        targets.add(el);
        el.classList.remove('visible');
        el.classList.add('reveal');
        (el as HTMLElement).style.setProperty('--reveal-delay', `${delay}ms`);
      });
    });

    document.querySelectorAll('.mini-chart i').forEach((el, i) => {
      (el as HTMLElement).style.setProperty('--bar', String(i));
    });

    const word = document.querySelector('.footword');
    if (word) {
      word.classList.remove('visible');
      targets.add(word);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -12px 0px' },
    );

    document.documentElement.classList.add('motion-ready');
    void document.documentElement.offsetWidth;
    targets.forEach((el) => observer.observe(el));

    const main = document.querySelector('main');
    const handleFocusIn = (e: Event) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const revealEl = target.closest('.reveal');
      if (revealEl) {
        revealEl.classList.add('visible');
        observer.unobserve(revealEl);
      }
    };
    main?.addEventListener('focusin', handleFocusIn);

    let pending = false;
    let rafId = 0;
    const updateProgress = () => {
      const progressEl = progressRef.current;
      if (progressEl) {
        const total =
          document.documentElement.scrollHeight - window.innerHeight;
        const ratio = Math.max(
          0,
          Math.min(1, total > 0 ? window.scrollY / total : 0),
        );
        progressEl.style.transform = `scaleX(${ratio})`;
      }
      pending = false;
    };

    const requestUpdate = () => {
      if (!pending) {
        pending = true;
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    updateProgress();

    const handleReducedChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        document.documentElement.classList.remove('motion-ready');
        observer.disconnect();
      }
    };
    reduced.addEventListener?.('change', handleReducedChange);

    return () => {
      observer.disconnect();
      main?.removeEventListener('focusin', handleFocusIn);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      window.cancelAnimationFrame(rafId);
      reduced.removeEventListener?.('change', handleReducedChange);
    };
  }, [routeKey]);

  return progressRef;
}
