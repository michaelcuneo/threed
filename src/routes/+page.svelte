<script lang="ts">
	import Three from '$lib/Three/Three.svelte';
	import ColorSelector from '$lib/ColorSelector';
	import Objects from '$lib/Objects/Objects.svelte';

	let color: [number, number, number] = $state([127, 127, 127]);
	let selectorVisible = $state(false);
	let objectsVisible = $state(false);
</script>

<Three bind:color />
<ColorSelector bind:color bind:open={selectorVisible} />
<Objects bind:open={objectsVisible} />
