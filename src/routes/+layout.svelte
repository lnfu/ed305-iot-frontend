<script lang="ts">
	import { onMount } from 'svelte';
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { createDeviceApi } from '#lib/api/client.js';
	import { actionLabel } from '#lib/action-label.js';
	import FailureDialog from '#lib/components/FailureDialog.svelte';
	import OfflineScreen from '#lib/components/OfflineScreen.svelte';
	import { DeviceFeed } from '#lib/device-feed.svelte.js';
	import { setLight } from '#lib/light-context.js';
	import { LightRemote } from '#lib/light-remote.svelte.js';
	import { locales, localizeHref } from '#lib/paraglide/runtime.js';
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const DEVICE_ID = 'main';
	const remote = new LightRemote(createDeviceApi(), DEVICE_ID);
	const feed = new DeviceFeed(DEVICE_ID);
	setLight({ remote, feed });

	const failedTap = $derived.by(() => {
		if (remote.feedback?.status !== 'failed') return;
		const { action } = remote.feedback;
		const isHold = action.action === 'start_adjust' || action.action === 'stop_adjust';
		return isHold ? undefined : action;
	});

	onMount(() => {
		feed.connect();
		return () => feed.close();
	});
</script>

<svelte:window
	onpagehide={() => feed.close()}
	onpageshow={({ persisted }: PageTransitionEvent) => persisted && feed.connect()}
/>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{#if feed.offline}
	<OfflineScreen onreconnect={() => feed.connect()} />
{:else}
	{@render children()}
	{#if failedTap}
		<FailureDialog
			label={actionLabel(failedTap)}
			onretry={() => remote.retry()}
			ondismiss={() => remote.dismiss()}
		/>
	{/if}
{/if}

<div style="display:none">
	{#each locales as locale (locale)}
		<a href={resolve(localizeHref(page.url.pathname, { locale }) as Path)}>{locale}</a>
	{/each}
</div>
