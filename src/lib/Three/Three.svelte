<script lang="ts">
	import { elements } from '$lib/stores';
	import { onMount } from 'svelte';
	import * as THREE from 'three';
	import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

	let { color = $bindable([0, 0, 0]) }: { color: [number, number, number] } = $props();

	let canvas: HTMLCanvasElement;

	let scene: THREE.Scene;
	let camera: THREE.PerspectiveCamera;
	let renderer: THREE.WebGLRenderer;
	let materialSolid: THREE.MeshStandardMaterial;

	let innerHeight: number = $state(0);
	let innerWidth: number = $state(0);

	let controls: OrbitControls;

	onMount(() => {
		const init = () => {
			scene = new THREE.Scene();
			camera = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.01, 10000);
			camera.name = 'DefaultCamera';

			renderer = new THREE.WebGLRenderer({ antialias: true, canvas: canvas });
			renderer.setSize(innerWidth, innerHeight);
			renderer.setClearColor(0x000000, 0);
			document.body.appendChild(renderer.domElement);

			controls = new OrbitControls(camera, renderer.domElement);

			/* Make a Cube */
			const geometry = new THREE.BoxGeometry(1, 1, 1);
			const size = 10;
			const divisions = 10;

			const gridHelper = new THREE.GridHelper(size, divisions);
			gridHelper.name = 'Grid';
			scene.add(gridHelper);

			let colorString = new THREE.Color(
				`0x${color.map((c) => c.toString(16).padStart(2, '0')).join('')}`
			);

			materialSolid = new THREE.MeshStandardMaterial({
				color: colorString,
				metalness: 0.13
			});

			const cube = new THREE.Mesh(geometry, materialSolid);
			cube.name = 'Cube';
			scene.add(cube);

			const ambientLight = new THREE.AmbientLight(0x404040); // soft white light
			ambientLight.name = 'AmbientLight';
			scene.add(ambientLight);

			const pointLight = new THREE.PointLight(0xffffff, 3000, 300);
			pointLight.position.set(10, 10, 10);
			pointLight.name = 'PointLight';
			scene.add(pointLight);

			const directionalLight = new THREE.DirectionalLight(0xffffff);
			directionalLight.position.set(-10, 10, -10).normalize();
			directionalLight.name = 'DirectionalLight';
			scene.add(directionalLight);

			// Axes Helper always on for 0,0,0, no need to name it.
			const axesHelper = new THREE.AxesHelper(5);
			scene.add(axesHelper);

			camera.position.z = 5;
			controls.update();
		};

		/* Hmm */
		const load = () => {
			for (let i = 0; i < $elements.length; i++) {
				if ($elements.type === 'cube') {
					const geometry = new THREE.BoxGeometry($elements.size $elements.size, $elements.size);
					const material = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
					const cube = new THREE.Mesh(geometry, material);
					cube.name = $elements.name;
					cube.visible = $elements.visible;
					scene.add(cube);
				}
			}
		};

		const update = () => {
			for (let i = 0; i < $elements.length; i++) {
				const element = $elements[i];
				const object = scene.children.find((o) => o.name === element.name);
				if (object) {
					object.visible = element.visible;
				}
			}
		};

		const render = () => {
			renderer.clear();
			update();
			renderer.render(scene, camera);
		};

		const animate = () => {
			requestAnimationFrame(animate);
			controls.update();
			render();
		};

		load();
		init();
		animate();
	});

	const resize = () => {
		if (!canvas) return;

		canvas.width = innerWidth;
		canvas.height = innerHeight;
		camera.aspect = innerWidth / innerHeight;
		camera.updateProjectionMatrix();
	};

	$effect(() => {
		if (!renderer) return;
		materialSolid.color.setRGB(color[0] / 255, color[1] / 255, color[2] / 255);
	});
</script>

<svelte:window on:resize={resize} bind:innerHeight bind:innerWidth />

<canvas bind:this={canvas}></canvas>
