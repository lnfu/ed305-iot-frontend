<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import PressKey from './PressKey.svelte';

	interface Props {
		label: string;
		onretry: () => void;
		ondismiss: () => void;
	}

	let { label, onretry, ondismiss }: Props = $props();

	const RETRY = 'retry';
</script>

<dialog
	{@attach (dialog: HTMLDialogElement) => dialog.showModal()}
	aria-labelledby="failure-title"
	aria-describedby="failure-text"
	onclick={({ target, currentTarget }) => target === currentTarget && currentTarget.close()}
	onclose={({ currentTarget }) => (currentTarget.returnValue === RETRY ? onretry() : ondismiss())}
	class="mx-auto mt-auto mb-3 w-[calc(100%-24px)] max-w-md rounded-4xl bg-sheet text-ink backdrop:bg-[rgb(10_12_16/.55)]"
>
	<form method="dialog" class="flex flex-col items-center px-5 pt-7 pb-3 text-center">
		<span class="flex size-14 items-center justify-center rounded-full bg-bad text-bad-ink">
			<svg
				aria-hidden="true"
				width="28"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2.25"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<path d="M12 4 2.8 20h18.4zM12 10v4.5M12 17.3v.01" />
			</svg>
		</span>
		<h2 id="failure-title" class="mt-4 text-[22px]/[1.35] font-bold">
			{m.not_delivered({ label })}
		</h2>
		<p id="failure-text" class="mt-1 mb-5 text-sub">{m.no_reply()}</p>
		<PressKey
			tone="on"
			type="submit"
			value={RETRY}
			class="h-15.5 w-full rounded-[20px] text-lg font-bold"
		>
			<span class="absolute inset-0 flex items-center justify-center">{m.try_again()}</span>
		</PressKey>
		<button class="mt-2.5 h-13 w-full font-medium">{m.close()}</button>
	</form>
</dialog>
