<script lang="ts">
	import { onDestroy, type Snippet } from 'svelte';
	import { resolve } from '$app/paths';
	import { actionLabel } from '#lib/action-label.js';
	import HoldKey from '#lib/components/HoldKey.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Lamp from '#lib/components/Lamp.svelte';
	import RoundKey from '#lib/components/RoundKey.svelte';
	import { groupLabel } from '#lib/group.js';
	import { HoldAdjust, type Direction } from '#lib/hold-adjust.svelte.js';
	import { getLight } from '#lib/light-context.js';
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';

	const { remote } = getLight();
	const adjust = new HoldAdjust(remote);

	const progress: Record<Direction, () => string> = {
		dimmer: m.getting_dimmer,
		brighter: m.getting_brighter,
		warmer: m.getting_warmer,
		cooler: m.getting_cooler
	};

	const hint = $derived.by(() => {
		if (adjust.direction) return progress[adjust.direction]();
		if (!remote.feedback) return m.hold_to_adjust();
		const { action, status } = remote.feedback;
		const label = actionLabel(action);
		return status === 'sent' ? m.sent({ label }) : m.not_delivered({ label });
	});

	onDestroy(() => adjust.stop());
</script>

{#snippet powerKey(tone: 'on' | 'off', label: string, action: 'turn_on' | 'turn_off')}
	<RoundKey
		{tone}
		class="relative aspect-square w-full overflow-hidden text-[22px]/[1.3] font-semibold"
		onclick={() => remote.send({ action })}
	>
		<Lamp lit={tone === 'on'} />
		<span class="absolute inset-x-0 top-[61.5%]">{label}</span>
	</RoundKey>
{/snippet}

{#snippet holdKey(direction: Direction, label: string, icon: Snippet)}
	<HoldKey
		class="flex size-24 flex-col items-center justify-center gap-[5px] text-[17px]/[1.25] font-medium"
		onhold={() => adjust.start(direction)}
		onrelease={() => adjust.stop(direction)}
	>
		<Icon size={26} stroke-width="1.75">{@render icon()}</Icon>
		{label}
	</HoldKey>
{/snippet}

{#snippet dimmerIcon()}
	<circle cx="12" cy="12" r="3" />
	<path
		d="M12 5.500v.01M12 18.500v.01M5.500 12h.01M18.500 12h.01M7.400 7.400v.01M16.600 16.600v.01M7.400 16.600v.01M16.600 7.400v.01"
	/>
{/snippet}

{#snippet brighterIcon()}
	<circle cx="12" cy="12" r="4.5" />
	<path
		d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"
	/>
{/snippet}

{#snippet warmerIcon()}
	<path
		d="M12 3c1 3.5 5.5 5.5 5.5 10.5a5.5 5.5 0 0 1-11 0c0-2 1-3.300 2-4.500.5 1.500 1.200 2 2 2.500C10.500 8.500 10.800 5.500 12 3z"
	/>
{/snippet}

{#snippet coolerIcon()}
	<path
		d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.500 4.500 12 7l2.500-2.500M9.500 19.500 12 17l2.500 2.500"
	/>
{/snippet}

<svelte:head>
	<title>{m.app_title()}</title>
</svelte:head>

<main class="mx-auto flex min-h-dvh max-w-md flex-col gap-1 px-6 py-3">
	<h1 class="sr-only">{m.light_control()}</h1>
	<p class="flex min-h-12 items-center justify-center font-medium">
		{remote.group === 'all' ? '' : groupLabel(remote.group)}
	</p>
	<div class="flex flex-1 flex-col items-center justify-center gap-6">
		<div role="group" aria-label={m.power()} class="pair mb-4">
			{@render powerKey('on', m.turn_on(), 'turn_on')}
			{@render powerKey('off', m.turn_off(), 'turn_off')}
		</div>
		<div role="group" aria-label={m.brightness()} class="pair">
			{@render holdKey('dimmer', m.dimmer(), dimmerIcon)}
			{@render holdKey('brighter', m.brighter(), brighterIcon)}
		</div>
		<div role="group" aria-label={m.color_temperature()} class="pair">
			{@render holdKey('warmer', m.warmer(), warmerIcon)}
			{@render holdKey('cooler', m.cooler(), coolerIcon)}
		</div>
		<p role="status" class="mt-1 text-sm/[1.4] text-sub">{hint}</p>
	</div>
	<a
		href={resolve(localizeHref('/more') as '/more')}
		class="flex h-13 shrink-0 items-center justify-center gap-1 font-medium"
	>
		{m.more()}
		<Icon size={18} stroke-width="2"><path d="m9 5 7 7-7 7" /></Icon>
	</a>
</main>

<style>
	.pair {
		display: grid;
		width: 100%;
		grid-template-columns: repeat(2, minmax(0, 156px));
		justify-content: center;
		justify-items: center;
		gap: 18px;
	}
</style>
