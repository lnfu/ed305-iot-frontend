<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Direction } from '../hold-adjust.svelte.js';
	import PressKey from './PressKey.svelte';

	interface Props {
		direction: Direction;
		label: string;
		side: 'left' | 'right';
		onhold: () => void;
		onrelease: () => void;
		icon: Snippet;
	}

	const ICON_SIZE: Record<Direction, number> = { dimmer: 20, brighter: 26, warmer: 24, cooler: 24 };

	let { direction, label, side, onhold, onrelease, icon }: Props = $props();

	function onkeydown(event: KeyboardEvent) {
		if (event.repeat || (event.key !== 'Enter' && event.key !== ' ')) return;
		event.preventDefault();
		onhold();
	}
</script>

<PressKey
	tone={direction}
	class={[
		'h-15.5 touch-none text-lg font-medium [-webkit-touch-callout:none]',
		side === 'left' ? 'rounded-[20px_5px_5px_20px]' : 'rounded-[5px_20px_20px_5px]'
	]}
	onpointerdown={(event: PointerEvent) => event.button === 0 && onhold()}
	onpointerup={onrelease}
	onpointerleave={onrelease}
	onpointercancel={onrelease}
	oncontextmenu={(event: MouseEvent) => event.preventDefault()}
	{onkeydown}
	onkeyup={onrelease}
	onblur={onrelease}
>
	<span
		class={[
			'absolute inset-0 flex items-center gap-3 px-4',
			side === 'right' && 'flex-row-reverse'
		]}
	>
		<svg
			aria-hidden="true"
			width="26"
			height={ICON_SIZE[direction]}
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2.25"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			{@render icon()}
		</svg>
		{label}
	</span>
</PressKey>
