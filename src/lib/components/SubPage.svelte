<script lang="ts">
	import type { Snippet } from 'svelte';
	import { resolve } from '$app/paths';
	import { actionLabel } from '#lib/action-label.js';
	import { getLight } from '#lib/light-context.js';
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import Icon from './Icon.svelte';

	interface Props {
		title: string;
		backTo: '/' | '/more';
		children: Snippet;
		footer?: Snippet;
	}

	let { title, backTo, children, footer }: Props = $props();

	const { remote, feed } = getLight();
	const sent = $derived(remote.feedback?.status === 'sent' ? remote.feedback.action : undefined);
	const shown = $derived(sent ?? feed.device?.last_action?.action);
</script>

<svelte:head>
	<title>{title}</title>
</svelte:head>

<main class="mx-auto flex min-h-dvh max-w-md flex-col gap-1.5 px-6 py-3">
	<header class="-ml-3 flex min-h-12 items-center gap-1">
		<a
			href={resolve(localizeHref(backTo) as typeof backTo)}
			aria-label={m.back()}
			class="flex size-11 items-center justify-center"
		>
			<Icon size={24}><path d="m15 5-7 7 7 7" /></Icon>
		</a>
		<h1 class="text-2xl/[1.3] font-bold">{title}</h1>
	</header>
	{@render children()}
	<p role="status" class="mt-auto text-center text-sm/[1.4] text-sub">
		{sent ? m.status_sent() : m.status_last()}{shown ? actionLabel(shown) : m.status_none()}
	</p>
	{@render footer?.()}
</main>
