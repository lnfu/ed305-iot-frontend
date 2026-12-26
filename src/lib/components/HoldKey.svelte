<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import RoundKey from './RoundKey.svelte';

	type Props = HTMLButtonAttributes & {
		onhold: () => void;
		onrelease: () => void;
		onleave?: () => void;
	};

	let { onhold, onrelease, onleave = onrelease, class: className, ...rest }: Props = $props();

	function onkeydown(event: KeyboardEvent) {
		if (event.repeat || (event.key !== 'Enter' && event.key !== ' ')) return;
		event.preventDefault();
		onhold();
	}
</script>

<RoundKey
	class={['touch-none', className]}
	onpointerdown={(event: PointerEvent) => event.button === 0 && onhold()}
	onpointerup={onrelease}
	onpointerleave={onleave}
	onpointercancel={onleave}
	oncontextmenu={(event: MouseEvent) => event.preventDefault()}
	{onkeydown}
	onkeyup={onrelease}
	onblur={onleave}
	{...rest}
/>
