import { expect, it } from 'vitest';
import { actionLabel } from './action-label.js';

it('counts color presets from 1', () => {
	expect(actionLabel({ group: 'all', action: 'set_color_preset', preset: 0 })).toContain('1');
});

it('separates recalling a scene from saving it', () => {
	const recall = actionLabel({ group: 'all', action: 'recall_scene', scene: 2 });
	const save = actionLabel({ group: 'all', action: 'save_scene', scene: 2 });

	expect(recall).toContain('2');
	expect(save).toContain('2');
	expect(save).not.toBe(recall);
});
