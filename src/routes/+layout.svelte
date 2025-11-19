<script lang="ts">
	import type { Snippet } from 'svelte';
	import './styles.css';

	let { children }: { children: Snippet } = $props();
</script>

<header>
	<h1>Threeed</h1>
</header>
{@render children?.()}

<style>
	header {
		font-family: Lobster, cursive;
		position: absolute;
		top: 0;
		left: 0;
		color: #333;
		text-align: left;
		line-height: 0.2;
		font-size: 0.8em;
		padding: 10px;
	}
</style>
