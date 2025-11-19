<script lang="ts">
	import { onMount } from 'svelte';
	import { HSV2RGB, RGB2HSV } from '$lib/ColorSelector/utils';
	import Palette from '$lib/ColorSelector/Palette.svelte';
	import Luminosity from '$lib/ColorSelector/Luminosity.svelte';
	import HueSelector from '$lib/ColorSelector/HueSelector.svelte';
	import LuminositySelector from '$lib/ColorSelector/LuminositySelector.svelte';
	import Hex from './Hex.svelte';
	import { perceivedBrightness } from '$lib/ColorSelector/utils';

	let {
		color = $bindable([0, 0, 0]),
		open = $bindable(false)
	}: { color?: [number, number, number]; open: boolean } = $props();

	let selecting = $state(false);

	let paletteCtx: CanvasRenderingContext2D | null = $state(null);
	let container: HTMLDivElement | null = null;
	let hueSelector: HTMLCanvasElement | null = $state(null);
	let luminosity: HTMLCanvasElement | null = $state(null);
	let luminosityData: Uint8ClampedArray = new Uint8ClampedArray(250 * 250 * 4);
	let luminositySelector: HTMLCanvasElement | null = $state(null);
	let luminosityPosition: [number, number] = $state([0, 0]);
	let hueData: Uint8ClampedArray = new Uint8ClampedArray(250 * 250 * 4);

	const update = (x: number, y: number) => {
		let dx: number;
		let dy: number;
		let d: number;
		let nx: number;
		let ny: number;

		dx = x - 125;
		dy = y - 125;
		d = Math.sqrt(dx * dx + dy * dy);

		if (d < 90) {
			if (!hueSelector) return;
			hueSelector.style.left = x - 7 + 'px';
			hueSelector.style.top = y - 7 + 'px';
			updateLuminosity([
				hueData[(x + y * 250) * 4],
				hueData[(x + y * 250) * 4 + 1],
				hueData[(x + y * 250) * 4 + 2]
			]);
		} else if (d > 100) {
			nx = dx / d;
			ny = dy / d;

			luminosityPosition[0] = nx * 110 + 125;
			luminosityPosition[1] = ny * 110 + 125;

			if (!luminositySelector) return;
			luminositySelector.style.left = luminosityPosition[0] - 7 + 'px';
			luminositySelector.style.top = luminosityPosition[1] - 7 + 'px';
		}

		x = Math.floor(luminosityPosition[0]);
		y = Math.floor(luminosityPosition[1]);

		color[0] = luminosityData[(x + y * 250) * 4];
		color[1] = luminosityData[(x + y * 250) * 4 + 1];
		color[2] = luminosityData[(x + y * 250) * 4 + 2];
	};

	const updateLuminosity = (color: [number, number, number]) => {
		let context;
		let angle;
		let angleCos;
		let angleSin;
		let shade;
		let offsetx;
		let offsety;
		let innerRadius = 100;
		let outterRadius = 120;
		let i;
		let count = 1080 / 2;
		let oneDivCount = 1 / count;
		let degreesToRadians = Math.PI / 180;
		let countDiv360 = count / 360;

		if (!luminosity) return;
		offsetx = luminosity.width / 2;
		offsety = luminosity.height / 2;

		context = luminosity.getContext('2d', { willReadFrequently: true });
		if (!context) return;
		context.lineWidth = 3;
		context.clearRect(0, 0, luminosity.width, luminosity.height);

		for (i = 0; i < count; i++) {
			angle = (i / countDiv360) * degreesToRadians;
			angleCos = Math.cos(angle);
			angleSin = Math.sin(angle);

			shade = 255 - i * oneDivCount /* / count */ * 255;

			context.strokeStyle =
				'rgb(' +
				Math.floor(color[0] - shade) +
				',' +
				Math.floor(color[1] - shade) +
				',' +
				Math.floor(color[2] - shade) +
				')';
			context.beginPath();
			context.moveTo(angleCos * innerRadius + offsetx, angleSin * innerRadius + offsety);
			context.lineTo(angleCos * outterRadius + offsetx, angleSin * outterRadius + offsety);
			context.stroke();
		}

		luminosityData = context.getImageData(0, 0, luminosity.width, luminosity.height).data;
	};

	const mouseDown = (e: MouseEvent) => {
		if (!container) return;
		selecting = true;
		update(e.clientX - container.offsetLeft, e.clientY - container.offsetTop);
	};

	const touchStart = (e: TouchEvent) => {
		if (!container) return;
	};

	const mouseMove = (e: MouseEvent) => {
		if (!container) return;
		if (!selecting) return;
		update(e.clientX - container.offsetLeft, e.clientY - container.offsetTop);
	};

	const mouseUp = (e: MouseEvent) => {
		if (!container) return;
		selecting = false;
		update(e.clientX - container.offsetLeft, e.clientY - container.offsetTop);
	};

	onMount(() => {
		if (!luminosity) return;
		luminosity.width = 250;
		luminosity.height = 250;

		if (!paletteCtx) return;
		hueData = paletteCtx.getImageData(0, 0, 250, 250).data;
		luminosityPosition = [235, 235 / 2];

		let hsb;
		let angle;
		let distance;
		let rgb: [number, number, number];
		let degreesToRadians = Math.PI / 180;

		hsb = RGB2HSV(color[0] / 255, color[1] / 255, color[2] / 255);

		angle = hsb[0] * degreesToRadians;
		distance = (hsb[1] / 100) * 90;

		if (!hueSelector) return;
		hueSelector.style.left = Math.cos(angle) * distance + 125 - 7 + 'px';
		hueSelector.style.top = Math.sin(angle) * distance + 125 - 7 + 'px';

		rgb = HSV2RGB(hsb[0], hsb[1], 100) as [number, number, number];
		if (!rgb[0] || !rgb[1] || !rgb[2]) return;
		rgb[0] *= 255;
		rgb[1] *= 255;
		rgb[2] *= 255;

		updateLuminosity(rgb);

		angle = (hsb[2] / 100) * 360 * degreesToRadians;

		luminosityPosition[0] = Math.cos(angle) * 110 + 125;
		luminosityPosition[1] = Math.sin(angle) * 110 + 125;

		if (!luminositySelector) return;
		luminositySelector.style.left = luminosityPosition[0] - 7 + 'px';
		luminositySelector.style.top = luminosityPosition[1] - 7 + 'px';
	});
