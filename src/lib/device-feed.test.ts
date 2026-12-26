import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { Device } from './api/client.js';
import { DeviceFeed, type EventStream } from './device-feed.svelte.js';

const CONNECTING = 0;
const CLOSED = 2;

class FakeStream extends EventTarget {
	readyState = CONNECTING;

	close() {
		this.readyState = CLOSED;
	}

	open() {
		this.dispatchEvent(new Event('open'));
	}

	fail(readyState: number) {
		this.readyState = readyState;
		this.dispatchEvent(new Event('error'));
	}

	send(device: Partial<Device>) {
		this.dispatchEvent(new MessageEvent('device', { data: JSON.stringify(device) }));
	}
}

function connectedFeed() {
	const streams: FakeStream[] = [];
	const feed = new DeviceFeed('main', () => {
		const stream = new FakeStream();
		streams.push(stream);
		return stream as EventStream;
	});
	feed.connect();
	streams[0].open();
	return { feed, streams };
}

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

it('follows its own device only', () => {
	const { feed, streams } = connectedFeed();

	streams[0].send({ id: 'main', online: true });
	streams[0].send({ id: 'other', online: false });
	expect(feed.device?.id).toBe('main');
	expect(feed.offline).toBe(false);

	streams[0].send({ id: 'main', online: false });
	expect(feed.offline).toBe(true);
});

it('ignores a short interruption', () => {
	const { feed, streams } = connectedFeed();

	streams[0].fail(CONNECTING);
	vi.advanceTimersByTime(2000);
	streams[0].open();
	vi.advanceTimersByTime(5000);

	expect(feed.offline).toBe(false);
	expect(streams).toHaveLength(1);
});

it('goes offline when the connection stays lost, and recovers', () => {
	const { feed, streams } = connectedFeed();

	streams[0].fail(CLOSED);
	vi.advanceTimersByTime(3000);
	expect(feed.offline).toBe(true);
	expect(streams).toHaveLength(2);

	streams[1].open();
	expect(feed.offline).toBe(false);
});

it('does not open the stream again after it is closed', () => {
	const { feed, streams } = connectedFeed();

	streams[0].fail(CLOSED);
	feed.close();
	vi.advanceTimersByTime(10_000);

	expect(streams).toHaveLength(1);
});

it('goes offline when it cannot connect after a close during an interruption', () => {
	const { feed, streams } = connectedFeed();

	streams[0].fail(CONNECTING);
	feed.close();
	feed.connect();
	streams[1].fail(CONNECTING);
	vi.advanceTimersByTime(3000);

	expect(feed.offline).toBe(true);
});
