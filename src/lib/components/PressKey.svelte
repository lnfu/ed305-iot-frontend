<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';

	type Props = HTMLButtonAttributes & { tone: 'on' | 'off' };

	let { tone, class: className, children, ...rest }: Props = $props();
</script>

<button type="button" class={['key', className]} data-tone={tone} {...rest}>
	<span class="face">{@render children?.()}</span>
</button>

<style>
	.key {
		--shade: light-dark(rgb(50 60 85 / 0.06), rgb(0 0 0 / 0.16));
		position: relative;
		color: var(--key-ink);
	}

	.key::before {
		content: '';
		position: absolute;
		inset: 4px 0 0;
		border-radius: inherit;
		background: var(--key-edge);
		box-shadow:
			0 1px 1px var(--shade),
			0 2px 2px var(--shade),
			0 4px 4px var(--shade),
			0 8px 8px var(--shade),
			0 12px 12px var(--shade);
	}

	.face {
		position: absolute;
		inset: 0 0 4px;
		overflow: hidden;
		border-radius: inherit;
		background: var(--key-face);
	}

	.face::after {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: inherit;
		box-shadow: var(--key-shine);
	}

	.key:active .face {
		transform: translateY(2px);
	}

	@media (prefers-reduced-motion: no-preference) {
		.face {
			transition: transform 0.25s cubic-bezier(0.3, 0.7, 0.4, 1.5);
		}

		.key:active .face {
			transition-duration: 0.034s;
		}
	}

	[data-tone='on'] {
		--side: light-dark(#c68128, #956725);
		--front: light-dark(#e4a02f, #b68536);
		--key-ink: light-dark(#181b20, #13161c);
		--key-face: linear-gradient(
			light-dark(#ffd45f, #eac268),
			light-dark(#fdcb4d, #e7bb5e) 45%,
			light-dark(#fcc645, #e4b659)
		);
		--key-edge: linear-gradient(90deg, var(--side), var(--front) 8% 92%, var(--side));
		--key-shine:
			inset 0 1px 1px light-dark(rgb(255 255 255 / 0.65), rgb(255 255 255 / 0.38)),
			inset 0 -5px 7px -5px light-dark(rgb(150 85 0 / 0.38), rgb(110 60 0 / 0.42));
	}

	[data-tone='off'] {
		--side: light-dark(#090b0f, #121417);
		--front: light-dark(#17191f, #1d1f23);
		--key-ink: light-dark(#ffffff, #edeef1);
		--key-face: linear-gradient(
			light-dark(#33373f, #35383d),
			light-dark(#2d3038, #2f3237) 45%,
			light-dark(#2a2d34, #2c2e33)
		);
		--key-edge: linear-gradient(90deg, var(--side), var(--front) 8% 92%, var(--side));
		--key-shine:
			inset 0 1px 1px light-dark(rgb(255 255 255 / 0.16), rgb(255 255 255 / 0.12)),
			inset 0 -5px 7px -5px light-dark(rgb(0 0 0 / 0.5), rgb(0 0 0 / 0.45));
	}
</style>
