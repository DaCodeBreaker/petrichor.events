<script lang="ts">
	import { onMount } from 'svelte';

	const translations: Record<string, string> = {
		english: 'PETRICHOR',
		hindi: 'पेट्रीकोर',
		tamil: 'பெட்ரிகோர்',
		gujarati: 'પેટ્રિકોર',
		malayalam: 'പെട്രിക്കോർ',
		bengali: 'পেট্রিকোর',
		telugu: 'పెట్రికోర్',
		punjabi: 'ਪੈਟ੍ਰਿਕੋਰ'
	};
	const languages = Object.keys(translations);

	let currentLanguage = 0;
	let titleText = translations.english;
	let languageLabel = '';
	let changingLanguage = false;
	let cyclingStarted = false;
	let clicked = false;
	let stage: 'waiting' | 'identity' | 'logo' | 'entering' = 'waiting';
	let scene: HTMLDivElement;
	let languageTimer: ReturnType<typeof setInterval>;
	let transitionTimer: ReturnType<typeof setTimeout>;
	let autoTransitionTimer: ReturnType<typeof setTimeout>;
	let pointerFrame = 0;
	let cameraX = 0;
	let cameraY = 0;
	let targetCameraX = 0;
	let targetCameraY = 0;

	onMount(() => {
		const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const movePointer = (event: PointerEvent) => {
			if (reducedMotion || event.pointerType === 'touch') return;
			targetCameraX = ((event.clientX / innerWidth) - 0.5) * 36;
			targetCameraY = ((event.clientY / innerHeight) - 0.5) * 26;
			if (!pointerFrame) pointerFrame = requestAnimationFrame(animateScene);
		};
		const resetPointer = () => {
			targetCameraX = 0;
			targetCameraY = 0;
			if (!reducedMotion && !pointerFrame) pointerFrame = requestAnimationFrame(animateScene);
		};
		const pointerOut = (event: PointerEvent) => {
			if (!event.relatedTarget) resetPointer();
		};

		window.addEventListener('pointermove', movePointer, { passive: true });
		window.addEventListener('blur', resetPointer);
		document.addEventListener('pointerout', pointerOut);

		const identityTimer = setTimeout(() => (stage = 'identity'), 350);
		const logoTimer = setTimeout(() => (stage = 'logo'), 1500);
		autoTransitionTimer = setTimeout(() => {
			if (!clicked) {
				clicked = true;
				transitionToHome();
			}
		}, 7500);

		return () => {
			window.removeEventListener('pointermove', movePointer);
			window.removeEventListener('blur', resetPointer);
			document.removeEventListener('pointerout', pointerOut);
			clearTimeout(identityTimer);
			clearTimeout(logoTimer);
			clearTimeout(transitionTimer);
			clearTimeout(autoTransitionTimer);
			clearInterval(languageTimer);
			cancelAnimationFrame(pointerFrame);
		};
	});

	function advanceLanguage() {
		currentLanguage = (currentLanguage + 1) % languages.length;
		changingLanguage = true;
		setTimeout(() => {
			titleText = translations[languages[currentLanguage]];
			languageLabel = `Petrichor in ${languages[currentLanguage]}`;
			changingLanguage = false;
		}, 140);
	}

	function explore() {
		if (clicked) {
			clearInterval(languageTimer);
			transitionToHome();
			return;
		}

		clicked = true;
		clearTimeout(autoTransitionTimer);
		cyclingStarted = true;
		let languageSteps = 0;
		languageTimer = setInterval(() => {
			advanceLanguage();
			languageSteps += 1;
			if (languageSteps >= languages.length * 2) {
				clearInterval(languageTimer);
				transitionTimer = setTimeout(transitionToHome, 250);
			}
		}, 340);
	}

	function transitionToHome() {
		clearTimeout(transitionTimer);
		clearInterval(languageTimer);
		stage = 'entering';
		transitionTimer = setTimeout(() => window.location.assign('/home'), 1250);
	}

	function animateScene() {
		pointerFrame = 0;
		cameraX += (targetCameraX - cameraX) * 0.14;
		cameraY += (targetCameraY - cameraY) * 0.14;
		if (scene) scene.style.transform = `translate3d(${cameraX.toFixed(1)}px, ${cameraY.toFixed(1)}px, 0) scale(1.025)`;
		if (Math.abs(targetCameraX - cameraX) + Math.abs(targetCameraY - cameraY) > 0.25) {
			pointerFrame = requestAnimationFrame(animateScene);
		}
	}
