<script lang="ts">
	import { resolve } from '$app/paths';
	import SoftButton from '#lib/components/SoftButton.svelte';
	import SubPage from '#lib/components/SubPage.svelte';
	import { getLight } from '#lib/light-context.js';
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';

	const { remote } = getLight();

	const KEYS = ['RGB', 'AID', 'CENTER', 'COL', 'LIGHT'] as const;
	const PRESSES = [
		{ press: 'short', label: m.short_press },
		{ press: 'long', label: m.long_press }
	] as const;
</script>

<SubPage title={m.unknown_keys()} backHref={resolve(localizeHref('/more') as '/more')}>
	<div class="flex flex-col gap-3">
		{#each KEYS as key (key)}
			<div role="group" aria-label={key} class="grid grid-cols-[84px_1fr_1fr] items-center gap-2">
				<span class="font-medium">{key}</span>
				{#each PRESSES as { press, label } (press)}
					<SoftButton onclick={() => remote.send({ action: 'send_key', key, press })}>
						{label()}
					</SoftButton>
				{/each}
			</div>
		{/each}
	</div>
</SubPage>
