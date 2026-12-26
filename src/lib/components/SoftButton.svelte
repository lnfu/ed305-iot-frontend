<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';

	let { class: className = 'bg-soft', children, ...rest }: HTMLButtonAttributes = $props();
</script>

<button
	type="button"
	class={['h-12 rounded-[14px] font-medium active:brightness-90', className]}
	{...rest}
>
	{@render children?.()}
</button>
