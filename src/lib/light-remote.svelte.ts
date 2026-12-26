import type { Action, DeviceApi } from './api/client.js';

const SENT_VISIBLE_MS = 1500;

export type Feedback = { label: string; status: 'sent' | 'failed' };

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
		if (request === this.#latestRequest) this.#show({ label, status: ok ? 'sent' : 'failed' });
		return ok;
	}

	#show(feedback: Feedback) {
		clearTimeout(this.#hideTimer);
		this.feedback = feedback;
		if (feedback.status === 'sent') {
			this.#hideTimer = setTimeout(() => (this.feedback = undefined), SENT_VISIBLE_MS);
		}
	}
}
