<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import Icon from './Icon.svelte';
	import PressKey from './PressKey.svelte';

	let { onreconnect }: { onreconnect: () => void } = $props();
</script>

<main role="alert" class="mx-auto flex min-h-dvh max-w-md flex-col px-6 pb-3">
	<div aria-hidden="true" class="relative h-74 shrink-0">
		<svg
			width="200"
			height="280"
			viewBox="0 0 200 280"
			class="absolute left-1/2 -translate-x-1/2 text-lamp-off"
		>
			<path d="M100 0v130" stroke="currentColor" stroke-width="5" />
			<g transform="translate(-173.6 62) scale(1.6)">
				<circle cx="171" cy="92" r="15" class="fill-bulb-off" />
				<path
					d="M163 42h16a5 5 0 0 1 5 5v5c22 5 36 20 39 36a4 4 0 0 1-4 5H123a4 4 0 0 1-4-5c3-16 17-31 39-36v-5a5 5 0 0 1 5-5z"
					fill="currentColor"
				/>
			</g>
		</svg>
		<span
			class="absolute top-45 left-1/2 ml-9 flex size-15 items-center justify-center rounded-full border-4 border-canvas bg-bad text-bad-ink"
		>
			<Icon size={28} stroke-width="2">
				<path
					d="M5 12.5a10 10 0 0 1 3.5-2.2M19 12.5a10 10 0 0 0-5-2.4M8.5 16a5 5 0 0 1 7 0M2 9a15 15 0 0 1 4.5-2.9M22 9a15 15 0 0 0-11.3-3.9M12 20v.01M3 3l18 18"
				/>
			</Icon>
		</span>
	</div>
	<h1 class="text-center text-[26px]/[1.35] font-bold">{m.device_offline()}</h1>
	<p class="mt-1 mb-6 text-center text-sub">{m.offline_check()}</p>
	<ul class="rounded-3xl bg-sheet px-5 py-2 text-[17px]">
		<li class="flex min-h-14 items-center gap-3.5">
			<Icon size={24} stroke-width="1.75" class="shrink-0 text-sub">
				<path d="M9 3v5M15 3v5M6.5 8h11v3.5a5.5 5.5 0 0 1-11 0zM12 17v4" />
			</Icon>
			{m.offline_check_power()}
		</li>
		<li class="flex min-h-14 items-center gap-3.5">
			<Icon size={24} stroke-width="1.75" class="shrink-0 text-sub">
				<path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M2 9a15 15 0 0 1 20 0M12 20v.01" />
			</Icon>
			{m.offline_check_wifi()}
		</li>
	</ul>
	<div class="mt-auto pt-6 pb-3.5">
		<PressKey
			tone="on"
			class="h-15.5 w-full rounded-[20px] text-lg font-bold"
			onclick={onreconnect}
		>
			<span class="absolute inset-0 flex items-center justify-center">{m.reconnect()}</span>
		</PressKey>
	</div>
</main>
