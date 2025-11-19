<script lang="ts">
	import { fly } from 'svelte/transition';
	import { elements } from '$lib/stores';

	const handleVisibility = (id: string, e: MouseEvent) => {
		// find objecty by id
		const element = $elements.find((o) => o.id === id);

		if (element) {
			element.visible = !element.visible;
		}
	};

	let { open = $bindable(false) }: { open: boolean } = $props();
</script>

<div class="objects-button">
	<button aria-label="objects-button" onclick={() => (open = !open)}
		><span class="material-icons md-36">list_alt</span></button
	>
</div>

{#if open}
	<div
		in:fly={{ duration: 200, x: 250 }}
		out:fly={{ duration: 200, x: 250 }}
		class="objects"
		id="scrollbar"
		style="visibility: {open ? 'visible' : 'hidden'}"
	>
		<h4>Objects</h4>
		{#each $elements as element}
			<div class="object">
				<button class="visibility-button" onclick={(e) => handleVisibility(element.id, e)}>
					{#if !element.visible}
						<span class="material-icons visibility-off">visibility_off</span>
					{:else}
						<span class="material-icons visibility">visibility</span>
					{/if}
				</button>
				<div>{element.name}</div>
			</div>
		{/each}
	</div>
{/if}

<style>
	.objects {
		position: absolute;
		bottom: 50px;
		right: 50px;
		width: 320px;
		height: 420px;
		border-radius: 6px;
		overflow-x: hidden;
		box-shadow:
			rgba(0, 0, 0, 0.16) 0px 10px 36px 0px,
			rgba(0, 0, 0, 0.06) 0px 0px 0px 1px;
		background: rgba(255, 255, 255, 1);
		z-index: 2;
	}
	.object {
		display: flex;
		align-items: center;
		border: 1px solid rgba(0, 0, 0, 0.1);
		height: 30px;
	}
	.visibility {
		margin: 10px;
	}
	.visibility-off {
		margin: 10px;
		color: rgba(0, 0, 0, 0.5);
	}
	.visibility-button {
		padding: 0;
		background: none;
		font: inherit;
		cursor: pointer;
		outline: inherit;
		border: none;
	}
	.objects-button {
		position: absolute;
		bottom: 20px;
		right: 20px;
	}
	.objects-button button {
		padding: 0;
		background: none;
		font: inherit;
		cursor: pointer;
		width: 50px;
		height: 50px;
		outline: inherit;
		border: none;
	}
	h4 {
		padding: 10px;
		margin: 0;
		border-bottom: 1px solid rgba(0, 0, 0, 0.1);
	}
	.md-36 {
		color: #121212;
		font-size: 36px;
	}
	#scrollbar::-webkit-scrollbar {
		width: 10px;
	}

	#scrollbar::-webkit-scrollbar-track {
		border-radius: 8px;
		background-color: #e7e7e7;
		border: 1px solid #cacaca;
	}

	#scrollbar::-webkit-scrollbar-thumb {
		border-radius: 8px;
		background-color: #d55959;
	}
</style>
