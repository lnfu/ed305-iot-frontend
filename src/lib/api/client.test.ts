import { describe, expect, it } from 'vitest';
import { createDeviceApi, type Action, type Device } from './client.js';

type FakeServer = (request: Request) => Response | Promise<Response>;

const TURN_ON: Action = { group: 'all', action: 'turn_on' };

function apiWith(server: FakeServer, timeoutMs?: number) {
	return createDeviceApi({
		baseUrl: 'http://test',
		fetch: async (request) => server(request),
		timeoutMs
	});
}

describe('listDevices', () => {
	it('returns the devices', async () => {
		const devices: Device[] = [
			{
				id: 'main',
				type: 'light',
				online: true,
				last_action: { action: TURN_ON, source: 'remote', at: '2026-01-01T00:00:00Z' }
			}
		];

		await expect(apiWith(() => Response.json(devices)).listDevices()).resolves.toEqual(devices);
	});

	it('throws when the server fails', async () => {
		const api = apiWith(() => new Response('Bad Gateway', { status: 502 }));

		await expect(api.listDevices()).rejects.toThrow('502');
	});
});

describe('sendAction', () => {
	it('posts the action to the device', async () => {
		const requests: Request[] = [];
		const api = apiWith((request) => {
			requests.push(request);
			return new Response(null, { status: 204 });
		});

		await expect(api.sendAction('main', TURN_ON)).resolves.toEqual({ ok: true });

		expect(requests).toHaveLength(1);
		expect(requests[0].method).toBe('POST');
		expect(requests[0].url).toBe('http://test/api/devices/main/actions');
		await expect(requests[0].json()).resolves.toEqual(TURN_ON);
	});

	it.each([
		[404, 'device_not_found'],
		[502, 'device_rejected'],
		[503, 'device_offline'],
		[504, 'device_timeout']
	])('reports %i as %s', async (status, detail) => {
		const api = apiWith(() => Response.json({ detail }, { status }));

		await expect(api.sendAction('main', TURN_ON)).resolves.toEqual({ ok: false, reason: detail });
	});

	it.each([
		['a proxy error page', () => new Response('<h1>Bad Gateway</h1>', { status: 502 })],
		['a validation error', () => Response.json({ detail: [{ msg: 'invalid' }] }, { status: 422 })]
	])('reports %s as unexpected_response', async (_, server) => {
		await expect(apiWith(server).sendAction('main', TURN_ON)).resolves.toEqual({
			ok: false,
			reason: 'unexpected_response'
		});
	});

	it('reports a failed connection', async () => {
		const api = apiWith(() => Promise.reject(new TypeError('Failed to fetch')));

		await expect(api.sendAction('main', TURN_ON)).resolves.toEqual({
			ok: false,
			reason: 'server_unreachable'
		});
	});

	it('stops waiting when the server does not answer', async () => {
		const neverAnswers: FakeServer = (request) =>
			new Promise((_, reject) => {
				request.signal.addEventListener('abort', () => reject(new Error('aborted')));
			});

		await expect(apiWith(neverAnswers, 10).sendAction('main', TURN_ON)).resolves.toEqual({
			ok: false,
			reason: 'server_unreachable'
		});
	});
});
