import type { Action } from './api/client.js';
import type { LightRemote } from './light-remote.svelte.js';

const RENEW_INTERVAL_MS = 400;

type StartAdjust = Extract<Action, { action: 'start_adjust' }>;
export type Direction = StartAdjust['direction'];

export class HoldAdjust {
	direction = $state<Direction>();

	#remote: LightRemote;
	#timer?: ReturnType<typeof setInterval>;
	#latestStart?: Promise<void>;

	constructor(remote: LightRemote) {
		this.#remote = remote;
	}

	start(direction: Direction) {
		clearInterval(this.#timer);
		this.direction = direction;
		const renew = () => {
			this.#latestStart = this.#remote.send({ action: 'start_adjust', direction });
		};
		renew();
		this.#timer = setInterval(renew, RENEW_INTERVAL_MS);
	}

	async stop(direction = this.direction) {
		if (!direction || direction !== this.direction) return;
		clearInterval(this.#timer);
		this.direction = undefined;
		await this.#latestStart;
		if (this.direction) return;
		await this.#remote.send({ action: 'stop_adjust' });
	}
}
