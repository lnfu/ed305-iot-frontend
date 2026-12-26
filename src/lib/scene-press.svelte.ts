import type { Action } from './api/client.js';
import type { LightRemote } from './light-remote.svelte.js';

export const SAVE_HOLD_MS = 2000;

export type Scene = Extract<Action, { action: 'save_scene' }>['scene'];

export class ScenePress {
	scene = $state<Scene>();

	#remote: LightRemote;
	#timer?: ReturnType<typeof setTimeout>;

	constructor(remote: LightRemote) {
		this.#remote = remote;
	}

	start(scene: Scene) {
		this.cancel();
		this.scene = scene;
		this.#timer = setTimeout(() => {
			this.cancel();
			void this.#remote.send({ action: 'save_scene', scene });
		}, SAVE_HOLD_MS);
	}

	release(scene: Scene) {
		if (scene !== this.scene) return;
		this.cancel();
		void this.#remote.send({ action: 'recall_scene', scene });
	}

	cancel(scene = this.scene) {
		if (scene !== this.scene) return;
		clearTimeout(this.#timer);
		this.scene = undefined;
	}
}
