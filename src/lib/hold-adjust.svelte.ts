import type { Action } from './api/client.js';
import type { LightRemote } from './light-remote.svelte.js';

const RENEW_INTERVAL_MS = 400;

type StartAdjust = Extract<Action, { action: 'start_adjust' }>;
export type Direction = StartAdjust['direction'];

export class HoldAdjust {
	direction = $state<Direction>();

	#remote: LightRemote;
	#label = '';
	#timer?: ReturnType<typeof setInterval>;
	#latestStart?: Promise<boolean>;

	constructor(remote: LightRemote) {
		this.#remote = remote;
	}

	start(direction: Direction, label: string) {
		clearInterval(this.#timer);
		this.direction = direction;
		this.#label = label;
		const renew = () => {
			const action: Action = { group: 'all', action: 'start_adjust', direction };
			this.#latestStart = this.#remote.send(action, label);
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
		await this.#remote.send({ group: 'all', action: 'stop_adjust' }, this.#label);
	}
}
