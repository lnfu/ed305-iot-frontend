<script lang="ts">
	import { resolve } from '$app/paths';
	import Icon from '#lib/components/Icon.svelte';
	import SoftButton from '#lib/components/SoftButton.svelte';
	import SubPage from '#lib/components/SubPage.svelte';
	import { groupLabel, GROUPS } from '#lib/group.js';
	import { getLight } from '#lib/light-context.js';
	import type { Command } from '#lib/light-remote.svelte.js';
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';

	const { remote } = getLight();
	let saving = $state(false);

	const SCENES = [1, 2] as const;
	const PRESETS = [0, 1, 2] as const;

	function saveScene(scene: (typeof SCENES)[number]) {
		saving = false;
		void remote.send({ action: 'save_scene', scene });
	}
</script>

{#snippet command(label: string | number, command: Command, name?: string)}
	<SoftButton aria-label={name} onclick={() => remote.send(command)}>{label}</SoftButton>
{/snippet}

<SubPage title={m.more()} backHref={resolve(localizeHref('/') as '/')}>
	<div class="flex flex-col gap-4.5">
		<section class="flex flex-col gap-2">
			<h2 class="text-[15px] font-medium text-sub">{m.group_heading()}</h2>
			<div class="grid grid-cols-4 gap-1 rounded-2xl bg-soft p-1">
				{#each GROUPS as group (group)}
					<button
						type="button"
						aria-pressed={remote.group === group}
						onclick={() => (remote.group = group)}
						class="h-11 rounded-xl font-medium aria-pressed:bg-ink aria-pressed:text-canvas"
					>
						{groupLabel(group)}
					</button>
				{/each}
			</div>
		</section>
		<section class="flex flex-col gap-2">
			<h2 class="text-[15px] font-medium text-sub">{m.brightness()}</h2>
			<div class="grid grid-cols-3 gap-2">
				{@render command(m.brightest(), { action: 'set_brightness', level: 'max' })}
				{@render command(m.darkest(), { action: 'set_brightness', level: 'min' })}
				{@render command(m.night_light(), { action: 'night_light' })}
			</div>
		</section>
		<section class="flex flex-col gap-2">
			<h2 class="text-[15px] font-medium text-sub">{m.color_temperature()}</h2>
			<div class="grid grid-cols-3 gap-2">
				{#each PRESETS as preset (preset)}
					{@render command(
						preset + 1,
						{ action: 'set_color_preset', preset },
						m.color_preset({ number: preset + 1 })
					)}
				{/each}
			</div>
		</section>
		<section class="flex flex-col gap-2">
			<h2 class="text-[15px] font-medium text-sub">{m.scenes()}</h2>
			<div class="grid grid-cols-3 gap-2">
				{#each SCENES as scene (scene)}
					{#if saving}
						<SoftButton class="bg-bad text-bad-ink" onclick={() => saveScene(scene)}>
							{m.overwrite_scene({ number: scene })}
						</SoftButton>
					{:else}
						{@render command(scene, { action: 'recall_scene', scene }, m.scene({ number: scene }))}
					{/if}
				{/each}
				<SoftButton class="text-sub" onclick={() => (saving = !saving)}>
					{saving ? m.cancel() : m.save()}
				</SoftButton>
			</div>
		</section>
	</div>
	<a
		href={resolve(localizeHref('/more/keys') as '/more/keys')}
		class="mt-auto flex h-13 items-center justify-between border-t border-soft font-medium"
	>
		{m.unknown_keys()}
		<Icon size={18}><path d="m9 5 7 7-7 7" /></Icon>
	</a>
</SubPage>
