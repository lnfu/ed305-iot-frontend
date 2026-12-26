<script lang="ts">
	import type { Snippet } from 'svelte';
	import { actionLabel } from '#lib/action-label.js';
	import { getLight } from '#lib/light-context.js';
	import { m } from '#lib/paraglide/messages.js';
	import Icon from './Icon.svelte';

	interface Props {
		title: string;
		backHref: string;
		children: Snippet;
	}

	let { title, backHref, children }: Props = $props();

	const { remote, feed } = getLight();
	const sent = $derived(remote.feedback?.status === 'sent' ? remote.feedback.action : undefined);
	const shown = $derived(sent ?? feed.device?.last_action?.action);
</script>

<svelte:head>
	<title>{title}</title>
</svelte:head>

<main class="mx-auto flex min-h-dvh max-w-md flex-col gap-1.5 px-6 py-3">
	<header class="-ml-3 flex min-h-12 items-center gap-1">
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
		<a href={backHref} aria-label={m.back()} class="flex size-11 items-center justify-center">
			<Icon size={24}><path d="m15 5-7 7 7 7" /></Icon>
		</a>
		<h1 class="text-2xl/[1.3] font-bold">{title}</h1>
	</header>
	<p role="status" class="flex min-h-12 items-center text-[15px] text-sub">
		{sent ? m.status_sent() : m.status_last()}<span class="font-medium text-ink">
			{shown ? actionLabel(shown) : m.status_none()}
		</span>
	</p>
	{@render children()}
</main>
