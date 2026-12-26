import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { DeviceApi, SendResult } from './api/client.js';
import { LightRemote } from './light-remote.svelte.js';

function remoteWith(sendAction: DeviceApi['sendAction']) {
	return new LightRemote({ listDevices: () => Promise.resolve([]), sendAction }, 'main');
}

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

it('shows a sent action for a short time', async () => {
	const remote = remoteWith(() => Promise.resolve({ ok: true }));

	await remote.send({ group: 'all', action: 'turn_on' }, 'On');
	expect(remote.feedback).toEqual({ label: 'On', status: 'sent' });

	vi.advanceTimersByTime(1500);
	expect(remote.feedback).toBeUndefined();
});

it('keeps a failure visible', async () => {
	const remote = remoteWith(() => Promise.resolve({ ok: false, reason: 'device_timeout' }));

	await remote.send({ group: 'all', action: 'turn_on' }, 'On');
	vi.advanceTimersByTime(60_000);

	expect(remote.feedback).toEqual({ label: 'On', status: 'failed' });
});

it('ignores a late answer to an earlier action', async () => {
	const answers: ((result: SendResult) => void)[] = [];
	const remote = remoteWith(() => new Promise((resolve) => answers.push(resolve)));

	const first = remote.send({ group: 'all', action: 'turn_on' }, 'On');
	const second = remote.send({ group: 'all', action: 'turn_off' }, 'Off');
	answers[1]({ ok: true });
	answers[0]({ ok: false, reason: 'device_timeout' });
	await Promise.all([first, second]);

	expect(remote.feedback).toEqual({ label: 'Off', status: 'sent' });
});
