import { persistedState } from './persistedState.svelte';
import { browser } from '$app/environment';
import { writable } from 'svelte/store';

const createStore = <T>(key: string, initialValue: T, storageType: {}) => {
	let storedValue;

	if (browser) {
		storedValue = persistedState(key, initialValue, storageType);
	}

	const value = writable(storedValue ? storedValue.value : initialValue);

	return value;
};

import type { Writable } from 'svelte/store';

export const elements: Writable<ThreeedElement[]> = createStore(
	'elements',
	[
		{
			id: '0',
			name: 'Cube',
			type: 'primitive' as ElementTypes,
			position: { x: 0, y: 0, z: 0 },
			visible: true,
			children: []
		},
		{
			id: '1',
			name: 'DefaultCamera',
			type: 'camera' as ElementTypes,
			position: { x: 0, y: 0, z: 0 },
			visible: true,
			children: []
		},
		{
			id: '2',
			name: 'AmbientLight',
			type: 'light' as ElementTypes,
			position: { x: 0, y: 0, z: 0 },
			visible: true,
			children: []
		},
		{
			id: '3',
			name: 'DirectionalLight',
			type: 'light' as ElementTypes,
			position: { x: 0, y: 0, z: 0 },
			visible: true,
			children: []
		},
		{
			id: '4',
			name: 'PointLight',
			type: 'light' as ElementTypes,
			position: { x: 0, y: 0, z: 0 },
			visible: true,
			children: []
		}
	],
	{ storage: 'local' }
);
