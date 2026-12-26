<script lang="ts">
	import Lamp from '#lib/components/Lamp.svelte';
	import PressKey from '#lib/components/PressKey.svelte';
	import { m } from '#lib/paraglide/messages.js';
</script>

<svelte:head>
	<title>{m.app_title()}</title>
</svelte:head>

<main class="mx-auto flex h-dvh max-w-md flex-col px-6 py-3">
	<h1 class="sr-only">{m.light_control()}</h1>
	<div class="flex min-h-0 flex-1 flex-col justify-center-safe gap-4 px-7.5">
		<PressKey tone="on" class="h-60 min-h-39 rounded-[26px]">
			<Lamp lit />
			<span class="absolute inset-x-0 bottom-6.5 text-[28px]/[1.3] font-semibold tracking-[.06em]">
				{m.turn_on()}
			</span>
		</PressKey>
		<PressKey tone="off" class="h-37 min-h-31 rounded-[26px]">
			<Lamp />
			<span class="absolute inset-x-0 bottom-4 text-[22px]/[1.3] font-semibold tracking-[.06em]">
				{m.turn_off()}
			</span>
		</PressKey>
	</div>
</main>
