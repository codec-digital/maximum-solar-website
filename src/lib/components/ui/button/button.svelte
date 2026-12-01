<script lang="ts" module>
	import { cn, type WithElementRef } from "$lib/utils.js";
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from "svelte/elements";
	import { type VariantProps, tv } from "tailwind-variants";

	export const buttonVariants = tv({
		// Brand buttons (docs/redesign-plan.md §6): flat pills, glow on hover only.
		base: "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold-400 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold outline-none transition-[box-shadow,background-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
		variants: {
			variant: {
				default: "bg-gold-gradient text-[#1f1400] hover:shadow-glow-gold focus-visible:shadow-glow-gold",
				destructive:
					"bg-destructive hover:bg-destructive/90 dark:bg-destructive/60 text-white",
				outline:
					"bg-current/8 backdrop-blur-md hover:bg-current/12 hover:shadow-glow-soft",
				secondary: "bg-secondary text-secondary-foreground hover:shadow-glow-soft",
				ghost: "hover:bg-current/8",
				link: "rounded-none text-primary underline-offset-4 hover:underline",
			},
			size: {
				default: "h-10 px-5 has-[>svg]:px-4",
				sm: "h-9 gap-1.5 px-4 has-[>svg]:px-3",
				lg: "h-12 px-7 text-base has-[>svg]:px-6",
				icon: "size-10",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	});

	export type ButtonVariant = VariantProps<typeof buttonVariants>["variant"];
	export type ButtonSize = VariantProps<typeof buttonVariants>["size"];

	export type ButtonProps = WithElementRef<HTMLButtonAttributes> &
		WithElementRef<HTMLAnchorAttributes> & {
			variant?: ButtonVariant;
			size?: ButtonSize;
		};
</script>

<script lang="ts">
	let {
		class: className,
		variant = "default",
		size = "default",
		ref = $bindable(null),
		href = undefined,
		type = "button",
		disabled,
		children,
		...restProps
	}: ButtonProps = $props();
</script>

{#if href}
	<a
		bind:this={ref}
		data-slot="button"
		class={cn(buttonVariants({ variant, size }), className)}
		href={disabled ? undefined : href}
		aria-disabled={disabled}
		role={disabled ? "link" : undefined}
		tabindex={disabled ? -1 : undefined}
		{...restProps}
	>
		{@render children?.()}
	</a>
{:else}
	<button
		bind:this={ref}
		data-slot="button"
		class={cn(buttonVariants({ variant, size }), className)}
		{type}
		{disabled}
		{...restProps}
	>
		{@render children?.()}
	</button>
{/if}
