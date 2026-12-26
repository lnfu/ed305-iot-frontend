<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { SAVE_HOLD_MS, type Scene, type ScenePress } from '../scene-press.svelte.js';
	import HoldKey from './HoldKey.svelte';

	interface Props {
		scene: Scene;
		press: ScenePress;
		describedby: string;
	}

	let { scene, press, describedby }: Props = $props();
</script>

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
		class="size-full font-medium"
		aria-label={m.scene({ number: scene })}
		aria-describedby={describedby}
		onhold={() => press.start(scene)}
		onrelease={() => press.release(scene)}
		onleave={() => press.cancel(scene)}
	>
		{scene}
	</HoldKey>
</div>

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
