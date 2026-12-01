import type { Action } from 'svelte/action';

/**
 * The site's one entrance: a blur-fade. Content resolves into focus rather
 * than sliding in. Every section uses these numbers so the page shares a
 * single cadence. (Same values as the BlurFade used on haru-veil.)
 */
export const REVEAL = {
	/** How long one element takes to resolve, ms. */
	duration: 550,
	/** Vertical travel, px. Small on purpose: focus pulling, not sliding. */
	offset: 10,
	/** Starting blur. */
	blur: '8px',
	/** How far into the viewport an element must come before it starts. */
	margin: '-64px',
	/** Gap between adjacent items in a group, ms. */
	step: 70,
	/** Gap between a heading and the body that follows it, ms. */
	lede: 120
} as const;

/** Delay for item `index` of a group. Capped so long lists never leave people waiting. */
export function stagger(index: number, base = 0): number {
	return base + Math.min(index, 7) * REVEAL.step;
}

/**
 * Blur-fade an element in the first time it scrolls into view.
 * The hidden state is only applied once JS runs, so prerendered HTML
 * (and visitors without JS or with reduced motion) always shows the content.
 */
export const reveal: Action<HTMLElement, number | undefined> = (node, delay = 0) => {
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	node.style.setProperty('--ds-delay', `${40 + delay}ms`);
	node.style.setProperty('--ds-reveal-duration', `${REVEAL.duration}ms`);
	node.style.setProperty('--ds-reveal-offset', `${-REVEAL.offset}px`);
	node.style.setProperty('--ds-reveal-blur', REVEAL.blur);
	node.classList.add('ds-reveal');

	const observer = new IntersectionObserver(
		([entry]) => {
			if (entry.isIntersecting) {
				node.classList.add('ds-in');
				observer.disconnect();
			}
		},
		{ rootMargin: `0px 0px ${REVEAL.margin} 0px`, threshold: 0.1 }
	);
	observer.observe(node);

	return { destroy: () => observer.disconnect() };
};
