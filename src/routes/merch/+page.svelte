<script lang="ts">
	import { onMount } from 'svelte';
	import capImage from '$lib/assets/merch_images/Cap.png';
	import hoodieImage from '$lib/assets/merch_images/Hoodie.png';
	import chaosTeeImage from '$lib/assets/merch_images/White TShirt.png';
	import voidTeeImage from '$lib/assets/merch_images/Black TShirt.png';
	import canopyArtwork from '$lib/assets/HomePage/nature-canopy.png';

	type Product = {
		name: string;
		price: number;
		image: string;
		print: string;
		sizes: string[];
	};
	type Particle = { x: number; y: number; angle: number; radius: number; color: string; size: number };

	const products: Product[] = [
		{
			name: 'PETRICHOR CAP', price: 120, image: capImage,
			print: 'PETRICHOR EMBLEM', sizes: ['FREE SIZE']
		},
		{
			name: 'CHAOS HOODIE', price: 690, image: hoodieImage,
			print: 'CHAOS ARTWORK // FRONT + BACK', sizes: ['S', 'M', 'L', 'XL', 'XXL']
		},
		{
			name: 'CHAOS GRAPHIC TEE', price: 390, image: chaosTeeImage,
			print: 'CHAOS ARTWORK // FRONT + BACK', sizes: ['S', 'M', 'L', 'XL', 'XXL']
		},
		{
			name: 'VOID BLACK TEE', price: 350, image: voidTeeImage,
			print: 'PETRICHOR MARK + CHAOS ART', sizes: ['S', 'M', 'L', 'XL', 'XXL']
		}
	];

	let activeIndex = 0;
	let isTransitioning = false;
	let matrixStatus = 'MATRIX LOCKED // PRODUCT READY';
	let stage: HTMLDivElement;
	let particleCanvas: HTMLCanvasElement;
	let canvasContext: CanvasRenderingContext2D | null = null;
	let productImages: HTMLImageElement[] = [];
	let imageMasks = new Map<string, HTMLCanvasElement>();
	let animationFrame = 0;
	let resizeObserver: ResizeObserver;
	let viewportWidth = 1200;

	function loadImage(src: string): Promise<HTMLImageElement> {
		return new Promise((resolve, reject) => {
			const image = new Image();
			image.onload = () => resolve(image);
			image.onerror = () => reject(new Error(`Unable to load merch image: ${src}`));
			image.src = src;
		});
	}

	function getMask(productIndex: number): HTMLCanvasElement | null {
		const cacheKey = `${productIndex}`;
		const cached = imageMasks.get(cacheKey);
		if (cached) return cached;

		const image = productImages[productIndex];
		if (!image) return null;

		const size = 220;
		const canvas = document.createElement('canvas');
		canvas.width = size;
		canvas.height = size;
		const context = canvas.getContext('2d', { willReadFrequently: true });
		if (!context) return null;

		context.drawImage(image, 0, 0, size, size);

		imageMasks.set(cacheKey, canvas);
		return canvas;
	}

	function canvasSize() {
		if (!particleCanvas || !canvasContext) return { width: 0, height: 0 };
		const rect = particleCanvas.getBoundingClientRect();
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const width = Math.max(1, Math.round(rect.width * dpr));
		const height = Math.max(1, Math.round(rect.height * dpr));
		if (particleCanvas.width !== width || particleCanvas.height !== height) {
			particleCanvas.width = width;
			particleCanvas.height = height;
			canvasContext.setTransform(dpr, 0, 0, dpr, 0, 0);
		}
		return { width: rect.width, height: rect.height };
	}

	function drawProduct(productIndex = activeIndex) {
		if (!canvasContext || !particleCanvas) return;
		const { width, height } = canvasSize();
		if (!width || !height) return;
		canvasContext.clearRect(0, 0, width, height);
		const image = productImages[productIndex];
		if (!image) return;
		const displaySize = Math.min(width * 0.72, height * 0.76, 390);
		canvasContext.imageSmoothingEnabled = true;
		canvasContext.imageSmoothingQuality = 'high';
		canvasContext.drawImage(image, (width - displaySize) / 2, (height - displaySize) / 2 - 12, displaySize, displaySize);
	}

	function makeParticles(mask: HTMLCanvasElement, width: number, height: number, size: number): Particle[] {
		const context = mask.getContext('2d', { willReadFrequently: true });
		if (!context) return [];
		const { data } = context.getImageData(0, 0, mask.width, mask.height);
		const particles: Particle[] = [];
		const offsetX = (width - size) / 2;
		const offsetY = (height - size) / 2 - 12;
		const stride = viewportWidth < 700 ? 7 : 5;

		for (let y = 0; y < mask.height; y += stride) {
			for (let x = 0; x < mask.width; x += stride) {
				if (data[(y * mask.width + x) * 4 + 3] < 80) continue;
				particles.push({
					x: offsetX + (x / mask.width) * size,
					y: offsetY + (y / mask.height) * size,
					angle: Math.random() * Math.PI * 2,
					radius: 70 + Math.random() * 150,
					color: (x + y) % 5 === 0 ? '#3E7A58' : '#70E4FF',
					size: 0.7 + Math.random() * 1.5
				});
			}
		}
		return particles;
	}

	function startTransition(nextIndex: number) {
		if (!canvasContext || !particleCanvas || productImages.length !== products.length) {
			activeIndex = nextIndex;
			drawProduct(nextIndex);
			return;
		}
		cancelAnimationFrame(animationFrame);
		const { width, height } = canvasSize();
		const outgoingMask = getMask(activeIndex);
		const incomingMask = getMask(nextIndex);
		if (!outgoingMask || !incomingMask) {
			activeIndex = nextIndex;
			drawProduct(nextIndex);
			return;
		}

		const size = Math.min(width * 0.72, height * 0.76, 390);
		const outgoing = makeParticles(outgoingMask, width, height, size);
		const incoming = makeParticles(incomingMask, width, height, size);
		activeIndex = nextIndex;
		isTransitioning = true;
		matrixStatus = 'DISSOLVE // REGENERATION IN PROGRESS';
		const startTime = performance.now();
		const duration = 1080;

		const animate = (now: number) => {
			if (!canvasContext) return;
			const progress = Math.min(1, (now - startTime) / duration);
			const eased = 1 - Math.pow(1 - progress, 3);
			canvasContext.clearRect(0, 0, width, height);

			for (const particle of outgoing) {
				const swirl = progress * particle.radius;
				const driftX = Math.cos(particle.angle + progress * 3.6) * swirl;
				const driftY = Math.sin(particle.angle + progress * 3.6) * swirl;
				canvasContext.globalAlpha = 1 - progress;
				canvasContext.fillStyle = particle.color;
				canvasContext.fillRect(particle.x + driftX, particle.y + driftY, particle.size, particle.size);
			}

			for (const particle of incoming) {
				const radius = particle.radius * (1 - eased);
				const x = particle.x + Math.cos(particle.angle + progress * 2.4) * radius;
				const y = particle.y + Math.sin(particle.angle + progress * 2.4) * radius;
				canvasContext.globalAlpha = Math.max(0, Math.min(1, (progress - 0.08) / 0.7));
				canvasContext.fillStyle = particle.color;
				canvasContext.fillRect(x, y, particle.size, particle.size);
			}

			if (progress > 0.42 && progress < 0.86) {
				canvasContext.globalAlpha = (1 - Math.abs(progress - 0.64) / 0.22) * 0.5;
				canvasContext.fillStyle = '#70E4FF';
				canvasContext.fillRect(0, height * (progress - 0.42) / 0.44, width, 1);
			}
			canvasContext.globalAlpha = 1;

			if (progress < 1) {
				animationFrame = requestAnimationFrame(animate);
			} else {
				isTransitioning = false;
				matrixStatus = 'MATRIX LOCKED // PRODUCT READY';
				drawProduct();
			}
		};
		animationFrame = requestAnimationFrame(animate);
	}

	function selectProduct(index: number) {
		if (index === activeIndex) return;
		startTransition(index);
	}

	$: currentProduct = products[activeIndex];
	$: specimenNumber = String(activeIndex + 1).padStart(2, '0');

	onMount(() => {
		let destroyed = false;
		viewportWidth = window.innerWidth;
		canvasContext = particleCanvas.getContext('2d');
		const updateCanvas = () => {
			viewportWidth = window.innerWidth;
			if (!isTransitioning) drawProduct();
		};
		resizeObserver = new ResizeObserver(updateCanvas);
		resizeObserver.observe(stage);
		window.addEventListener('resize', updateCanvas);

		Promise.all(products.map((product) => loadImage(product.image)))
			.then((images) => {
				if (destroyed) return;
				productImages = images;
				drawProduct();
			})
			.catch((error) => {
				console.error('Unable to load the merch inspector artwork.', error);
			});

		return () => {
			destroyed = true;
			cancelAnimationFrame(animationFrame);
			resizeObserver.disconnect();
			window.removeEventListener('resize', updateCanvas);
		};
	});
