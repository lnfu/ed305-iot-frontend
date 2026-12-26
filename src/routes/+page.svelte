<script lang="ts">
	import { createDeviceApi } from '#lib/api/client.js';
	import Lamp from '#lib/components/Lamp.svelte';
	import PressKey from '#lib/components/PressKey.svelte';
	import { LightRemote } from '#lib/light-remote.svelte.js';
	import { m } from '#lib/paraglide/messages.js';

	const remote = new LightRemote(createDeviceApi(), 'main');

	const hint = $derived.by(() => {
		if (!remote.feedback) return '';
		const { label, status } = remote.feedback;
		return status === 'sent' ? m.sent({ label }) : m.not_delivered({ label });
	});
</script>

<svelte:head>
	<title>{m.app_title()}</title>
</svelte:head>

<main class="mx-auto flex h-dvh max-w-md flex-col px-6 py-3">
	<h1 class="sr-only">{m.light_control()}</h1>
	<div class="flex min-h-0 flex-1 flex-col justify-center-safe gap-4 px-7.5">
		<PressKey
			tone="on"
			class="h-60 min-h-39 rounded-[26px]"
			onclick={() => remote.send({ group: 'all', action: 'turn_on' }, m.turn_on())}
		>
			<Lamp lit />
			<span class="absolute inset-x-0 bottom-6.5 text-[28px]/[1.3] font-semibold tracking-[.06em]">
				{m.turn_on()}
			</span>
		</PressKey>
		<PressKey
			tone="off"
			class="h-37 min-h-31 rounded-[26px]"
			onclick={() => remote.send({ group: 'all', action: 'turn_off' }, m.turn_off())}
		>
			<Lamp />
			<span class="absolute inset-x-0 bottom-4 text-[22px]/[1.3] font-semibold tracking-[.06em]">
				{m.turn_off()}
			</span>
		</PressKey>
		<p role="status" class="mt-2 min-h-5 text-center text-sm text-sub">{hint}</p>
	</div>
</main>