</script>

<div class="selector-button">
	<button
		class="button"
		aria-label="color-selector"
		style="background: rgb({color})"
		onclick={() => (open = !open)}
	>
		<span
			class="material-icons"
			style="color: {perceivedBrightness(color) > 130 ? 'black' : 'white'}">palette</span
		></button
	>
</div>

<div
	role="button"
	tabindex="0"
	class="color-selector"
	bind:this={container}
	style="visibility: {open ? 'visible' : 'hidden'}"
	onmousedown={mouseDown}
	ontouchstart={touchStart}
	onmousemove={mouseMove}
	onmouseup={mouseUp}
>
	<Palette bind:ctx={paletteCtx} />
	<Luminosity bind:canvas={luminosity} />
	<HueSelector bind:canvas={hueSelector} />
	<LuminositySelector bind:canvas={luminositySelector} {luminosityPosition} />
	<Hex bind:color />
</div>

<style>
	.color-selector {
		position: absolute;
		right: 50px;
		top: 50px;
		width: 250px;
		height: 300px;
		cursor: pointer;
		background-color: rgba(255, 255, 255, 1);
		box-shadow:
			rgba(0, 0, 0, 0.16) 0px 10px 36px 0px,
			rgba(0, 0, 0, 0.06) 0px 0px 0px 1px;
		border-radius: 6px;
		z-index: 2;
	}
	.selector-button {
		position: absolute;
		top: 20px;
		right: 20px;
	}
	.button {
		background: none;
		border: none;
		padding: 0;
		font: inherit;
		cursor: pointer;
		width: 50px;
		height: 50px;
		outline: inherit;
	}
</style>
