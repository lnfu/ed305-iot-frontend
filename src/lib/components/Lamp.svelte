<script lang="ts">
	let { lit = false }: { lit?: boolean } = $props();

	const id = $props.id();
</script>

<svg
	aria-hidden="true"
	width="342"
	height="420"
	viewBox="0 0 342 420"
	class={[
		'absolute left-1/2 max-w-none origin-top -translate-x-1/2 scale-[.82]',
		lit ? 'top-0 text-lamp-on' : '-top-[11.5px] text-lamp-off'
	]}
>
	<defs>
		<linearGradient id="{id}-beam" x2="0" y2="1">
			<stop stop-color="var(--color-beam)" />
			<stop offset="1" stop-color="var(--color-beam)" stop-opacity="0" />
		</linearGradient>
		<linearGradient id="{id}-sheen">
			<stop stop-color="#fff" stop-opacity="0" />
			<stop offset=".3" stop-color="#fff" stop-opacity=".22" />
			<stop offset=".6" stop-color="#fff" stop-opacity="0" />
		</linearGradient>
	</defs>
	{#if lit}
		<path d="M124.1 92h93.8l55.7 200H68.4z" fill="url(#{id}-beam)" />
	{/if}
	<path d="M171-24v70" stroke="currentColor" stroke-width="4" />
	<circle cx="171" cy="92" r="15" class={lit ? 'fill-bulb-on' : 'fill-bulb-off'} />
	<path
		d="M163 42h16a5 5 0 0 1 5 5v5c22 5 36 20 39 36a4 4 0 0 1-4 5H123a4 4 0 0 1-4-5c3-16 17-31 39-36v-5a5 5 0 0 1 5-5z"
		fill="currentColor"
	/>
	<path
		d="M119 88c3-16 17-31 39-36h26c22 5 36 20 39 36a4 4 0 0 1-4 5H123a4 4 0 0 1-4-5z"
		fill="url(#{id}-sheen)"
	/>
</svg>
