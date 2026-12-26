<script lang="ts">
	let { lit = false, viewBox = '0 0 156 156' }: { lit?: boolean; viewBox?: string } = $props();
</script>

<svg
	aria-hidden="true"
	{viewBox}
	class={['absolute inset-0 size-full', lit ? 'text-lamp-on' : 'text-lamp-off']}
>
	{#if lit}
		<path d="M44 70h68l30 90H14z" class="fill-beam" />
	{/if}
	<circle cx="78" cy="70" r="11" class={lit ? 'fill-bulb-on' : 'fill-bulb-off'} />
	<path d="M78 0v38" stroke="currentColor" stroke-width="3" />
	<path
		transform="translate(-45.12 4) scale(.72)"
		d="M163 42h16a5 5 0 0 1 5 5v5c22 5 36 20 39 36a4 4 0 0 1-4 5H123a4 4 0 0 1-4-5c3-16 17-31 39-36v-5a5 5 0 0 1 5-5z"
		fill="currentColor"
	/>
</svg>
