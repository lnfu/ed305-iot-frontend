<script lang="ts">
	import type { Snippet } from 'svelte';
	import { resolve } from '$app/paths';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import Icon from './Icon.svelte';

	let { to, children }: { to: '/more' | '/more/keys'; children: Snippet } = $props();
</script>

<a
	href={resolve(localizeHref(to) as typeof to)}
	class="flex h-13 shrink-0 items-center justify-center gap-1 text-[15px] text-key-ink"
>
	{@render children()}
	<Icon size={18} stroke-width="2"><path d="m9 5 7 7-7 7" /></Icon>
</a>
