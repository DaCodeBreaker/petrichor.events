<script lang="ts">
	import { onMount } from 'svelte';

	let trailRoot: HTMLDivElement;
	let trailGlow: SVGPathElement;
	let trailLine: SVGPathElement;
	let trailGradient: SVGLinearGradientElement;
	let cursorHead: HTMLSpanElement;
	let isVisible = false;
	let isTracing = false;

	onMount(() => {
		const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
		const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (!finePointer || reducedMotion) return;

		document.body.classList.add('custom-cursor-active');
		const points: Array<{ x: number; y: number }> = [];
		let targetX = 0;
		let targetY = 0;
		let cursorX = 0;
		let cursorY = 0;
		let pointerFrame = 0;
		let fadeTimer: ReturnType<typeof setTimeout>;

		const paintCursor = () => {
			pointerFrame = 0;
			cursorX += (targetX - cursorX) * 0.36;
			cursorY += (targetY - cursorY) * 0.36;
			cursorHead.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
			if (Math.abs(targetX - cursorX) + Math.abs(targetY - cursorY) > 0.35) {
				pointerFrame = requestAnimationFrame(paintCursor);
			}
		};

		const fadeTrail = () => {
			isTracing = false;
			clearTimeout(fadeTimer);
			fadeTimer = setTimeout(() => {
				isVisible = false;
				points.length = 0;
				trailGlow.setAttribute('d', '');
				trailLine.setAttribute('d', '');
			}, 900);
		};

		const movePointer = (event: PointerEvent) => {
			if (event.pointerType === 'touch') return;
			targetX = event.clientX;
			targetY = event.clientY;
			if (!isVisible) {
				cursorX = targetX;
				cursorY = targetY;
			}

			points.push({ x: targetX, y: targetY });
			if (points.length > 24) points.shift();
			const path = points
				.map((point, index) => `${index ? 'L' : 'M'} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`)
				.join(' ');
			trailGlow.setAttribute('d', path);
			trailLine.setAttribute('d', path);
			trailGradient.setAttribute('x1', String(points[0].x));
			trailGradient.setAttribute('y1', String(points[0].y));
			trailGradient.setAttribute('x2', String(targetX));
			trailGradient.setAttribute('y2', String(targetY));

			isVisible = true;
			isTracing = true;
			if (!pointerFrame) pointerFrame = requestAnimationFrame(paintCursor);
			clearTimeout(fadeTimer);
			fadeTimer = setTimeout(() => (isTracing = false), 520);
		};

		const resize = () => {
			trailRoot.querySelector('svg')?.setAttribute('viewBox', `0 0 ${innerWidth} ${innerHeight}`);
		};
		const pointerOut = (event: PointerEvent) => {
			if (!event.relatedTarget) fadeTrail();
		};

		resize();
		window.addEventListener('pointermove', movePointer, { passive: true });
		window.addEventListener('resize', resize, { passive: true });
		window.addEventListener('blur', fadeTrail);
		document.addEventListener('pointerout', pointerOut);

		return () => {
			document.body.classList.remove('custom-cursor-active');
			window.removeEventListener('pointermove', movePointer);
			window.removeEventListener('resize', resize);
			window.removeEventListener('blur', fadeTrail);
			document.removeEventListener('pointerout', pointerOut);
			clearTimeout(fadeTimer);
			cancelAnimationFrame(pointerFrame);
		};
	});
</script>

<div class="cursor-trail" class:is-visible={isVisible} class:is-tracing={isTracing} bind:this={trailRoot} aria-hidden="true">
	<svg class="cursor-trail-svg">
		<defs>
			<linearGradient bind:this={trailGradient} id="petrichor-cursor-gradient" gradientUnits="userSpaceOnUse">
				<stop offset="0" stop-color="#72eaf2" stop-opacity="0" />
				<stop offset=".56" stop-color="#72eaf2" stop-opacity=".76" />
				<stop offset="1" stop-color="#f5fdff" stop-opacity="1" />
			</linearGradient>
		</defs>
		<path class="cursor-trail-glow" bind:this={trailGlow} />
		<path class="cursor-trail-line" bind:this={trailLine} />
	</svg>
	<span class="cursor-head" bind:this={cursorHead}><i></i><i></i><b></b></span>
</div>

<style>
	:global(body.custom-cursor-active),
	:global(body.custom-cursor-active *) {
		cursor: none !important;
	}

	:global(body.custom-cursor-active input),
	:global(body.custom-cursor-active textarea),
	:global(body.custom-cursor-active [contenteditable='true']) {
		cursor: text !important;
	}

	.cursor-trail {
		position: fixed;
		inset: 0;
		z-index: 10000;
		visibility: hidden;
		opacity: 0;
		pointer-events: none;
		transition: opacity 180ms ease, visibility 180ms ease;
		will-change: opacity;
	}

	.cursor-trail.is-visible {
		visibility: visible;
		opacity: 1;
	}

	.cursor-trail-svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: visible;
	}

	.cursor-trail-glow,
	.cursor-trail-line {
		fill: none;
		stroke-linecap: round;
		stroke-linejoin: round;
		transition: opacity 800ms ease-out;
	}

	.cursor-trail-glow {
		stroke: rgba(82, 221, 255, 0.46);
		stroke-width: 8px;
		filter: blur(6px);
		opacity: 0;
	}

	.cursor-trail-line {
		stroke: url(#petrichor-cursor-gradient);
		stroke-width: 1.6px;
		filter: drop-shadow(0 0 4px rgba(73, 190, 255, 0.68));
		opacity: 0;
	}

	.cursor-trail.is-tracing .cursor-trail-glow {
		opacity: 0.58;
	}

	.cursor-trail.is-tracing .cursor-trail-line {
		opacity: 1;
	}

	.cursor-head {
		position: absolute;
		top: 0;
		left: 0;
		width: 28px;
		height: 28px;
		display: grid;
		place-items: center;
		filter: drop-shadow(0 0 4px rgba(93, 207, 255, 0.62));
		will-change: transform;
	}

	.cursor-head i:first-child {
		position: absolute;
		inset: 1px;
		border: 1px dashed rgba(150, 232, 255, 0.72);
		border-radius: 50%;
		animation: spin 5s linear infinite;
	}

	.cursor-head i:nth-child(2) {
		width: 10px;
		height: 10px;
		border: 1px solid rgba(199, 245, 255, 0.78);
		border-radius: 50% 12% 50% 12%;
		background: rgba(114, 210, 255, 0.12);
		transform: rotate(45deg);
	}

	.cursor-head b {
		position: absolute;
		width: 4px;
		height: 4px;
		border-radius: 50%;
		background: #fff;
		box-shadow: 0 0 5px #fff;
	}

	@keyframes spin {
		to { transform: rotate(360deg); }
	}

	@media (hover: none), (pointer: coarse), (prefers-reduced-motion: reduce) {
		.cursor-trail { display: none; }
	}
</style>
