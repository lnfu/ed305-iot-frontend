<script lang="ts">
	import { onDestroy, type Snippet } from 'svelte';
	import NextLink from '#lib/components/NextLink.svelte';
	import RoundKey from '#lib/components/RoundKey.svelte';
	import SceneKey from '#lib/components/SceneKey.svelte';
	import SubPage from '#lib/components/SubPage.svelte';
	import { groupLabel, GROUPS } from '#lib/group.js';
	import { getLight } from '#lib/light-context.js';
	import type { Command } from '#lib/light-remote.svelte.js';
	import { m } from '#lib/paraglide/messages.js';
	import { ScenePress } from '#lib/scene-press.svelte.js';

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
		class="size-21 px-1.5 text-[15px]"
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
		<SceneKey {scene} {press} describedby="save-hint" />
	{/each}
	<p
		id="save-hint"
		class="flex size-21 flex-col items-center justify-center text-center text-[15px]/normal text-sub"
	>
		<span>{press.scene ? m.keep_holding() : m.hold_to_save()}</span>
		<span>{m.save_current_light()}</span>
	</p>
{/snippet}

<SubPage title={m.more()} backTo="/">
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
				class="relative h-12 text-[15px] text-sub after:absolute after:inset-x-0 after:-bottom-px after:h-[3px] aria-pressed:text-ink aria-pressed:after:bg-ink"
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
		<NextLink to="/more/keys">{m.unknown_keys()}</NextLink>
	{/snippet}
</SubPage>