</script>

<svelte:head>
	<title>Petrichor — after the rain</title>
	<meta name="description" content="Petrichor, the fragrance of earth after rain." />
</svelte:head>

<main class:entering={stage === 'entering'} class="intro">
	<div class="intro-scene" bind:this={scene} aria-hidden="true">
		<div class="scene-grid"></div>
		<div class="light-field"></div>
		<div class="orbit orbit-one"></div>
		<div class="orbit orbit-two"></div>
		<div class="orbit orbit-three"></div>
		<div class="signal-core"><span></span><i></i></div>
		<div class="coordinate coordinate-one">01 <b>/</b> SIGNAL</div>
		<div class="coordinate coordinate-two">PETRICHOR <b>·</b> IIT PALAKKAD</div>
	</div>

	<div class="identity" class:identity-on={stage === 'identity' || stage === 'logo'}>
		<h1 class:language-shift={changingLanguage} aria-live="polite">{titleText}</h1>
		{#if cyclingStarted}<span class="language-label">{languageLabel}</span>{/if}
		{#if stage === 'logo'}<img class="logo" src="/favicon.png" alt="Petrichor emblem" />{/if}
	</div>

	<div class="transition-shade" aria-hidden="true"></div>
	<button class="enter-hit" type="button" aria-label="Enter Petrichor" on:click={explore}></button>
</main>

<style>
	.intro {
		--cyan: #57e5ff;
		position: relative;
		isolation: isolate;
		width: 100vw;
		height: 100svh;
		min-height: 480px;
		overflow: hidden;
		background: radial-gradient(ellipse at 50% 45%, rgba(0, 101, 166, 0.2), transparent 38%), #02050a;
		color: #effaff;
	}
	.intro-scene, .scene-grid, .light-field { position: absolute; inset: 0; }
	.intro-scene { z-index: 0; overflow: hidden; will-change: transform; transition: opacity 800ms ease, filter 800ms ease; }
	.scene-grid { background-image: linear-gradient(rgba(77, 181, 220, 0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(77, 181, 220, 0.055) 1px, transparent 1px); background-size: 64px 64px; mask-image: radial-gradient(ellipse, #000, transparent 78%); }
	.light-field { background: radial-gradient(circle at 50% 50%, rgba(21, 146, 206, 0.1), transparent 30%), linear-gradient(180deg, transparent, rgba(0, 33, 58, 0.3)); }
	.orbit { position: absolute; top: 50%; left: 50%; border: 1px solid rgba(85, 208, 241, 0.22); border-radius: 50%; transform: translate(-50%, -50%) rotate(-24deg); }
	.orbit-one { width: min(76vw, 960px); height: min(38vh, 330px); }
	.orbit-two { width: min(58vw, 740px); height: min(62vh, 530px); border-style: dashed; opacity: 0.48; transform: translate(-50%, -50%) rotate(34deg); }
	.orbit-three { width: min(38vw, 480px); height: min(78vh, 650px); border-color: rgba(85, 208, 241, 0.11); transform: translate(-50%, -50%) rotate(72deg); }
	.signal-core { position: absolute; top: 50%; left: 50%; display: grid; width: 68px; aspect-ratio: 1; place-items: center; border: 1px solid rgba(108, 230, 255, 0.72); border-radius: 50%; background: radial-gradient(circle, rgba(38, 180, 225, 0.24), rgba(2, 9, 16, 0.88) 68%); box-shadow: 0 0 42px rgba(0, 176, 236, 0.25), inset 0 0 20px rgba(0, 176, 236, 0.22); transform: translate(-50%, -50%); }
	.signal-core::before, .signal-core::after { content: ''; position: absolute; inset: -12px; border: 1px solid rgba(108, 230, 255, 0.32); border-radius: 50%; }
	.signal-core::after { inset: -24px; border-style: dashed; opacity: 0.65; }
	.signal-core span { width: 13px; aspect-ratio: 1; border: 1px solid #effdff; transform: rotate(45deg); box-shadow: 0 0 12px var(--cyan); }
	.signal-core i { position: absolute; width: 4px; aspect-ratio: 1; border-radius: 50%; background: #fff; box-shadow: 0 0 10px #fff; }
	.coordinate { position: absolute; color: rgba(128, 189, 209, 0.62); font: 0.6rem/1.4 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0.16em; }
	.coordinate b { color: var(--cyan); font-weight: 400; }
	.coordinate-one { top: 18%; left: 13%; }
	.coordinate-two { right: 12%; bottom: 17%; }
	.identity { position: absolute; z-index: 2; top: 50%; left: 50%; display: flex; width: min(92vw, 1040px); flex-direction: column; align-items: center; text-align: center; opacity: 0; transform: translate(-50%, -50%); transition: opacity 450ms ease, transform 700ms cubic-bezier(0.2, 0.75, 0.25, 1); }
	.identity-on { opacity: 1; }
	h1 { width: 100%; margin: 0; color: #f0fbff; font-family: var(--ofont, Georgia, serif); font-size: clamp(3.5rem, 9vw, 8rem); font-weight: 800; letter-spacing: 0.055em; line-height: 0.96; text-shadow: 0 0 32px rgba(85, 203, 241, 0.16); transition: opacity 180ms ease; }
	.language-shift { opacity: 0.28; }
	.language-label { display: block; min-height: 1.45em; margin-top: 1.1rem; color: rgba(194, 224, 236, 0.69); font: 500 clamp(0.8rem, 1.3vw, 1rem)/1.4 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0.1em; }
	.logo { display: block; width: clamp(340px, 54vw, 690px); height: clamp(300px, 42vh, 440px); margin: 0.2rem auto 0; object-fit: contain; filter: drop-shadow(0 0 32px rgba(52, 179, 255, 0.32)); animation: logo-arrive 1.2s cubic-bezier(0.2, 0.75, 0.25, 1) both; }
	.enter-hit { position: absolute; z-index: 6; inset: 0; width: 100%; height: 100%; border: 0; background: transparent; cursor: pointer; }
	.enter-hit:focus-visible { outline: 2px solid rgba(122, 230, 255, 0.84); outline-offset: -10px; }
	.transition-shade { position: absolute; z-index: 5; inset: 0; background: #000; opacity: 0; pointer-events: none; transition: opacity 800ms ease; }
	.entering .intro-scene { opacity: 0.22; filter: blur(3px); }
	.entering .identity { opacity: 0; transform: translate(-50%, -53%) scale(0.96); }
	.entering .transition-shade { opacity: 1; }
	.entering .enter-hit { pointer-events: none; }
	@keyframes logo-arrive { from { opacity: 0; transform: translateY(14px) scale(0.9); } to { opacity: 1; transform: translateY(0) scale(1); } }
	@media (max-width: 600px) {
		.orbit-one { width: 94vw; height: 28vh; }
		.orbit-two { width: 80vw; height: 50vh; }
		.orbit-three { width: 58vw; height: 64vh; }
		.coordinate-one { top: 16%; left: 7%; }
		.coordinate-two { right: 7%; bottom: 14%; }
		h1 { font-size: clamp(2.7rem, 12vw, 4.5rem); letter-spacing: 0.025em; }
		.logo { width: 82vw; height: 34vh; }
	}
	@media (prefers-reduced-motion: reduce) {
		.intro-scene, .identity, .transition-shade { transition: none; }
		.logo { animation: none; }
	}
</style>
