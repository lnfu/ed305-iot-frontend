import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { Action, DeviceApi, SendResult } from './api/client.js';
import { LightRemote } from './light-remote.svelte.js';

const TURN_ON: Action = { group: 'all', action: 'turn_on' };
const TURN_OFF: Action = { group: 'all', action: 'turn_off' };

function remoteWith(sendAction: DeviceApi['sendAction']) {
	return new LightRemote({ listDevices: () => Promise.resolve([]), sendAction }, 'main');
}

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

it('shows a sent action for a short time', async () => {
	const remote = remoteWith(() => Promise.resolve({ ok: true }));

	await remote.send({ action: 'turn_on' });
	expect(remote.feedback).toEqual({ action: TURN_ON, status: 'sent' });

	vi.advanceTimersByTime(1500);
	expect(remote.feedback).toBeUndefined();
});

it('keeps a failure visible', async () => {
	const remote = remoteWith(() => Promise.resolve({ ok: false, reason: 'device_timeout' }));

	await remote.send({ action: 'turn_on' });
	vi.advanceTimersByTime(60_000);

	expect(remote.feedback).toEqual({ action: TURN_ON, status: 'failed' });
});

it('ignores a late answer to an earlier action', async () => {
	const answers: ((result: SendResult) => void)[] = [];
	const remote = remoteWith(() => new Promise((resolve) => answers.push(resolve)));

	const first = remote.send({ action: 'turn_on' });
	const second = remote.send({ action: 'turn_off' });
	answers[1]({ ok: true });
	answers[0]({ ok: false, reason: 'device_timeout' });
	await Promise.all([first, second]);

	expect(remote.feedback).toEqual({ action: TURN_OFF, status: 'sent' });
});

it('sends the failed action again', async () => {
	const answers: SendResult[] = [{ ok: false, reason: 'device_timeout' }, { ok: true }];
	const sent: Action[] = [];
	const remote = remoteWith((_, action) => {
		sent.push(action);
		return Promise.resolve(answers[sent.length - 1]);
	});

	await remote.send({ action: 'turn_on' });
	const retrying = remote.retry();
	expect(remote.feedback).toBeUndefined();
	await retrying;

	expect(sent).toEqual([TURN_ON, TURN_ON]);
	expect(remote.feedback).toEqual({ action: TURN_ON, status: 'sent' });
});

it('sends to the selected group, and retries with the original group', async () => {
	const groups: string[] = [];
	const remote = remoteWith((_, action) => {
		groups.push(action.group);
		return Promise.resolve({ ok: false, reason: 'device_timeout' });
	});

	remote.group = '2';
	await remote.send({ action: 'turn_on' });
	remote.group = 'all';
	await remote.retry();

	expect(groups).toEqual(['2', '2']);
});
