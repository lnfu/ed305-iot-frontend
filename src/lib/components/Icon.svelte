<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';

	let {
		size,
		class: className,
		children,
		...rest
	}: SVGAttributes<SVGElement> & { size: number } = $props();
</script>

<svg
	aria-hidden="true"
	class={['shrink-0', className]}
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2.25"
	stroke-linecap="round"
	stroke-linejoin="round"
	{...rest}
>
	{@render children?.()}
</svg>
