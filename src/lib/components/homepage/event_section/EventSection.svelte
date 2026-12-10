<script lang="ts">
	import { onMount } from 'svelte';
	import EventCard from '$lib/components/homepage/event_section/EventCard.svelte';
	import cultural from '$lib/assets/HomePage/sector-cultural.jpg';
	import technical from '$lib/assets/HomePage/sector-technical.jpg';
	import informals from '$lib/assets/HomePage/sector-informals.jpg';
	import hackathon from '$lib/assets/HomePage/sector-hackathon.jpg';

	const events = [
		{ id: 'hackathon', title: 'Hackathon', image: hackathon, label: 'BUILD • CODE • COLLABORATE' },
		{ id: 'events/technical', title: 'Technical', image: technical, label: 'ROBOTICS • INNOVATION • DESIGN' },
		{ id: 'events/informals', title: 'Informals', image: informals, label: 'GAMES • ESPORTS • COMMUNITY' },
		{ id: 'events/cultural', title: 'Cultural', image: cultural, label: 'MUSIC • DANCE • PERFORMANCE' }
	];

	let track: HTMLDivElement;
	let stage: HTMLDivElement;
	let scroller: HTMLElement;
	let progress = 0;
	let activeIndex = 0;
	let orbitStyles: string[] = [];
	let updateFrame = 0;
	let hoverFrame = 0;
	let previousHoverFrame = 0;
	let isCarouselHovered = false;
	let isStageVisible = false;
	let autoResumeTimer: ReturnType<typeof setTimeout> | undefined;
	let isStackedLayout = false;
	$: orbitStyles = events.map((_, index) => cardPosition(index, progress));

	onMount(() => {
		scroller = document.querySelector('.maincontent') as HTMLElement;
		if (!scroller || !track || !stage) return;
		const stackedQuery = matchMedia('(max-width: 680px), (prefers-reduced-motion: reduce)');
		isStackedLayout = stackedQuery.matches;
		let cardObserver: IntersectionObserver | undefined;
		if (isStackedLayout) {
			cardObserver = new IntersectionObserver((entries) => {
				if (!entries.some((entry) => entry.isIntersecting)) return;
				const scrollBounds = scroller.getBoundingClientRect();
				const focusY = scrollBounds.top + scrollBounds.height * 0.52;
				const nearest = [...track.querySelectorAll<HTMLElement>('.orbit-card')]
					.map((card) => ({ card, distance: Math.abs(card.getBoundingClientRect().top + card.getBoundingClientRect().height / 2 - focusY) }))
					.sort((first, second) => first.distance - second.distance)[0];
				if (nearest) activeIndex = Number(nearest.card.dataset.index ?? 0);
			}, { root: scroller, threshold: [0.1, 0.35, 0.6] });
			track.querySelectorAll<HTMLElement>('.orbit-card').forEach((card) => cardObserver?.observe(card));
		}

		const updateProgress = () => {
			updateFrame = 0;
			if (isStackedLayout) return;
			const trackBounds = track.getBoundingClientRect();
			const scrollBounds = scroller.getBoundingClientRect();
			const travel = Math.max(track.offsetHeight - stage.offsetHeight, 1);
			progress = Math.max(0, Math.min(1, (scrollBounds.top - trackBounds.top) / travel));
			activeIndex = Math.round(progress * events.length) % events.length;
		};
		const requestUpdate = () => {
			if (!updateFrame) updateFrame = requestAnimationFrame(updateProgress);
		};
		const startHoverLoop = () => {
			if (isStackedLayout) return;
			isCarouselHovered = true;
			previousHoverFrame = 0;
			if (!hoverFrame) hoverFrame = requestAnimationFrame(animateHoverLoop);
		};
		const stopHoverLoop = () => {
			isCarouselHovered = false;
			previousHoverFrame = 0;
			cancelAnimationFrame(hoverFrame);
			hoverFrame = 0;
		};
		const handleScroll = () => {
			stopHoverLoop();
			clearTimeout(autoResumeTimer);
			requestUpdate();
			autoResumeTimer = setTimeout(() => {
				if (isStageVisible && stage.matches(':hover')) startHoverLoop();
			}, 1200);
		};
		const observer = new ResizeObserver(requestUpdate);
		const stageObserver = new IntersectionObserver(([entry]) => {
			isStageVisible = entry.isIntersecting;
			if (isStageVisible && stage.matches(':hover')) startHoverLoop();
			else if (!isStageVisible) stopHoverLoop();
		}, { root: scroller, threshold: 0.12 });
		observer.observe(track);
		observer.observe(stage);
		stageObserver.observe(stage);
		scroller.addEventListener('scroll', handleScroll, { passive: true });
		window.addEventListener('resize', requestUpdate, { passive: true });
		stage.addEventListener('pointerenter', startHoverLoop);
		stage.addEventListener('pointerleave', stopHoverLoop);
		updateProgress();

		return () => {
			cardObserver?.disconnect();
			observer.disconnect();
			stageObserver.disconnect();
			scroller.removeEventListener('scroll', handleScroll);
			window.removeEventListener('resize', requestUpdate);
			stage.removeEventListener('pointerenter', startHoverLoop);
			stage.removeEventListener('pointerleave', stopHoverLoop);
			cancelAnimationFrame(updateFrame);
			cancelAnimationFrame(hoverFrame);
			clearTimeout(autoResumeTimer);
		};
	});

	function animateHoverLoop(timestamp: number) {
		if (!isCarouselHovered) {
			hoverFrame = 0;
			return;
		}
		if (!previousHoverFrame) previousHoverFrame = timestamp;
		const elapsed = Math.min(timestamp - previousHoverFrame, 80);
		previousHoverFrame = timestamp;
		progress = (progress + elapsed / 16000) % 1;
		activeIndex = Math.round(progress * events.length) % events.length;
		hoverFrame = requestAnimationFrame(animateHoverLoop);
	}

	function cardPosition(index: number, currentProgress: number) {
		// Carry the last item through one full orbit so it wraps cleanly to the first.
		const phase = currentProgress * events.length;
		const angle = ((index - phase) / events.length) * Math.PI * 2;
		const depth = (Math.cos(angle) + 1) / 2;
		const x = Math.sin(angle) * 20;
		const y = (1 - Math.cos(angle)) * -3.5;
		const scale = 0.5 + depth * 0.5;
		const opacity = 0.32 + depth * 0.68;
		const turn = Math.sin(angle) * -22;
		return `--orbit-x:${x}vw;--orbit-y:${y}vh;--orbit-scale:${scale};--orbit-opacity:${opacity};--orbit-turn:${turn}deg;z-index:${Math.round(depth * 10) + 1}`;
	}

	function jumpTo(index: number) {
		if (!scroller || !track || !stage) return;
			isCarouselHovered = false;
		previousHoverFrame = 0;
		cancelAnimationFrame(hoverFrame);
		hoverFrame = 0;
		clearTimeout(autoResumeTimer);
		autoResumeTimer = setTimeout(() => {
			if (!isStackedLayout && stage.matches(':hover')) startHoverLoop();
		}, 2600);
		if (isStackedLayout) {
			const card = track.querySelectorAll<HTMLElement>('.orbit-card')[index];
			if (!card) return;
			activeIndex = index;
			const cardTop = card.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
			scroller.scrollTo({ top: cardTop - scroller.clientHeight * 0.18, behavior: 'smooth' });
			return;
		}
		const trackTop = track.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
		const travel = Math.max(track.offsetHeight - stage.offsetHeight, 0);
		const currentPhase = progress * events.length;
		const destinationPhase = [index, index + events.length]
			.filter((phase) => phase <= events.length)
			.sort((first, second) => Math.abs(first - currentPhase) - Math.abs(second - currentPhase))[0];
		scroller.scrollTo({ top: trackTop + travel * (destinationPhase / events.length), behavior: 'smooth' });
	}
