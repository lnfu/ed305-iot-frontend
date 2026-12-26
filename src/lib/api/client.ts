import createClient, { type ClientOptions } from 'openapi-fetch';
import type { components, paths } from './schema.js';

type Schemas = components['schemas'];

export type Action = Schemas['Action'];
export type Device = Schemas['Device'];

const DEVICE_FAILURES = [
	'device_not_found',
	'device_rejected',
	'device_offline',
	'device_timeout'
] as const satisfies readonly Schemas['Error']['detail'][];

export type SendFailure =
	(typeof DEVICE_FAILURES)[number] | 'server_unreachable' | 'unexpected_response';

export type SendResult = { ok: true } | { ok: false; reason: SendFailure };

export interface DeviceApi {
	listDevices(): Promise<Device[]>;
	sendAction(deviceId: string, action: Action): Promise<SendResult>;
}

interface DeviceApiOptions extends Pick<ClientOptions, 'baseUrl' | 'fetch'> {
	timeoutMs?: number;
}

const DEFAULT_TIMEOUT_MS = 4000;

export function createDeviceApi({
	timeoutMs = DEFAULT_TIMEOUT_MS,
	...clientOptions
}: DeviceApiOptions = {}): DeviceApi {
	const client = createClient<paths>(clientOptions);

	return {
		async listDevices() {
			const { data, response } = await client.GET('/api/devices', {
				signal: AbortSignal.timeout(timeoutMs)
			});
			if (!data) throw new Error(`GET /api/devices returned ${response.status}`);
			return data;
		},

		async sendAction(deviceId, action) {
			try {
				const { error, response } = await client.POST('/api/devices/{device_id}/actions', {
					params: { path: { device_id: deviceId } },
					body: action,
					signal: AbortSignal.timeout(timeoutMs)
				});
				return response.ok ? { ok: true } : { ok: false, reason: toSendFailure(error) };
			} catch {
				return { ok: false, reason: 'server_unreachable' };
			}
		}
	};
}

function toSendFailure(error: unknown): SendFailure {
	const detail =
		typeof error === 'object' && error !== null && 'detail' in error ? error.detail : undefined;
	return DEVICE_FAILURES.find((failure) => failure === detail) ?? 'unexpected_response';
}
