<script lang="ts">
	let { canvas = $bindable(null) }: { canvas: HTMLCanvasElement | null } = $props();
</script>

<canvas bind:this={canvas} class="luminosity"></canvas>

<style>
	.luminosity {
		position: absolute;
		top: 0px;
		left: 0px;
	}
</style>
