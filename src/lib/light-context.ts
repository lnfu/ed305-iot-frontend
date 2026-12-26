import { createContext } from 'svelte';
import type { DeviceFeed } from './device-feed.svelte.js';
import type { LightRemote } from './light-remote.svelte.js';

export const [getLight, setLight] = createContext<{ remote: LightRemote; feed: DeviceFeed }>();
