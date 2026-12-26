import type { Group } from './light-remote.svelte.js';
import { m } from './paraglide/messages.js';

export const GROUPS = ['all', '1', '2', '3'] as const satisfies readonly Group[];

export function groupLabel(group: Group): string {
	return group === 'all' ? m.all_groups() : m.group({ number: group });
}
