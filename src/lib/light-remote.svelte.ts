import type { Action, DeviceApi } from './api/client.js';

const SENT_VISIBLE_MS = 1500;

export type Feedback = { action: Action; label: string; status: 'sent' | 'failed' };

export class LightRemote {
	feedback = $state.raw<Feedback>();

	#api: DeviceApi;
	#deviceId: string;
	#hideTimer?: ReturnType<typeof setTimeout>;
	#latestRequest = 0;

	constructor(api: DeviceApi, deviceId: string) {
		this.#api = api;
		this.#deviceId = deviceId;
	}

	async send(action: Action, label: string): Promise<boolean> {
		const request = ++this.#latestRequest;
		const { ok } = await this.#api.sendAction(this.#deviceId, action);
		if (request === this.#latestRequest)
			this.#show({ action, label, status: ok ? 'sent' : 'failed' });
		return ok;
	}

	async retry() {
		if (!this.feedback) return;
		const { action, label } = this.feedback;
		this.dismiss();
		await this.send(action, label);
	}

	dismiss() {
		clearTimeout(this.#hideTimer);
		this.feedback = undefined;
	}

	#show(feedback: Feedback) {
		clearTimeout(this.#hideTimer);
		this.feedback = feedback;
		if (feedback.status === 'sent') {
			this.#hideTimer = setTimeout(() => this.dismiss(), SENT_VISIBLE_MS);
		}
	}
}
