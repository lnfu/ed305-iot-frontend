import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { Action } from './api/client.js';
import { LightRemote } from './light-remote.svelte.js';
import { ScenePress } from './scene-press.svelte.js';

function setup() {
	const sent: Action[] = [];
	const sendAction = (_: string, action: Action) => {
		sent.push(action);
		return Promise.resolve({ ok: true } as const);
	};
	const remote = new LightRemote({ listDevices: () => Promise.resolve([]), sendAction }, 'main');
	return { sent, press: new ScenePress(remote) };
}

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

it('recalls the scene after a short press', () => {
	const { sent, press } = setup();

	press.start(1);
	vi.advanceTimersByTime(1999);
	press.release(1);
	vi.advanceTimersByTime(5000);

	expect(sent).toEqual([{ action: 'recall_scene', scene: 1, group: 'all' }]);
});

it('saves the scene after 2 seconds and does not recall it on release', () => {
	const { sent, press } = setup();

	press.start(2);
	vi.advanceTimersByTime(2000);
	press.release(2);

	expect(sent).toEqual([{ action: 'save_scene', scene: 2, group: 'all' }]);
});

it('sends nothing when the pointer leaves the button', () => {
	const { sent, press } = setup();

	press.start(1);
	press.cancel(1);
	press.release(1);
	vi.advanceTimersByTime(5000);

	expect(sent).toEqual([]);
});

it('ignores a different button during a press', () => {
	const { sent, press } = setup();

	press.start(1);
	press.cancel(2);
	press.release(2);

	expect(sent).toEqual([]);
	expect(press.scene).toBe(1);
});