</script>

<svelte:head>
	<title>Petrichor '26 — Merch Loadout</title>
	<meta name="description" content="Inspect the Petrichor '26 merch lineup and on-campus availability." />
</svelte:head>

<main class="merch-inspector">
	<div class="matrix-grid" aria-hidden="true"></div>
	<img class="moss-vine vine-left" src={canopyArtwork} alt="" aria-hidden="true" />
	<img class="moss-vine vine-right" src={canopyArtwork} alt="" aria-hidden="true" />

	<div class="inspector-shell">
		<header class="inspector-header">
			<div>
				<p class="eyebrow">04 // RECLAIMED LOADOUT // MERCHANDISE</p>
				<h1>HOLOGRAPHIC LOADOUT <span>INSPECTOR</span></h1>
			</div>
			<p class="header-status"><i></i> CAMPUS DROP // NO ONLINE CHECKOUT</p>
		</header>

		<div class="inspector-grid">
			<aside class="selector-column" aria-label="Merchandise selector">
				<p class="column-heading">TERMINAL ITEM SELECTOR <span>// 04 ITEMS</span></p>
				<nav class="product-list" aria-label="Select a merchandise item">
					{#each products as product, index}
						<button
							class="product-option"
							class:active={activeIndex === index}
							aria-pressed={activeIndex === index}
							type="button"
							on:click={() => selectProduct(index)}
						>
							<span class="option-index">{String(index + 1).padStart(2, '0')} /</span>
							<span class="option-name">{product.name}</span>
							<span class="option-price">₹{product.price}</span>
							{#if activeIndex === index}
								<span class="transition-state">[ TRANS_STATE: DISSOLVE_REGEN_02 ]</span>
								<img class="option-vine" src={canopyArtwork} alt="" aria-hidden="true" />
							{/if}
						</button>
					{/each}
				</nav>
				<p class="stock-note">[ STOCK_STATUS: LIMITED DROP_01 // CAMPUS PICKUP JAN 17-18 ]</p>
			</aside>

			<section class="hologram-column" aria-label="Holographic product preview">
				<div class="matrix-readout" aria-live="polite">
					<span>HOLO_MATRIX //</span>
					<span>{matrixStatus}</span>
				</div>
				<div class="hologram-stage" bind:this={stage} class:scanning={isTransitioning}>
					<div class="hologram-glow" aria-hidden="true"></div>
					<div class="emitter-ring" aria-hidden="true"><span></span><i></i></div>
					<canvas
						class="particle-canvas"
						bind:this={particleCanvas}
						aria-label={`${currentProduct.name} product image`}
						role="img"
					></canvas>
					<div class="scan-pulse" aria-hidden="true"></div>
				</div>
			</section>

			<aside class="spec-panel" aria-label="Loadout specification">
				<img class="spec-vine" src={canopyArtwork} alt="" aria-hidden="true" />
				<header class="spec-heading">
					<p>LOADOUT SPECIFICATION</p>
					<h2>// SPECIMEN_{specimenNumber}</h2>
				</header>
				<div class="spec-fields">
					<div class="spec-field"><span>SPECIMEN</span><strong>{specimenNumber} // {currentProduct.name}</strong></div>
					<div class="spec-field"><span>VALUE</span><strong>₹{currentProduct.price} <small>[INR]</small></strong></div>
					<div class="spec-field"><span>MATERIAL / GSM</span><strong>NOT LISTED IN CURRENT CATALOG</strong></div>
					<div class="spec-field"><span>FIT / CUT</span><strong>NOT LISTED IN CURRENT CATALOG</strong></div>
					<div class="spec-field"><span>PRINT / MARK</span><strong>{currentProduct.print}</strong></div>
				</div>
				<div class="size-reference">
					<span>SIZE REFERENCE</span>
					<div>{#each currentProduct.sizes as size}<b>{size}</b>{/each}</div>
				</div>
				<div class="campus-availability">
					<strong>BUY AT IIT PALAKKAD</strong>
					<span>[ ON-CAMPUS DESK // 17 &amp; 18 JAN 2026 ]</span>
				</div>
			</aside>
		</div>
	</div>
</main>

<style>
	.merch-inspector {
		--cyan: #70e4ff;
		position: relative;
		isolation: isolate;
		height: calc(100vh - var(--site-header-height, 7rem));
		height: calc(100svh - var(--site-header-height, 7rem));
		min-height: 0;
		overflow: hidden;
		background: #060a0e;
		color: #e8f8fc;
	}
	.matrix-grid { position: absolute; z-index: 0; inset: 0; opacity: .58; background-image: linear-gradient(rgba(83, 161, 180, .12) 1px, transparent 1px), linear-gradient(90deg, rgba(83, 161, 180, .12) 1px, transparent 1px); background-size: 48px 48px; mask-image: linear-gradient(180deg, #000, rgba(0, 0, 0, .45)); pointer-events: none; }
	.moss-vine { position: absolute; z-index: 0; top: 0; width: min(28vw, 390px); height: 135px; object-fit: cover; opacity: .26; mix-blend-mode: screen; pointer-events: none; mask-image: linear-gradient(180deg, #000 0%, transparent 100%); }
	.vine-left { left: 0; object-position: left top; }.vine-right { right: 0; transform: scaleX(-1); object-position: left top; }
	.inspector-shell { position: relative; z-index: 1; display: grid; width: 100%; height: 100%; grid-template-rows: auto minmax(0, 1fr); gap: .35rem; padding: .45rem clamp(.55rem, 1vw, 1rem); }
	.inspector-header { display: flex; min-width: 0; align-items: end; justify-content: space-between; gap: .65rem; }
	.inspector-header > div { min-width: 0; }
	.eyebrow,.header-status,.column-heading,.option-index,.option-price,.transition-state,.stock-note,.matrix-readout,.spec-heading,.spec-field,.size-reference,.campus-availability { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
	.eyebrow { margin: 0 0 .24rem; color: #83acb7; font-size: clamp(.55rem, .72vw, .72rem); letter-spacing: .1em; }
	.inspector-header h1 { margin: 0; color: var(--cyan); font: 800 clamp(1.1rem, 2.1vw, 2rem)/1 Arial, Helvetica, sans-serif; letter-spacing: -.025em; }
	.inspector-header h1 span { color: #def8ff; font-weight: 500; }
	.header-status { display: flex; max-width: min(26vw, 270px); flex: 0 1 auto; align-items: center; gap: .35rem; margin: 0 0 .12rem; color: #8cabb5; font-size: .54rem; line-height: 1.3; letter-spacing: .04em; text-align: right; white-space: normal; overflow-wrap: anywhere; }
	.header-status i { width: 7px; height: 7px; flex: 0 0 auto; border-radius: 50%; background: var(--cyan); box-shadow: 0 0 10px var(--cyan); }
	.inspector-grid { display: grid; min-height: 0; grid-template-columns: minmax(220px, .82fr) minmax(300px, 1.7fr) minmax(265px, 1fr); align-items: start; gap: clamp(.45rem, .8vw, .75rem); }
	.selector-column { display: grid; min-height: 0; grid-template-rows: auto auto auto; align-self: start; gap: .35rem; padding: .1rem 0; }
	.column-heading { display: flex; align-items: baseline; justify-content: space-between; gap: .4rem; margin: 0; color: var(--cyan); font-size: clamp(.55rem, .68vw, .68rem); letter-spacing: .075em; }
	.column-heading span { color: #75949f; font-size: .54rem; white-space: nowrap; }
	.product-list { display: grid; min-height: 0; grid-template-rows: repeat(4, auto); align-content: start; gap: .35rem; }
	.product-option { position: relative; display: grid; min-width: 0; min-height: 76px; grid-template-columns: 1fr auto; grid-template-rows: auto auto auto; align-content: center; align-items: center; gap: .08rem .35rem; padding: .38rem .48rem; overflow: hidden; border: 1px solid rgba(107, 167, 182, .48); background: linear-gradient(120deg, rgba(15, 35, 43, .88), rgba(7, 16, 22, .9)); color: #edf9fc; text-align: left; cursor: pointer; transition: border-color .18s, background .18s, box-shadow .18s; }
	.product-option:hover,.product-option:focus-visible { border-color: rgba(112, 228, 255, .82); outline: none; }
	.product-option.active { border: 1px solid var(--cyan); background: linear-gradient(120deg, rgba(22, 59, 71, .95), rgba(8, 22, 30, .96)); box-shadow: 0 0 0 1px rgba(112, 228, 255, .12), 0 0 21px rgba(112, 228, 255, .12), inset 0 0 24px rgba(112, 228, 255, .055); }
	.option-index { grid-column: 1; color: #7ca2ad; font-size: .62rem; }
	.active .option-index { color: var(--cyan); }
	.option-name { grid-column: 1; align-self: end; font: 700 clamp(.75rem, .92vw, .94rem)/1.2 Arial, Helvetica, sans-serif; letter-spacing: .015em; }
	.option-price { grid-column: 2; grid-row: 2; color: #d8f5fa; font-size: .7rem; white-space: nowrap; }
	.transition-state { grid-column: 1 / -1; align-self: end; color: #83aeb8; font-size: .55rem; letter-spacing: .035em; }
	.option-vine { position: absolute; top: -3px; right: -18px; width: 88px; height: 45px; object-fit: cover; object-position: top right; opacity: .52; mix-blend-mode: screen; pointer-events: none; }
	.stock-note { max-width: 100%; margin: 0; color: #86a0a9; font-size: clamp(.5rem, .62vw, .62rem); line-height: 1.55; letter-spacing: .045em; }
	.hologram-column { display: grid; width: 100%; height: 100%; min-width: 0; min-height: 0; align-self: stretch; grid-template-rows: auto minmax(0, 1fr); }
	.matrix-readout { z-index: 2; display: grid; justify-self: end; color: #92b0bb; font-size: .57rem; line-height: 1.45; letter-spacing: .04em; text-align: right; }
	.matrix-readout span:first-child { color: #aac7d0; }
	.hologram-stage { position: relative; min-width: 0; min-height: 0; overflow: hidden; }
	.particle-canvas { position: absolute; z-index: 2; inset: 0; display: block; width: 100%; height: 100%; filter: drop-shadow(0 0 23px rgba(112, 228, 255, .2)); }
	.hologram-glow { position: absolute; z-index: 1; left: 50%; bottom: 17%; width: min(48%, 340px); height: 15%; border-radius: 50%; background: radial-gradient(ellipse, rgba(112, 228, 255, .58) 0%, rgba(65, 196, 224, .24) 34%, rgba(34, 134, 160, .08) 62%, transparent 78%); filter: blur(12px); transform: translateX(-50%); pointer-events: none; }
	.emitter-ring { position: absolute; z-index: 1; left: 50%; bottom: 3%; width: min(79%, 540px); height: 27%; min-height: 100px; border: 1px solid rgba(112, 228, 255, .38); border-radius: 50%; background: radial-gradient(ellipse, rgba(112, 228, 255, .15), rgba(8, 24, 31, .06) 46%, transparent 70%); box-shadow: inset 0 0 22px rgba(112, 228, 255, .13), 0 0 25px rgba(112, 228, 255, .09); transform: translateX(-50%); }
	.emitter-ring::before,.emitter-ring::after { position: absolute; inset: 11% -8%; border: 1px solid rgba(112, 228, 255, .25); border-radius: 50%; content: ''; }.emitter-ring::after { inset: 23% 5%; border-style: dashed; opacity: .72; }
	.emitter-ring span { position: absolute; top: 44%; left: 50%; width: 17%; height: 25%; border: 1px solid rgba(112, 228, 255, .42); border-radius: 50%; background: rgba(112, 228, 255, .13); box-shadow: 0 0 22px rgba(112, 228, 255, .34); transform: translate(-50%, -50%); }
	.emitter-ring i { position: absolute; top: 43%; left: 50%; width: 6px; height: 6px; border-radius: 50%; background: #e4fbff; box-shadow: 0 0 12px 4px rgba(112, 228, 255, .72); transform: translate(-50%, -50%); }
	.scan-pulse { position: absolute; z-index: 3; top: 20%; left: 0; width: 100%; height: 1px; background: var(--cyan); opacity: 0; box-shadow: 0 0 14px 2px rgba(112, 228, 255, .4); pointer-events: none; }
	.scanning .scan-pulse { animation: scan 1.05s ease-in-out both; }
	@keyframes scan { 0% { top: 17%; opacity: 0; } 22% { opacity: .75; } 80% { opacity: .32; } 100% { top: 86%; opacity: 0; } }
	.spec-panel { position: relative; display: flex; min-width: 0; min-height: 0; flex-direction: column; align-self: start; gap: .38rem; padding: .5rem; overflow: hidden; border: 1px solid rgba(100, 169, 187, .56); background: linear-gradient(145deg, rgba(13, 29, 37, .92), rgba(5, 13, 19, .96)); box-shadow: inset 0 0 24px rgba(78, 190, 211, .04); }
	.spec-panel::before,.spec-panel::after { position: absolute; z-index: 1; width: 20px; height: 20px; border-color: var(--cyan); border-style: solid; content: ''; pointer-events: none; }.spec-panel::before { top: -1px; left: -1px; border-width: 2px 0 0 2px; }.spec-panel::after { right: -1px; bottom: -1px; border-width: 0 2px 2px 0; }
	.spec-vine { position: absolute; top: 0; right: -25px; width: 115px; height: 84px; object-fit: cover; opacity: .27; mix-blend-mode: screen; pointer-events: none; }
	.spec-heading { position: relative; z-index: 1; display: flex; flex-wrap: wrap; align-items: baseline; gap: .25rem; padding-bottom: .3rem; border-bottom: 1px solid rgba(103, 171, 188, .38); color: var(--cyan); font-size: clamp(.59rem, .7vw, .72rem); letter-spacing: .045em; }
	.spec-heading p,.spec-heading h2 { margin: 0; font: inherit; }.spec-heading h2 { color: #d8f5fa; }
	.spec-fields { display: grid; min-height: 0; gap: .28rem; }
	.spec-field { display: grid; min-width: 0; gap: .08rem; padding: .32rem .4rem; border: 1px solid rgba(91, 151, 169, .42); background: rgba(15, 34, 42, .54); }
	.spec-field span,.size-reference>span { color: #83a7b2; font-size: .5rem; letter-spacing: .035em; }
	.spec-field strong { color: #effaff; font-size: clamp(.56rem, .67vw, .68rem); font-weight: 500; line-height: 1.25; overflow-wrap: anywhere; }.spec-field small { color: #94b7c1; font-size: .85em; }
	.size-reference { display: grid; gap: .22rem; padding: 0; }
	.size-reference div { display: flex; flex-wrap: wrap; gap: .2rem; }
	.size-reference b { display: grid; min-width: 29px; min-height: 22px; place-items: center; padding: .1rem .25rem; border: 1px solid rgba(97, 158, 176, .46); color: #cce4e9; font-size: .54rem; font-weight: 400; }
	.campus-availability { display: grid; gap: .24rem; margin-top: .15rem; }
	.campus-availability strong { display: grid; min-height: 36px; place-items: center; border: 1px solid rgba(112, 228, 255, .88); background: linear-gradient(100deg, #70e4ff, #43c7e2); color: #06131a; font: 800 clamp(.68rem, .88vw, .9rem)/1.1 Arial, Helvetica, sans-serif; letter-spacing: .045em; text-align: center; box-shadow: 0 0 14px rgba(112, 228, 255, .11); }
	.campus-availability span { color: #9bb9c2; font-size: .55rem; line-height: 1.4; letter-spacing: .025em; text-align: center; }
	@media (max-width: 1050px) {
		.merch-inspector { height: auto; min-height: calc(100svh - var(--site-header-height, 7rem)); overflow: visible; }
		.inspector-shell { height: auto; min-height: calc(100svh - var(--site-header-height, 7rem)); }
		.inspector-grid { grid-template-columns: minmax(220px, .75fr) minmax(0, 1.25fr); grid-template-rows: auto auto; }
		.selector-column { grid-column: 1 / -1; grid-template-rows: auto auto auto; }
		.product-list { grid-template-columns: repeat(4, minmax(0, 1fr)); grid-template-rows: minmax(76px, auto); }
		.spec-panel { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; }
		.spec-heading,.spec-fields,.size-reference,.campus-availability { grid-column: span 2; }
		.spec-fields { grid-template-columns: repeat(2, minmax(0, 1fr)); }
		.spec-field:first-child { grid-column: span 2; }
		.hologram-column { min-height: 440px; }
		.stock-note { margin-top: .25rem; }
	}
	@media (max-width: 680px) {
		.inspector-shell { padding: .8rem .75rem 1.2rem; gap: .75rem; }
		.inspector-header { align-items: start; }
		.inspector-header h1 { font-size: clamp(1rem, 4.4vw, 1.45rem); }
		.header-status { max-width: 120px; font-size: .48rem; line-height: 1.4; }
		.eyebrow { font-size: .49rem; }
		.inspector-grid { display: flex; flex-direction: column; gap: .8rem; }
		.selector-column { display: block; }
		.column-heading { margin-bottom: .45rem; }
		.product-list { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: none; gap: .3rem; }
		.product-option { min-height: 72px; padding: .4rem; }
		.option-name { font-size: .72rem; }.option-price { font-size: .62rem; }.transition-state { font-size: .44rem; }
		.stock-note { margin-top: .45rem; font-size: .48rem; }
		.hologram-column { min-height: 350px; }
		.matrix-readout { font-size: .5rem; }
		.spec-panel { display: flex; gap: .35rem; padding: .45rem; }
		.spec-fields { grid-template-columns: repeat(2, minmax(0, 1fr)); }
		.spec-field { padding: .3rem; }.spec-field strong { font-size: .56rem; }
		.campus-availability strong { min-height: 42px; }
		.vine-left,.vine-right { width: 48vw; height: 90px; opacity: .18; }
	}
	@media (prefers-reduced-motion: reduce) { *,*::before,*::after { animation-duration: .01ms !important; scroll-behavior: auto !important; } }
</style>
