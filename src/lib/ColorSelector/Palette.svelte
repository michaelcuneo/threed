<script lang="ts">
	let canvas: HTMLCanvasElement;
	let offsetx: number;
	let offsety: number;
	let radius: number = 90;
	let count: number = 1080;
	let oneDivCount = 1 / count;
	let countDiv360 = count / 360;
	let degreesToRadians = Math.PI / 180;
	let angle;
	let angle_cos;
	let angle_sin;
	let gradient;

	$effect(() => {
		// Exit if Canvas didn't mount.
		if (!canvas) return;

		// Set the canvas size.
		canvas.width = 250;
		canvas.height = 250;

		// Set the canvas offset.
		offsetx = canvas.width / 2;
		offsety = canvas.height / 2;

		// Get the canvas context.
		ctx = canvas?.getContext('2d');

		// Exit if Canvas didn't mount.
		if (!ctx) return;

		// Set the line width.
		ctx.lineWidth = 1;

		// Draw the gradient.
		for (let i = 0; i < count; i++) {
			angle = (i / countDiv360) * degreesToRadians;
			angle_cos = Math.cos(angle);
			angle_sin = Math.sin(angle);

			ctx.strokeStyle = 'hsl(' + Math.floor(i * oneDivCount * 360) + ', 100%, 50%)';
			ctx.beginPath();
			ctx.moveTo(angle_cos + offsetx, angle_sin + offsety);
			ctx.lineTo(angle_cos * radius + offsetx, angle_sin * radius + offsety);
			ctx.stroke();
		}

		gradient = ctx.createRadialGradient(offsetx, offsetx, 0, offsetx, offsetx, radius);
		gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
		gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

		ctx.fillStyle = gradient;
		ctx.fillRect(0, 0, canvas.width, canvas.height);
	});

	let { ctx = $bindable() }: { ctx: CanvasRenderingContext2D | null } = $props();
</script>

<canvas bind:this={canvas}></canvas>