</script>

<div class="events-page-background">
	<div class="event-intro">
		<p class="eyebrow"><span></span> PETRICHOR '26 <b>//</b> FREQUENCY SELECTOR</p>
		<p class="intro-status">SYS_STATUS: <strong>ACTIVE</strong> <i>//</i> IIT PALAKKAD</p>
	</div>

	<div class="spiral-track" bind:this={track}>
		<div class="spiral-stage" bind:this={stage}>
			<nav class="category-rail" aria-label="Event categories">
				<p class="rail-heading">01 // INTERACTIVE FREQUENCY INDEX</p>
				<h2 class="rail-title-heading">CHOOSE YOUR FREQUENCY</h2>
				{#each events as event, index}
					<button class:active={activeIndex === index} type="button" aria-current={activeIndex === index ? 'step' : undefined} on:click={() => jumpTo(index)}>
						<span class="rail-number">[0{index + 1}]</span>
						<span class="rail-copy"><span class="rail-name">{event.title}</span><span class="rail-description">{event.label}</span></span>
						<span class="rail-state" aria-hidden="true">{activeIndex === index ? '●' : '○'}</span>
					</button>
				{/each}
				<p class="rail-hint">SCROLL <i aria-hidden="true">[ ↓ / ↑ ]</i> TO ROTATE NEXUS</p>
			</nav>

			<div class="orbit-scene" aria-label="Scroll through the festival event categories">
				<div class="orbit-grid" aria-hidden="true"></div>
				<div class="orbit-ring ring-a" aria-hidden="true"></div>
				<div class="orbit-ring ring-b" aria-hidden="true"></div>
				<div class="orbit-ring ring-c" aria-hidden="true"></div>
				{#each events as event, index}
					<a
						class="orbit-card"
						class:active={activeIndex === index}
						style={orbitStyles[index]}
						data-index={index}
						href={`/${event.id}`}
						aria-label={`Explore ${event.title}`}
						aria-current={activeIndex === index ? 'step' : undefined}
					>
						<EventCard eventName={event.title} imageUrl={event.image} number={`0${index + 1}`} active={activeIndex === index} />
					</a>
				{/each}
				<div class="scene-readout" aria-hidden="true"><span>LIVE POSITION // FREQUENCY LOCK</span><b>0{activeIndex + 1} <i>/</i> 04</b><small>FREQUENCY_{String(activeIndex + 1).padStart(2, '0')}_ACTIVE</small></div>
			</div>
		</div>
	</div>
	<div class="event-endnote"><span></span> ONE FESTIVAL. MANY WAYS IN.</div>
</div>

<style>
	.events-page-background {
		--cyan: #57e5ff;
		position: relative;
		isolation: isolate;
		width: 100%;
		overflow: clip;
		color: #e9f7fc;
		background:
			radial-gradient(ellipse at 76% 44%, rgba(0, 111, 180, 0.14), transparent 36%),
			linear-gradient(180deg, #02060b, #030a12 52%, #02060b);
	}
	.events-page-background::before {
		content: '';
		position: absolute;
		z-index: -1;
		inset: 0;
		pointer-events: none;
		background-image: linear-gradient(rgba(67, 166, 208, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(67, 166, 208, 0.035) 1px, transparent 1px);
		background-size: 72px 72px;
		mask-image: linear-gradient(180deg, transparent, #000 12%, #000 90%, transparent);
	}
	.event-intro { display: flex; align-items: center; justify-content: space-between; width: min(1560px, calc(100% - 5vw)); min-height: 3.25rem; margin: 0 auto; padding: 0 1.1rem; border-bottom: 1px solid rgba(95, 167, 193, 0.28); box-sizing: border-box; }
	.eyebrow, .rail-heading, .rail-hint, .scene-readout, .event-endnote { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0.14em; }
	.eyebrow { display: flex; align-items: center; gap: 0.7rem; margin: 0; color: #a3c2ce; font-size: 0.65rem; }
	.eyebrow span, .event-endnote span { width: 7px; height: 7px; border-radius: 50%; background: var(--cyan); box-shadow: 0 0 12px var(--cyan); }
	.eyebrow b { color: #4a7184; font-weight: 400; }
	.intro-status { margin: 0; color: #a4c0ca; font: 0.62rem ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0.06em; }
	.intro-status strong { color: var(--cyan); font-weight: 500; }
	.intro-status i { color: #527587; font-style: normal; }
	.spiral-track { position: relative; height: 320svh; }
	.spiral-stage {
		position: sticky;
		top: 0;
		display: grid;
		grid-template-columns: minmax(320px, 0.78fr) minmax(0, 2fr);
		align-items: center;
		gap: clamp(1rem, 2.5vw, 2.6rem);
		width: min(1500px, calc(100% - 6vw));
		height: min(100svh, 1050px);
		min-height: 620px;
		margin: 0 auto;
		padding: 1.5rem 0;
		box-sizing: border-box;
	}
	.category-rail { position: relative; z-index: 20; display: flex; flex-direction: column; gap: 0.55rem; }
	.rail-heading { margin: 0 0 0.1rem; color: #80d9ec; font-size: 0.58rem; letter-spacing: 0.08em; }
	.rail-title-heading { position: relative; margin: 0 0 0.8rem; padding: 0.1rem 0.45rem; color: #f1fbff; font: 700 clamp(1.15rem, 1.45vw, 1.6rem)/1.1 Arial, sans-serif; letter-spacing: -0.025em; white-space: nowrap; }
	.rail-title-heading::before, .rail-title-heading::after { position: absolute; top: 0; width: 1px; height: 100%; background: var(--cyan); content: ''; }
	.rail-title-heading::before { left: 0; }
	.rail-title-heading::after { right: 0; }
	.category-rail button { display: grid; grid-template-columns: 3.1rem 1fr 1rem; align-items: center; gap: 0.45rem; width: 100%; min-height: 76px; padding: 0.75rem 0.65rem; border: 1px solid rgba(118, 159, 179, 0.2); border-left: 3px solid rgba(118, 159, 179, 0.22); border-radius: 5px; background: linear-gradient(110deg, rgba(20, 39, 51, 0.72), rgba(5, 14, 22, 0.62)); color: #7794a2; text-align: left; cursor: pointer; transition: color 220ms ease, border-color 220ms ease, background 220ms ease, box-shadow 220ms ease; }
	.category-rail button:hover, .category-rail button.active { border-color: rgba(87, 229, 255, 0.92); border-left-color: var(--cyan); background: linear-gradient(90deg, rgba(35, 151, 190, 0.19), rgba(5, 14, 22, 0.64)); color: #e7f9ff; box-shadow: 0 0 18px rgba(56, 208, 245, 0.13), inset 0 0 20px rgba(32, 166, 207, 0.08); }
	.rail-number { color: #5d8497; font: 700 1rem/1 ui-monospace, SFMono-Regular, Menlo, monospace; }
	.category-rail button.active .rail-number { color: var(--cyan); }
	.rail-copy { display: flex; flex-direction: column; gap: 0.32rem; min-width: 0; }
	.rail-name { color: #edfaff; font-size: 1.08rem; font-weight: 700; letter-spacing: 0.02em; text-transform: uppercase; }
	.rail-description { overflow: hidden; color: #83a6b4; font: 0.56rem ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0.025em; text-overflow: ellipsis; white-space: nowrap; }
	.rail-state { color: #47687a; font-size: 0.55rem; }
	.category-rail button.active .rail-state { color: var(--cyan); text-shadow: 0 0 10px var(--cyan); }
	.rail-hint { display: flex; align-items: center; gap: 0.5rem; margin: 0.8rem 0 0; color: #7b9aa8; font-size: 0.53rem; letter-spacing: 0.04em; }
	.rail-hint i { color: var(--cyan); font-size: 0.8rem; font-style: normal; }
	.orbit-scene { position: relative; width: 100%; height: 100%; min-height: 420px; perspective: 1400px; transform-style: preserve-3d; }
	.orbit-grid { position: absolute; inset: 10% 0; opacity: 0.36; background-image: linear-gradient(rgba(67, 166, 208, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(67, 166, 208, 0.06) 1px, transparent 1px); background-size: 44px 44px; mask-image: radial-gradient(ellipse, #000, transparent 72%); }
	.orbit-ring { position: absolute; top: 50%; left: 50%; border: 1px solid rgba(61, 190, 229, 0.27); border-radius: 50%; pointer-events: none; transform: translate(-50%, -50%) rotate(-20deg); }
	.ring-a { width: 116%; height: 45%; box-shadow: 0 0 28px rgba(18, 145, 198, 0.1); }
	.ring-b { width: 100%; height: 62%; border-style: dashed; opacity: 0.45; transform: translate(-50%, -50%) rotate(8deg); }
	.ring-c { width: 87%; height: 78%; border-color: rgba(61, 190, 229, 0.12); transform: translate(-50%, -50%) rotate(18deg); }
	.orbit-card { position: absolute; top: 50%; left: 50%; display: block; width: min(43vw, 640px); height: min(53vh, 420px); min-height: 300px; color: inherit; text-decoration: none; opacity: var(--orbit-opacity); transform: translate3d(calc(-50% + var(--orbit-x)), calc(-50% + var(--orbit-y)), 0) rotateY(var(--orbit-turn)) scale(var(--orbit-scale)); transform-style: preserve-3d; transition: opacity 520ms ease, filter 520ms ease; filter: saturate(0.72) brightness(0.66); }
	.orbit-card.active { filter: saturate(1) brightness(1); }
	.orbit-card:focus-visible { outline: 2px solid var(--cyan); outline-offset: 7px; opacity: 1; }
	.scene-readout { position: absolute; right: 0; bottom: 2%; display: flex; flex-direction: column; gap: 0.45rem; color: #648697; font-size: 0.53rem; text-align: right; }
	.scene-readout b { color: #d4eff7; font-size: 0.8rem; font-weight: 400; }
	.scene-readout i { color: var(--cyan); font-style: normal; }
	.scene-readout small { color: var(--cyan); font-size: 0.52rem; }
	.event-endnote { display: flex; align-items: center; justify-content: center; gap: 0.75rem; padding: 0 1rem 2.5rem; color: #7695a4; font-size: 0.58rem; }
	.event-endnote span { width: 5px; height: 5px; }
	@media (max-width: 900px) {
		.event-intro { width: calc(100% - 2rem); }
		.spiral-stage { grid-template-columns: minmax(250px, 0.82fr) minmax(0, 1.4fr); width: calc(100% - 2rem); gap: 0.8rem; }
		.rail-title-heading { font-size: clamp(1rem, 1.8vw, 1.35rem); }
		.orbit-card { width: min(45vw, 480px); height: min(42vh, 320px); }
	}
	@media (max-width: 680px) {
		.event-intro { width: calc(100% - 2rem); min-height: 2.8rem; padding: 0 0.2rem; }
		.intro-status { display: none; }
		.spiral-track { height: auto; padding: 0 1rem 2.4rem; }
		.spiral-stage { position: relative; top: auto; display: flex; width: 100%; height: auto; min-height: 0; flex-direction: column; align-items: stretch; gap: 1.2rem; padding: 0; }
		.category-rail { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.3rem; }
		.rail-heading, .rail-title-heading, .rail-hint { grid-column: 1 / -1; }
		.rail-title-heading { margin-bottom: 0.35rem; font-size: clamp(0.95rem, 5vw, 1.35rem); letter-spacing: -0.03em; white-space: normal; }
		.category-rail button { grid-template-columns: 2rem 1fr; min-height: 68px; padding: 0.58rem 0.4rem; }
		.rail-name { font-size: 0.82rem; }
		.rail-description { font-size: 0.45rem; }
		.rail-state { display: none; }
		.rail-hint { margin: 0.6rem 0 0.3rem; }
		.orbit-scene { display: grid; height: auto; min-height: 0; gap: 1rem; perspective: none; }
		.orbit-grid, .orbit-ring { display: none; }
		.orbit-card { position: relative; top: auto; left: auto; width: 100%; height: clamp(210px, 60vw, 300px); min-height: 0; opacity: 1 !important; filter: none !important; transform: none !important; }
		.scene-readout { position: relative; right: auto; bottom: auto; flex-direction: row; justify-content: flex-end; }
		.event-endnote { padding-bottom: 2rem; }
	}
	@media (prefers-reduced-motion: reduce) {
		.spiral-track { height: auto; }
		.spiral-stage { position: relative; top: auto; height: auto; min-height: 0; grid-template-columns: 1fr; padding: 1rem 0 2rem; }
		.category-rail { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
		.rail-heading, .rail-title-heading, .rail-hint { grid-column: 1 / -1; }
		.orbit-scene { display: grid; height: auto; min-height: 0; gap: 1rem; perspective: none; }
		.orbit-grid, .orbit-ring, .rail-hint { display: none; }
		.orbit-card { position: relative; top: auto; left: auto; width: 100%; height: min(42vh, 320px); min-height: 220px; opacity: 1 !important; filter: none !important; transform: none !important; transition: none; }
	}
</style>
