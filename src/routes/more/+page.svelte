<script lang="ts">
	import { onDestroy, type Snippet } from 'svelte';
	import { resolve } from '$app/paths';
	import HoldKey from '#lib/components/HoldKey.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import RoundKey from '#lib/components/RoundKey.svelte';
	import SubPage from '#lib/components/SubPage.svelte';
	import { groupLabel, GROUPS } from '#lib/group.js';
	import { getLight } from '#lib/light-context.js';
	import type { Command } from '#lib/light-remote.svelte.js';
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { SAVE_HOLD_MS, ScenePress } from '#lib/scene-press.svelte.js';

	const { remote } = getLight();
	const press = new ScenePress(remote);

	const SCENES = [1, 2] as const;
	const PRESETS = [0, 1, 2] as const;

	onDestroy(() => press.cancel());
</script>

{#snippet section(title: string, keys: Snippet)}
	<section class="flex flex-col gap-3.5">
		<h2 class="text-[15px] font-medium text-sub">{title}</h2>
		<div class="flex justify-between">{@render keys()}</div>
	</section>
{/snippet}

{#snippet command(label: string | number, command: Command, name?: string)}
	<RoundKey
		class="size-21 px-1.5 font-medium"
		aria-label={name}
		onclick={() => remote.send(command)}
	>
		{label}
	</RoundKey>
{/snippet}

{#snippet brightnessKeys()}
	{@render command(m.brightest(), { action: 'set_brightness', level: 'max' })}
	{@render command(m.darkest(), { action: 'set_brightness', level: 'min' })}
	{@render command(m.night_light(), { action: 'night_light' })}
{/snippet}

{#snippet presetKeys()}
	{#each PRESETS as preset (preset)}
		{@render command(
			preset + 1,
			{ action: 'set_color_preset', preset },
			m.color_preset({ number: preset + 1 })
		)}
	{/each}
{/snippet}

{#snippet sceneKeys()}
	{#each SCENES as scene (scene)}
		<div class="relative size-21">
			{#if press.scene === scene}
				<svg
					aria-hidden="true"
					viewBox="0 0 100 100"
					fill="none"
					stroke-width="4"
					class="pointer-events-none absolute -top-2 -left-2 size-25 max-w-none"
				>
					<circle cx="50" cy="50" r="47" class="stroke-line" />
					<circle
						cx="50"
						cy="50"
						r="47"
						pathLength="1"
						transform="rotate(-90 50 50)"
						class="arc stroke-ink"
						style:animation-duration="{SAVE_HOLD_MS}ms"
					/>
				</svg>
			{/if}
			<HoldKey
				class="size-21 px-1.5 font-medium"
				aria-label={m.scene({ number: scene })}
				aria-describedby="save-hint"
				onhold={() => press.start(scene)}
				onrelease={() => press.release(scene)}
				onleave={() => press.cancel(scene)}
			>
				{scene}
			</HoldKey>
		</div>
	{/each}
	<p
		id="save-hint"
		class="flex size-21 flex-col items-center justify-center text-center text-[15px]/normal text-sub"
	>
		<span>{press.scene ? m.keep_holding() : m.hold_to_save()}</span>
		<span>{m.save_current_light()}</span>
	</p>
{/snippet}

<SubPage title={m.more()} backHref={resolve(localizeHref('/') as '/')}>
	<div
		role="group"
		aria-label={m.group_heading()}
		class="-mx-6 mb-4 grid grid-cols-4 border-b border-line px-6"
	>
		{#each GROUPS as group (group)}
			<button
				type="button"
				aria-pressed={remote.group === group}
				onclick={() => (remote.group = group)}
				class="relative h-12 font-medium text-sub after:absolute after:inset-x-0 after:-bottom-px after:h-[3px] aria-pressed:text-ink aria-pressed:after:bg-ink"
			>
				{groupLabel(group)}
			</button>
		{/each}
	</div>
	<div class="flex flex-col gap-8.5">
		{@render section(m.brightness(), brightnessKeys)}
		{@render section(m.color_temperature(), presetKeys)}
		{@render section(m.scenes(), sceneKeys)}
	</div>
	{#snippet footer()}
		<a
			href={resolve(localizeHref('/more/keys') as '/more/keys')}
			class="flex h-13 shrink-0 items-center justify-center gap-1 font-medium"
		>
			{m.unknown_keys()}
			<Icon size={18} stroke-width="2"><path d="m9 5 7 7-7 7" /></Icon>
		</a>
	{/snippet}
</SubPage>

<style>
	.arc {
		stroke-dasharray: 1;
		animation: fill linear both;
	}

	@keyframes fill {
		from {
			stroke-dashoffset: 1;
		}

		to {
			stroke-dashoffset: 0;
		}
	}
</style>
