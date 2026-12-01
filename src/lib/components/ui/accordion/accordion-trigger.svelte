<script lang="ts">
	import { Accordion as AccordionPrimitive } from "bits-ui";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import { cn, type WithoutChild } from "$lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		level = 3,
		children,
		...restProps
	}: WithoutChild<AccordionPrimitive.TriggerProps> & {
		level?: AccordionPrimitive.HeaderProps["level"];
	} = $props();
</script>

<AccordionPrimitive.Header {level} class="flex">
	<AccordionPrimitive.Trigger
		data-slot="accordion-trigger"
		bind:ref
		class={cn(
			// Brand accordion (docs/redesign-plan.md §6.4): neutral round + that turns to ×
			"group/acc focus-visible:outline-2 focus-visible:outline-gold-400 flex flex-1 items-center justify-between gap-4 rounded-inner py-4 text-left text-sm font-medium outline-none transition-all disabled:pointer-events-none disabled:opacity-50",
			className
		)}
		{...restProps}
	>
		{@render children?.()}
		<span
			class="pointer-events-none grid size-8 shrink-0 place-items-center rounded-full bg-current/8 transition-[transform,background-color] duration-300 group-hover/acc:bg-current/14 group-data-[state=open]/acc:rotate-45 group-data-[state=open]/acc:bg-current/14"
		>
			<PlusIcon class="size-4 opacity-70" />
		</span>
	</AccordionPrimitive.Trigger>
</AccordionPrimitive.Header>
