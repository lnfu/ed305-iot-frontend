import type { Action } from './api/client.js';
import { m } from './paraglide/messages.js';

export function actionLabel(action: Action): string {
	switch (action.action) {
		case 'turn_on':
			return m.turn_on();
		case 'turn_off':
			return m.turn_off();
		case 'night_light':
			return m.night_light();
		case 'set_brightness':
			return action.level === 'max' ? m.brightest() : m.darkest();
		case 'start_adjust':
			return m[action.direction]();
		case 'stop_adjust':
			return m.stop_adjust();
		case 'set_color_preset':
			return m.color_preset({ number: action.preset + 1 });
		case 'recall_scene':
			return m.scene({ number: action.scene });
		case 'save_scene':
			return m.save_scene({ number: action.scene });
		case 'send_key':
			return action.press === 'short'
				? m.key_short({ key: action.key })
				: m.key_long({ key: action.key });
	}
}
