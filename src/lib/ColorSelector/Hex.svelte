<script lang="ts">
	let { color = $bindable([0, 0, 0]) }: { color: [number, number, number] } = $props();

	let hex: string = $state('');

	$effect(() => {
		hex = color
			.map((c) => c.toString(16).padStart(2, '0'))
			.join('')
			.toUpperCase();
	});
</script>

<div class="hex">
	<form>
		<label for="hex">Hex Color</label>
		<input id="hex" value={hex} maxlength="6" />
	</form>
</div>

<style>
	.hex {
		position: absolute;
		bottom: 10px;
		left: 10px;
	}
</style>
