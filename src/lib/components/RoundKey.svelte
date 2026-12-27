<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';

	const TONES = {
		plain: 'bg-key text-key-ink active:bg-key-pressed',
		on: 'bg-on text-on-ink active:bg-on-pressed',
		off: 'bg-off text-off-ink active:bg-off-pressed'
	};

	type Props = HTMLButtonAttributes & { tone?: keyof typeof TONES };

	let { tone = 'plain', class: className, children, ...rest }: Props = $props();
</script>

<button type="button" class={['rounded-full', TONES[tone], className]} {...rest}>
	{@render children?.()}
</button>

<style>
	button {
		box-shadow:
			0 0 1px light-dark(rgb(0 0 0 / 0.12), transparent),
			0 1px 2px light-dark(rgb(0 0 0 / 0.05), transparent);
		-webkit-touch-callout: none;
	}

	button:active {
		opacity: 1;
	}

	@media (prefers-reduced-motion: no-preference) {
		button {
			transition:
				scale 0.2s ease-out,
				background-color 0.25s ease-out;
		}

		button:active {
			scale: 0.96;
			transition-duration: 0s;
		}
	}
</style>
