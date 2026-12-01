import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Teach tailwind-merge the brand tokens from app.css so overrides like
// `rounded-full` vs `rounded-card` resolve to the last one passed.
const twMerge = extendTailwindMerge({
	extend: {
		theme: {
			radius: ['inner', 'card', 'panel', 'control'],
			shadow: ['glow-gold', 'glow-soft']
		},
		classGroups: {
			'bg-image': ['bg-gold-gradient']
		}
	}
});

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}
