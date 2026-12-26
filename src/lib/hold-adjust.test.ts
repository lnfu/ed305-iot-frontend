import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { Action, SendResult } from './api/client.js';
import { HoldAdjust } from './hold-adjust.svelte.js';
import { LightRemote } from './light-remote.svelte.js';

function setup(answer: () => Promise<SendResult> = () => Promise.resolve({ ok: true })) {
	const sent: string[] = [];
	const sendAction = (_: string, action: Action) => {
		sent.push('direction' in action ? action.direction : action.action);
		return answer();
	};
	const api = { listDevices: () => Promise.resolve([]), sendAction };
	const remote = new LightRemote(api, 'main');
	return { sent, remote, adjust: new HoldAdjust(remote) };
}

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

it('renews each 400 ms until the release', async () => {
	const { sent, adjust } = setup();

	adjust.start('brighter');
	vi.advanceTimersByTime(800);
	await adjust.stop();
	vi.advanceTimersByTime(5000);

	expect(sent).toEqual(['brighter', 'brighter', 'brighter', 'stop_adjust']);
});

it('sends nothing when no button is held', async () => {
	const { sent, adjust } = setup();

	await adjust.stop();

	expect(sent).toEqual([]);
});

it('does not stop a new hold that starts before the old one ends', async () => {
	const answers: ((result: SendResult) => void)[] = [];
	const { sent, adjust } = setup(() => new Promise((resolve) => answers.push(resolve)));

	adjust.start('brighter');
	const stopping = adjust.stop();
	adjust.start('warmer');
	answers[0]({ ok: true });
	await stopping;

	expect(sent).toEqual(['brighter', 'warmer']);
	expect(adjust.direction).toBe('warmer');
});

it('ignores the release of a button that is no longer active', async () => {
	const { sent, adjust } = setup();

	adjust.start('brighter');
	adjust.start('warmer');
	await adjust.stop('brighter');

	expect(sent).toEqual(['brighter', 'warmer']);
	expect(adjust.direction).toBe('warmer');
});

it.each([
	{ status: 'sent', result: { ok: true } },
	{ status: 'failed', result: { ok: false, reason: 'device_timeout' } }
] as const)(
	'keeps showing the $status adjustment after the release',
	async ({ status, result }) => {
		const { remote, adjust } = setup(() => Promise.resolve(result));

		adjust.start('brighter');
		await adjust.stop();

		expect(remote.feedback).toMatchObject({ status, action: { direction: 'brighter' } });
	}
);
