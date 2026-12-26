import type { Device } from './api/client.js';

const LOST_AFTER_MS = 3000;
const REOPEN_AFTER_MS = 3000;
const CLOSED: typeof EventSource.CLOSED = 2;

export type EventStream = Pick<EventSource, 'addEventListener' | 'close' | 'readyState'>;

export class DeviceFeed {
	device = $state.raw<Device>();
	offline = $derived.by(() => this.#lost || this.device?.online === false);

	#lost = $state(false);
	#deviceId: string;
	#openStream: () => EventStream;
	#stream?: EventStream;
	#lostTimer?: ReturnType<typeof setTimeout>;
	#reopenTimer?: ReturnType<typeof setTimeout>;

	constructor(deviceId: string, openStream = (): EventStream => new EventSource('/api/events')) {
		this.#deviceId = deviceId;
		this.#openStream = openStream;
	}

	connect() {
		clearTimeout(this.#reopenTimer);
		this.#stream?.close();
		const stream = this.#openStream();
		this.#stream = stream;
		stream.addEventListener('open', () => this.#markConnected());
		stream.addEventListener('error', () => this.#handleError(stream));
		stream.addEventListener('device', ({ data }: MessageEvent<string>) => {
			const device = JSON.parse(data) as Device;
			if (device.id === this.#deviceId) this.device = device;
		});
	}

	close() {
		this.#stream?.close();
		clearTimeout(this.#reopenTimer);
		this.#stopLostTimer();
	}

	#markConnected() {
		this.#stopLostTimer();
		this.#lost = false;
	}

	#stopLostTimer() {
		clearTimeout(this.#lostTimer);
		this.#lostTimer = undefined;
	}

	#handleError(stream: EventStream) {
		this.#lostTimer ??= setTimeout(() => (this.#lost = true), LOST_AFTER_MS);
		if (stream.readyState === CLOSED) {
			this.#reopenTimer = setTimeout(() => this.connect(), REOPEN_AFTER_MS);
		}
	}
}
