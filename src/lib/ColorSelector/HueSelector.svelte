<script lang="ts">
	let { canvas = $bindable(null) }: { canvas: HTMLCanvasElement | null } = $props();

	$effect(() => {
		let ctx = canvas?.getContext('2d');

		if (!ctx) return;
		ctx.lineWidth = 2;
		ctx.strokeStyle = 'rgba(0, 0, 0, 0.5)';
		ctx.beginPath();
		ctx.arc(8, 8, 6, 0, Math.PI * 2, true);
		ctx.stroke();
		ctx.strokeStyle = 'rgba(256, 256, 256, 0.8)';
		ctx.beginPath();
		ctx.arc(7, 7, 6, 0, Math.PI * 2, true);
		ctx.stroke();
	});
</script>

<canvas bind:this={canvas} class="hueSelector" width="15" height="15"></canvas>

<style>
	.hueSelector {
		position: absolute;
		top: 242.5px;
		left: 242.5px;
		width: 15;
		height: 15;
	}
</style>
