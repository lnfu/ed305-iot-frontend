import type { Action, DeviceApi } from './api/client.js';

const SENT_VISIBLE_MS = 1500;

export type Group = Action['group'];

type WithoutGroup<A> = A extends Action ? Omit<A, 'group'> : never;
export type Command = WithoutGroup<Action>;

export type Feedback = { action: Action; status: 'sent' | 'failed' };

export class LightRemote {
	group = $state<Group>('all');
	feedback = $state.raw<Feedback>();

	#api: DeviceApi;
	#deviceId: string;
	#hideTimer?: ReturnType<typeof setTimeout>;
	#latestRequest = 0;

	constructor(api: DeviceApi, deviceId: string) {
		this.#api = api;
		this.#deviceId = deviceId;
	}

	send(command: Command): Promise<void> {
		return this.#deliver({ ...command, group: this.group });
	}

	async retry() {
		if (!this.feedback) return;
		const { action } = this.feedback;
		this.dismiss();
		await this.#deliver(action);
	}

	dismiss() {
		clearTimeout(this.#hideTimer);
		this.feedback = undefined;
	}

	async #deliver(action: Action) {
		const request = ++this.#latestRequest;
		const { ok } = await this.#api.sendAction(this.#deviceId, action);
		if (request !== this.#latestRequest) return;
		if (ok && action.action === 'stop_adjust') return;
		this.#show({ action, status: ok ? 'sent' : 'failed' });
	}

	#show(feedback: Feedback) {
		clearTimeout(this.#hideTimer);
		this.feedback = feedback;
		if (feedback.status === 'sent') {
			this.#hideTimer = setTimeout(() => this.dismiss(), SENT_VISIBLE_MS);
		}
	}
}
