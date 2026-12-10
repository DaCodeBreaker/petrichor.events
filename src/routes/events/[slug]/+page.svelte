<script lang="ts">
	import { onMount } from 'svelte';
	import { events_compiledmap } from '$lib/markdown';
	import { user } from '$lib/stores.js';
	import eventPillar from '$lib/assets/HomePage/event-pillar.png';

	type CategoryEvent = {
		id: string;
		name: string;
		image: string;
		tags?: string[];
		description?: string;
		[key: string]: unknown;
	};

	export let data;

	const categories = [
		{ key: 'T', slug: 'technical', label: 'TECHNICAL' },
		{ key: 'C', slug: 'cultural', label: 'CULTURAL' },
		{ key: 'I', slug: 'informals', label: 'INFORMAL' }
	];

	let events = (data.events ?? {}) as Record<string, CategoryEvent>;
	let eventList: CategoryEvent[] = Object.values(events);
	let activeIndex = Math.max(0, eventList.findIndex((event) => event.id === data.eventID));
	let carouselProgress = eventList.length ? activeIndex / eventList.length : 0;
	let targetProgress = carouselProgress;
	let currentEvent: CategoryEvent | null = eventList[activeIndex] ?? null;
	let currentRoute = data.categorySlug;
	let currentRouteEventID = data.eventID;
	let iframe: HTMLIFrameElement;
	let selectedMarkdown: string | undefined;
	let sliderValue = 0;
	let orbitStyles: string[] = [];
	let frontendUrl = '';
	let isRegistered = false;
	let isClosed = false;
	let registrationDisabled = false;
	let statusText = '';
	let dragStartX = 0;
	let lastDragX = 0;
	let dragStageWidth = 1;
	let dragPointerId: number | null = null;
	let suppressCardClickUntil = 0;
	let orbitFrame = 0;
	let previousOrbitFrame = 0;
	let orbitSnapTimer: ReturnType<typeof setTimeout>;

	$: events = (data.events ?? {}) as Record<string, CategoryEvent>;
	$: eventList = Object.values(events);
	$: activeIndex = eventList.length ? ((Math.round(carouselProgress * eventList.length) % eventList.length) + eventList.length) % eventList.length : 0;
	$: currentEvent = eventList[activeIndex] ?? null;
	$: orbitStyles = eventList.map((_, index) => cardStyle(index, carouselProgress));
	$: sliderValue = activeIndex;
	$: selectedMarkdown = currentEvent ? markdownFor(currentEvent) : undefined;
	$: isRegistered = Boolean(currentEvent && $user.user_events?.some((event) => event.id === currentEvent?.id));
	$: isClosed = Boolean(currentEvent && Array.isArray(currentEvent.tags) && currentEvent.tags.includes('closed'));
	$: registrationDisabled = data.categoryKey === 'I';
	$: statusText = (currentEvent as any)?.status ?? (isClosed ? 'Registration closed' : 'Registrations open');

	$: if (currentRoute !== data.categorySlug || currentRouteEventID !== data.eventID) {
		currentRoute = data.categorySlug;
		currentRouteEventID = data.eventID;
		if (typeof window !== 'undefined') window.scrollTo(0, 0);
		const routeIndex = Math.max(0, eventList.findIndex((event) => event.id === data.eventID));
		carouselProgress = targetProgress = eventList.length ? routeIndex / eventList.length : 0;
		if (eventList[routeIndex]) setTimeout(renderMarkdown, 100);
	}

	onMount(() => {
		// Category routes can inherit a stale scroll offset from the previous page.
		// Start at the top so the global navigation never covers this page heading.
		window.scrollTo(0, 0);
		frontendUrl = window.location.origin;
		window.addEventListener('message', onMarkdownHeight);
		if (currentEvent) setTimeout(renderMarkdown, 100);
		return () => {
			window.removeEventListener('message', onMarkdownHeight);
			cancelAnimationFrame(orbitFrame);
			clearTimeout(orbitSnapTimer);
		};
	});

	const markdownFrame = `
		<!doctype html>
		<html><head><meta name="viewport" content="width=device-width, initial-scale=1">
		<script type="module">
			let component;
			const target = document.getElementById('content_holder');
			const reportSize = () => parent.postMessage({ type: 'event-markdown-height', height: target.scrollHeight }, '*');
			const observer = new ResizeObserver(reportSize);
			observer.observe(target);
			window.addEventListener('message', async (event) => {
				const url = URL.createObjectURL(new Blob([event.data], { type: 'text/javascript' }));
				try {
					const { default: App, mount, unmount } = await import(url);
					if (component) unmount(component);
					target.innerHTML = '';
					component = mount(App, { target });
					requestAnimationFrame(reportSize);
				} catch (error) {
					target.textContent = 'Event details could not be displayed.';
					console.error('Unable to render event markdown:', error);
				} finally { URL.revokeObjectURL(url); }
			});
		<\/script>
		<style>
			* { box-sizing: border-box; }
			:root { --pfont: Arial, sans-serif; --wfont: Arial, sans-serif; --ofont: Arial, sans-serif; --sfont: Arial, sans-serif; }
			html, body { margin: 0; padding: 0; background: transparent; color: #c6d8e0; font: 13px/1.55 ui-monospace, SFMono-Regular, Menlo, monospace; overflow: hidden; }
			h1, h2, h3 { color: #f1fbff; font-family: Arial, sans-serif !important; }
			h1 { margin: 0 0 8px; font-size: 1.35rem; }
			h2 { margin: 14px 0 6px; font-size: 1rem; }
			p { margin: 0 0 8px; }
			ul, ol { padding-left: 1.2rem; }
			a { color: #75e8ff; }
			::-webkit-scrollbar { width: 4px; }
			::-webkit-scrollbar-thumb { background: rgba(98, 208, 235, .35); border-radius: 4px; }
		</style></head><body><div id="content_holder"></div></body></html>
	`;

	function renderMarkdown() {
		const compiled = currentEvent ? markdownFor(currentEvent) : undefined;
		if (!compiled || !iframe?.contentWindow) return;
		iframe.contentWindow.postMessage(compiled, '*');
	}

	function markdownFor(event: CategoryEvent) {
		const entry = (events_compiledmap as Record<string, { data: string; isError?: boolean }>)[event.id];
		return entry && !entry.isError ? entry.data : undefined;
	}

	function onMarkdownHeight(event: MessageEvent) {
		if (event.source !== iframe?.contentWindow || event.data?.type !== 'event-markdown-height') return;
		const height = Number(event.data.height);
		if (Number.isFinite(height) && height > 0) iframe.style.height = `${Math.min(height, 5000)}px`;
	}

	function chooseEvent(event: CategoryEvent) {
		if (Date.now() < suppressCardClickUntil) return;
		chooseIndex(eventList.findIndex((item) => item.id === event.id));
	}

	function chooseIndex(index: number) {
		if (!eventList.length) return;
		clearTimeout(orbitSnapTimer);
		const wrappedIndex = (index + eventList.length) % eventList.length;
		const currentPhase = targetProgress * eventList.length;
		const destinationPhase = wrappedIndex + Math.round((currentPhase - wrappedIndex) / eventList.length) * eventList.length;
		targetProgress = destinationPhase / eventList.length;
		requestOrbitAnimation();
	}

	function scheduleOrbitSnap() {
		clearTimeout(orbitSnapTimer);
		orbitSnapTimer = setTimeout(() => {
			if (!eventList.length) return;
			targetProgress = Math.round(targetProgress * eventList.length) / eventList.length;
			requestOrbitAnimation();
		}, 150);
	}

	function onSliderInput(event: Event) {
		chooseIndex(Number((event.currentTarget as HTMLInputElement).value));
	}

	function onStageWheel(event: WheelEvent) {
		if ((event.target as HTMLElement).closest('.event-content-scroll')) return;
		if (event.deltaX === 0 && event.deltaY === 0) return;
		event.preventDefault();
		const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
		targetProgress += delta / Math.max((event.currentTarget as HTMLElement).clientWidth, 1);
		requestOrbitAnimation();
		scheduleOrbitSnap();
	}

	function onStagePointerDown(event: PointerEvent) {
		if (event.button !== 0 || (event.target as HTMLElement).closest('.event-content-scroll, a, input, button')) return;
		clearTimeout(orbitSnapTimer);
		dragPointerId = event.pointerId;
		dragStartX = event.clientX;
		lastDragX = event.clientX;
		dragStageWidth = Math.max((event.currentTarget as HTMLElement).clientWidth, 1);
		(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
	}

	function onStagePointerMove(event: PointerEvent) {
		if (dragPointerId !== event.pointerId) return;
		targetProgress += (lastDragX - event.clientX) / dragStageWidth;
		lastDragX = event.clientX;
		if (Math.abs(event.clientX - dragStartX) > 8) suppressCardClickUntil = Date.now() + 400;
		requestOrbitAnimation();
	}

	function onStagePointerUp(event: PointerEvent) {
		if (dragPointerId !== event.pointerId) return;
		dragPointerId = null;
		scheduleOrbitSnap();
	}

	function onStagePointerCancel(event: PointerEvent) {
		if (dragPointerId === event.pointerId) dragPointerId = null;
	}

	function onStageKeydown(event: KeyboardEvent) {
		if (event.target !== event.currentTarget) return;
		if (event.key === 'ArrowLeft') {
			event.preventDefault();
			chooseIndex(activeIndex - 1);
		} else if (event.key === 'ArrowRight') {
			event.preventDefault();
			chooseIndex(activeIndex + 1);
		}
	}

	function requestOrbitAnimation() {
		if (!orbitFrame) orbitFrame = requestAnimationFrame(animateOrbit);
	}

	function animateOrbit(timestamp: number) {
		orbitFrame = 0;
		if (!previousOrbitFrame) previousOrbitFrame = timestamp;
		const elapsed = Math.min(timestamp - previousOrbitFrame, 80);
		previousOrbitFrame = timestamp;
		const difference = targetProgress - carouselProgress;
		carouselProgress += difference * (1 - Math.exp(-elapsed / 150));
		if (Math.abs(difference) < 0.0005) {
			carouselProgress = targetProgress;
			previousOrbitFrame = 0;
			return;
		}
		orbitFrame = requestAnimationFrame(animateOrbit);
	}

	function cardStyle(index: number, progress: number) {
		const phase = progress * eventList.length;
		const half = eventList.length / 2;
		const wrappedOffset = ((index - phase + half) % eventList.length + eventList.length) % eventList.length - half;
		const distance = Math.abs(wrappedOffset);
		const angle = wrappedOffset * ((Math.PI * 2) / eventList.length);
		const depth = (Math.cos(angle) + 1) / 2;
		const x = Math.sin(angle) * 28.5;
		const y = (1 - Math.cos(angle)) * 2.5;
		const scale = Math.max(0.6, 1 - distance * 0.12);
		const opacity = distance <= 1 ? 1 : Math.max(0, (1.5 - distance) / 0.5);
		const rotation = Math.sin(angle) * -18;
		const layer = 3 + Math.round((1.5 - distance) * 4);
		return `--orbit-x:${x}vw;--orbit-y:${y}vh;--orbit-scale:${scale};--orbit-opacity:${opacity};--orbit-visibility:${opacity > 0 ? 'visible' : 'hidden'};--orbit-turn:${rotation}deg;z-index:${layer}`;
	}

	function eventField(event: CategoryEvent, key: string, fallback: string) {
		return (event as any)[key] ?? fallback;
	}

	function eventCategory(event: CategoryEvent) {
		return event.tags?.filter((tag) => !['closed', 'online', 'offline'].includes(tag.toLowerCase())).slice(0, 2).join(' / ') || data.categoryName;
	}

	function canRegister(event: CategoryEvent) {
		return data.categoryKey !== 'I' && !isClosed && !isRegistered && !event.tags?.includes('closed');
	}
</script>

<svelte:head>
	<title>{data.categoryName} Events — Petrichor '26</title>
	<meta name="description" content={`Explore ${data.categoryName.toLowerCase()} events at Petrichor '26, IIT Palakkad.`} />
</svelte:head>

<main class="category-page">
	<div class="page-grid" aria-hidden="true"></div>
	<header class="category-heading">
		<div>
			<p class="eyebrow"><span></span> PETRICHOR '26 <b>//</b> EVENTS MATRIX</p>
			<h1>{data.categoryName} <span>Compendium</span></h1>
		</div>
		<p class="location-readout">SYS_STATUS: <strong>ACTIVE</strong><br /><span>// 10.824 N, 76.643 E</span></p>
	</header>

	<nav class="category-tabs" aria-label="Event categories">
		{#each categories as category, index}
			<a href={`/events/${category.slug}`} class:active={data.categoryKey === category.key} aria-current={data.categoryKey === category.key ? 'page' : undefined}>
				<span>[ 0{index + 1} //</span> {category.label} <span>]</span>
			</a>
		{/each}
	</nav>

	<p class="matrix-caption">02 // EVENTS MATRIX // {data.categoryName.toUpperCase()} COMPENDIUM <b>•</b> SELECT A CARD TO EXPLORE</p>

	<!-- svelte-ignore a11y-no-noninteractive-tabindex a11y-no-static-element-interactions a11y-no-noninteractive-element-interactions -->
	<div
		class="event-stage"
		role="region"
		aria-label={`${data.categoryName} event carousel`}
		aria-roledescription="carousel"
		tabindex="0"
		on:wheel|nonpassive={onStageWheel}
		on:pointerdown={onStagePointerDown}
		on:pointermove={onStagePointerMove}
		on:pointerup={onStagePointerUp}
		on:pointercancel={onStagePointerCancel}
		on:keydown={onStageKeydown}
	>
		<div class="stage-grid" aria-hidden="true"></div>
		<div class="stage-glow" aria-hidden="true"></div>
		<div class="pillar-halo" aria-hidden="true"></div>
		{#if eventList.length}
			<img class="event-pillar" src={eventPillar} alt="Overgrown luminous event archive pillar" />
			<div class="event-wheel">
				{#each eventList as event, index}
					<article class="event-card" class:selected={activeIndex === index} class:preview={activeIndex !== index} style={orbitStyles[index]} aria-current={activeIndex === index ? 'true' : undefined}>
						{#if activeIndex === index}
							<div class="event-content-scroll">
								<div class="event-art-wrap">
									<img class="event-art" src={event.image} alt={`${event.name} event artwork`} />
									<div class="art-shade"></div>
									<div class="event-index">0{index + 1} <span>// {data.categoryKey}</span></div>
								</div>
								<div class="event-details">
									<div class="event-name-row"><span class="signal-id">{event.id}</span><h2>{event.name}</h2></div>
									<div class="metadata-grid">
										<div><span>CATEGORY</span><strong>{eventCategory(event)}</strong></div>
										<div><span>PRIZE POOL</span><strong>{eventField(event, 'prizePool', 'To be announced')}</strong></div>
										<div><span>VENUE</span><strong>{eventField(event, 'venue', 'IIT Palakkad')}</strong></div>
										<div><span>TEAM SIZE</span><strong>{eventField(event, 'teamSize', 'Open entry')}</strong></div>
										<div><span>DATE</span><strong>{eventField(event, 'date', 'Festival schedule')}</strong></div>
										<div><span>STATUS</span><strong class:closed={isClosed}>{statusText}</strong></div>
									</div>
									<div class="brief" id="event-description">
										<div class="brief-label"><span>EVENT BRIEF</span><span>MARKDOWN // {event.id}</span></div>
										{#if eventField(event, 'description', '')}
											<p class="event-description">{eventField(event, 'description', '')}</p>
										{:else if selectedMarkdown}
											<iframe title={`${event.name} description`} class="markdown-frame" srcdoc={markdownFrame} bind:this={iframe} on:load={renderMarkdown}></iframe>
										{:else}
											<p class="event-description">Event details are being prepared. Check back for the full brief and rulebook.</p>
										{/if}
									</div>
								</div>
							</div>
							<div class="event-actions">
									{#if !registrationDisabled}
										<a class="register-action" class:disabled={!canRegister(event)} href={canRegister(event) ? `${frontendUrl || ''}/payment/register?id=${event.id}` : '#event-description'} aria-disabled={!canRegister(event)}>
											{isRegistered ? 'Registered' : isClosed ? 'Registration closed' : 'Register'} <span aria-hidden="true">→</span>
										</a>
									{/if}
								<a class="rulebook-action" href={eventField(event, 'rulebookUrl', '#event-description')} target={eventField(event, 'rulebookUrl', '') ? '_blank' : undefined} rel="noreferrer">Rulebook <span aria-hidden="true">↗</span></a>
							</div>
						{:else}
						<button class="preview-hit" type="button" aria-label={`Select ${event.name}`} on:click={() => chooseEvent(event)}>
							<img src={event.image} alt="" class="preview-art" />
							<span class="preview-shade"></span>
							<span class="preview-number">0{index + 1} // {data.categoryKey}</span>
							<span class="preview-title">{event.name}</span>
							<span class="preview-open" aria-hidden="true">↗</span>
						</button>
					{/if}
					</article>
				{/each}
			</div>
		{:else}
			<div class="empty-state"><span>NO SIGNAL // 0{data.categoryKey}</span><h2>{data.categoryName} events are not listed yet.</h2><p>Once this event list is published, its cards and event briefs will appear here.</p></div>
		{/if}

		<div class="pillar-mark" aria-hidden="true"><span>360°</span><i></i><span>EVENT MATRIX</span></div>
		<div class="axis-label axis-left" aria-hidden="true">250°</div>
		<div class="axis-label axis-right" aria-hidden="true">040°</div>
	</div>

	{#if eventList.length}
		<div class="carousel-controls">
			<button type="button" on:click={() => chooseIndex(activeIndex - 1)} aria-label="Previous event">[ ◀ PREVIOUS ]</button>
			<input type="range" min="0" max={Math.max(eventList.length - 1, 0)} step="1" value={sliderValue} aria-label="Choose event" on:input={onSliderInput} />
			<button type="button" on:click={() => chooseIndex(activeIndex + 1)} aria-label="Next event">[ NEXT ▶ ]</button>
		</div>
		<p class="carousel-readout">SCROLL / DRAG TO ROTATE PILLAR <b>//</b> {String(activeIndex + 1).padStart(2, '0')} OF {String(eventList.length).padStart(2, '0')} EVENTS <b>//</b> CURRENT: {currentEvent?.id ?? '—'}</p>
	{/if}

	<footer class="event-footer"><span></span> PETRICHOR '26 <b>//</b> IIT PALAKKAD <b>//</b> ANNUAL TECHNO-CULTURAL FESTIVAL <b>//</b> [ PILLAR_NAV_ACTIVE ]</footer>
</main>

<style>
	.category-page { --cyan: #59e1f6; position:relative; isolation:isolate; display:flex; width:100%; min-height:calc(100svh - var(--site-header-height, 7rem)); flex-direction:column; overflow:hidden; box-sizing:border-box; color:#e7f5f9; background:radial-gradient(ellipse at 50% 52%,rgba(0,94,130,.17),transparent 43%),linear-gradient(180deg,#03090f,#06121c 52%,#03090f); }
	.page-grid { position: absolute; z-index: -1; inset: 0; pointer-events: none; opacity: .6; background-image: linear-gradient(rgba(73, 162, 193, .11) 1px, transparent 1px), linear-gradient(90deg, rgba(73, 162, 193, .11) 1px, transparent 1px); background-size: 54px 54px; mask-image: linear-gradient(180deg, transparent, #000 10%, #000 95%, transparent); }
	.category-heading { display:flex; flex:0 0 auto; align-items:center; justify-content:space-between; width:min(1540px,calc(100% - 7vw)); margin:0 auto; padding:.55rem 0 .45rem; border-bottom:1px solid rgba(88,163,190,.28); }
	.eyebrow,.location-readout,.category-tabs,.matrix-caption,.event-index,.signal-id,.metadata-grid span,.brief-label,.carousel-controls,.carousel-readout,.event-footer,.empty-state>span { font-family:ui-monospace,SFMono-Regular,Menlo,monospace; letter-spacing:.1em; }
	.eyebrow { display:flex; align-items:center; gap:.6rem; margin:0 0 .4rem; color:#9ab8c4; font-size:.61rem; }
	.eyebrow>span,.event-footer>span { width:6px; height:6px; border-radius:50%; background:var(--cyan); box-shadow:0 0 11px var(--cyan); }
	.eyebrow b { color:#527486; font-weight:400; }
	h1 { margin:0; color:#f2fbff; font:700 clamp(1.55rem,2.2vw,2.2rem)/1.1 Arial,sans-serif; letter-spacing:-.04em; text-transform:uppercase; }
	h1 span { color:#7da9b8; font-size:.58em; font-weight:400; letter-spacing:.08em; }
	.location-readout { margin:0; color:#aac4ce; font-size:.62rem; line-height:1.7; text-align:right; }
	.location-readout strong { color:var(--cyan); font-weight:500; }
	.location-readout span { color:#829eaa; }
	.category-tabs { display:flex; flex:0 0 auto; width:max-content; max-width:calc(100% - 2rem); margin:.55rem auto .25rem; border:1px solid rgba(93,166,193,.54); border-radius:8px; background:rgba(10,27,38,.84); box-shadow:0 0 30px rgba(44,168,204,.08); }
	.category-tabs a { position:relative; display:flex; align-items:center; gap:.35rem; padding:.62rem 1rem; border-right:1px solid rgba(93,166,193,.18); color:#769eac; font-size:clamp(.64rem,1.05vw,.9rem); text-decoration:none; white-space:nowrap; transition:color .18s,background .18s; }
	.category-tabs a:first-child { border-radius:7px 0 0 7px; }.category-tabs a:last-child { border:0; border-radius:0 7px 7px 0; }
	.category-tabs a:hover,.category-tabs a.active { color:var(--cyan); background:linear-gradient(180deg,rgba(29,81,101,.55),rgba(13,43,58,.68)); }
	.category-tabs a.active::after { position:absolute; right:0; bottom:0; left:0; height:3px; background:var(--cyan); box-shadow:0 0 15px var(--cyan); content:''; }
	.category-tabs a span { color:inherit; }
	.matrix-caption { flex:0 0 auto; margin:.35rem auto 0; color:#91b3c0; font-size:clamp(.54rem,.77vw,.69rem); text-align:center; }
	.matrix-caption b { color:var(--cyan); font-weight:400; }
	.event-stage { position:relative; display:grid; flex:0 0 auto; width:100%; height:clamp(520px,72svh,820px); min-height:520px; place-items:center; overflow:hidden; perspective:1500px; touch-action:pan-y; cursor:grab; outline:none; }
	.event-stage:active { cursor:grabbing; }
	.event-stage:focus-visible { outline:1px solid rgba(89,225,246,.5); outline-offset:-6px; }
	.stage-grid { position:absolute; inset:0; opacity:.7; background-image:linear-gradient(rgba(68,157,189,.1) 1px,transparent 1px),linear-gradient(90deg,rgba(68,157,189,.1) 1px,transparent 1px); background-size:54px 54px; }
	.stage-glow { position:absolute; top:4%; left:50%; width:min(46vw,650px); height:92%; border-radius:50%; background:radial-gradient(ellipse,rgba(20,147,187,.22),rgba(12,72,101,.1) 42%,transparent 72%); transform:translateX(-50%); }
	.pillar-halo { position:absolute; top:50%; left:50%; width:clamp(300px,31vw,470px); height:92%; border:1px solid rgba(97,208,232,.22); border-radius:50%; background:repeating-radial-gradient(ellipse,transparent 0 38px,rgba(80,185,211,.1) 39px 40px); box-shadow:0 0 45px rgba(45,178,214,.12),inset 0 0 40px rgba(55,174,207,.1); transform:translate(-50%,-50%); }
	.event-pillar { position:absolute; top:50%; left:50%; z-index:0; width:auto; max-width:none; height:min(100%,800px); object-fit:contain; opacity:.96; pointer-events:none; filter:saturate(.9) brightness(.9) drop-shadow(0 0 38px rgba(47,190,233,.32)); transform:translate(-50%,-50%); }
	.event-wheel { position:absolute; inset:0; z-index:auto; pointer-events:none; }
	.event-card { pointer-events:auto; position:absolute; top:50%; left:50%; display:flex; width:clamp(300px,24vw,390px); height:min(84%,740px); min-height:0; flex-direction:column; padding:10px; overflow:hidden; border:1px solid rgba(103,205,232,.52); border-radius:10px; background:linear-gradient(145deg,rgba(8,29,43,.97),rgba(3,11,18,.98)); box-shadow:0 22px 75px rgba(0,0,0,.6),inset 0 0 35px rgba(25,117,153,.11); color:#edf8fb; text-align:left; transform:translate3d(calc(-50% + var(--orbit-x)),calc(-50% + var(--orbit-y)),0) rotateY(var(--orbit-turn)) scale(var(--orbit-scale)); transform-style:preserve-3d; opacity:var(--orbit-opacity); visibility:var(--orbit-visibility); will-change:transform,opacity; transition:border-color .25s,box-shadow .25s; }
	.event-card.selected { padding:11px; border-color:rgba(102,230,255,.9); box-shadow:0 0 0 1px rgba(63,188,222,.17),0 24px 84px rgba(0,91,151,.31),inset 0 0 45px rgba(29,144,185,.14); }
	.event-card.preview { cursor:grab; }
	.event-card.preview:hover { border-color:var(--cyan); }
	.preview-hit { position:absolute; inset:0; display:block; width:100%; height:100%; padding:0; overflow:hidden; border:0; border-radius:inherit; background:transparent; color:inherit; text-align:left; cursor:pointer; }
	.preview-hit:focus-visible { outline:2px solid var(--cyan); outline-offset:-4px; }
	.event-art-wrap { position:relative; flex:0 0 145px; overflow:hidden; border:1px solid rgba(105,190,215,.25); border-radius:6px; background:#06131e; }
	.event-art,.preview-art { display:block; width:100%; height:100%; object-fit:cover; filter:saturate(.82) contrast(1.06); }
	.event-art { opacity:.88; }
	.art-shade,.preview-shade { position:absolute; inset:0; background:linear-gradient(180deg,rgba(1,9,15,.03),rgba(1,8,14,.58)); pointer-events:none; }
	.event-index { position:absolute; top:11px; left:13px; color:var(--cyan); font-size:.6rem; text-shadow:0 1px 5px #000; }
	.event-index span { color:#c1d8e0; }
	.event-content-scroll { display:flex; min-height:0; flex:1; flex-direction:column; overflow-y:auto; overscroll-behavior:contain; scrollbar-color:rgba(98,208,235,.4) transparent; scrollbar-width:thin; }
	.event-details { display:flex; min-height:0; flex:0 0 auto; flex-direction:column; padding:11px 7px 3px; overflow:visible; }
	.event-name-row { display:flex; align-items:baseline; gap:.55rem; margin:0 0 .65rem; }
	.signal-id { flex:0 0 auto; color:var(--cyan); font-size:.54rem; }
	.event-name-row h2 { margin:0; color:#f4fbfe; font:700 clamp(1rem,1.3vw,1.35rem)/1.1 Arial,sans-serif; letter-spacing:-.02em; text-transform:uppercase; }
	.metadata-grid { display:grid; grid-template-columns:1fr 1fr; gap:.48rem .7rem; padding:.62rem 0; border-top:1px solid rgba(103,177,199,.25); border-bottom:1px solid rgba(103,177,199,.25); }
	.metadata-grid>div { display:flex; min-width:0; flex-direction:column; gap:.22rem; }
	.metadata-grid span { color:#78aebe; font-size:.49rem; }
	.metadata-grid strong { overflow:hidden; color:#e4f1f5; font:500 .67rem/1.25 ui-monospace,SFMono-Regular,Menlo,monospace; text-overflow:ellipsis; white-space:nowrap; }
	.metadata-grid strong.closed { color:#ffab9d; }
	.brief { display:flex; min-height:0; flex:0 0 auto; flex-direction:column; padding:.62rem 0 .3rem; }
	.brief-label { display:flex; justify-content:space-between; gap:.4rem; margin-bottom:.38rem; color:#79b5c5; font-size:.48rem; }
	.brief-label span:last-child { color:#577c8b; }
	.markdown-frame { display:block; width:100%; height:120px; min-height:0; flex:0 0 auto; border:0; background:transparent; }
	.event-description { margin:0; color:#bfd0d8; font: .68rem/1.5 Arial,sans-serif; }
	.event-actions { display:flex; flex:0 0 auto; align-items:center; gap:.6rem; padding:.5rem 0 .15rem; background:linear-gradient(180deg,rgba(5,18,27,.85),rgba(5,18,27,.98) 30%); }
	.register-action,.rulebook-action { display:flex; min-height:38px; align-items:center; justify-content:center; gap:.55rem; padding:.55rem .8rem; border:1px solid rgba(109,208,234,.72); border-radius:4px; color:#06131d; background:linear-gradient(130deg,#72eaff,#45c8e7); font:600 .7rem/1 ui-monospace,SFMono-Regular,Menlo,monospace; text-decoration:none; transition:filter .18s,background .18s; }
	.register-action { flex:1; }
	.rulebook-action { color:#bed5dd; background:rgba(9,25,36,.8); }
	.register-action:hover,.rulebook-action:hover { filter:brightness(1.12); }
	.register-action.disabled { color:#a6bbc3; background:rgba(39,59,68,.62); border-color:rgba(113,151,165,.4); pointer-events:none; }
	.preview-art { position:absolute; inset:0; display:block; width:100%; height:100%; object-fit:cover; opacity:1; filter:saturate(.55) brightness(.7); }
	.preview-shade { background:linear-gradient(180deg,rgba(2,12,20,.3) 8%,rgba(2,12,20,.84) 100%); }
	.preview-number,.preview-title,.preview-open { position:absolute; z-index:1; }
	.preview-number { top:18px; left:17px; color:var(--cyan); font: .57rem ui-monospace,SFMono-Regular,Menlo,monospace; letter-spacing:.1em; }
	.preview-title { right:18px; bottom:20px; left:18px; color:#f1faff; font:700 clamp(1rem,1.45vw,1.4rem)/1.08 Arial,sans-serif; text-transform:uppercase; text-shadow:0 2px 16px #000; }
	.preview-open { top:12px; right:13px; display:grid; width:27px; height:27px; place-items:center; border:1px solid rgba(166,227,242,.45); border-radius:50%; color:var(--cyan); }
	.pillar-mark { position:absolute; top:50%; left:50%; z-index:0; display:flex; align-items:center; gap:.45rem; color:#d3f6ff; font: .46rem ui-monospace,SFMono-Regular,Menlo,monospace; letter-spacing:.12em; text-shadow:0 0 10px #19b9e0; pointer-events:none; transform:translate(-50%,-50%) rotate(-90deg); }
	.pillar-mark i { width:5px; height:5px; border-radius:50%; background:var(--cyan); box-shadow:0 0 10px var(--cyan); }
	.axis-label { position:absolute; top:23%; z-index:0; color:#70a5b5; font: .55rem ui-monospace,SFMono-Regular,Menlo,monospace; }
	.axis-left { left:calc(50% - clamp(155px,17vw,250px)); }.axis-right { right:calc(50% - clamp(155px,17vw,250px)); }
	.empty-state { position:relative; z-index:12; width:min(440px,calc(100% - 2rem)); padding:2rem; border:1px solid rgba(102,200,226,.55); border-radius:8px; background:rgba(5,18,28,.9); text-align:center; box-shadow:0 0 45px rgba(37,156,193,.13); }
	.empty-state>span { color:var(--cyan); font-size:.62rem; }
	.empty-state h2 { margin:.75rem 0; font:700 1.35rem/1.2 Arial,sans-serif; text-transform:uppercase; }
	.empty-state p { margin:0; color:#a9c0ca; font: .86rem/1.55 Arial,sans-serif; }
	.carousel-controls { display:flex; flex:0 0 auto; width:min(680px,calc(100% - 2rem)); align-items:center; justify-content:center; gap:1rem; margin:.2rem auto .1rem; color:var(--cyan); }
	.carousel-controls button { flex:0 0 auto; padding:.35rem; border:0; color:#72dff4; background:transparent; font: .58rem ui-monospace,SFMono-Regular,Menlo,monospace; cursor:pointer; }
	.carousel-controls button:hover { color:#f1fcff; }
	.carousel-controls input { width:min(340px,42vw); height:4px; accent-color:#56dcf6; cursor:pointer; }
	.carousel-readout { flex:0 0 auto; margin:.15rem 1rem .45rem; color:#8baab5; font-size:.55rem; text-align:center; }
	.carousel-readout b { color:var(--cyan); font-weight:400; }
	.event-footer { position:relative; display:flex; flex:0 0 auto; min-height:2.1rem; align-items:center; justify-content:center; gap:.65rem; padding:.3rem 1rem; border-top:1px solid rgba(87,159,185,.32); background:rgba(4,13,20,.82); color:#90b3bf; font-size:.55rem; text-align:center; }
	.event-footer b { color:var(--cyan); font-weight:400; }
	@media (max-width:1000px) {
		.category-heading { width:calc(100% - 3rem); }
		.event-card { width:clamp(280px,33vw,360px); }
		.event-pillar { width:auto; height:min(100%,650px); opacity:.82; }
		.event-art-wrap { flex-basis:125px; }
	}
	@media (max-width:680px) {
		.category-heading { width:calc(100% - 1.5rem); padding:.4rem 0 .3rem; }
		.eyebrow { font-size:.5rem; }
		h1 { font-size:1.35rem; }
		.location-readout { font-size:.5rem; }
		.category-tabs { width:calc(100% - 1rem); max-width:none; margin:.35rem auto .2rem; }
		.category-tabs a { flex:1; justify-content:center; padding:.52rem .35rem; font-size:.58rem; }
		.category-tabs a span:first-child { display:none; }
		.matrix-caption { padding:0 .8rem; margin:.2rem auto 0; line-height:1.35; }
		.event-stage { display:grid; min-height:0; padding:.25rem .35rem; overflow:hidden; perspective:none; }
		.stage-grid { inset:0; }
		.event-pillar { position:absolute; top:50%; left:25%; width:auto; height:min(100%,520px); opacity:.65; transform:translate(-50%,-50%); }
		.pillar-halo { top:50%; left:25%; width:70vw; height:90%; transform:translate(-50%,-50%); }
		.event-wheel { position:absolute; inset:0; display:block; }
		.event-card,.event-card.selected,.event-card.preview { position:absolute; top:50%; left:63%; display:flex; width:min(74%,360px); height:calc(100% - 1rem); min-height:0; margin:0; transform:translate(-50%,-50%); opacity:1; }
		.event-card.preview { display:none; }
		.event-art-wrap { flex-basis:155px; }
		.metadata-grid { gap:.55rem; }
		.metadata-grid strong { font-size:.65rem; }
		.axis-label,.pillar-mark { display:none; }
		.carousel-controls { gap:.3rem; }
		.carousel-controls button { font-size:.49rem; }
		.carousel-controls input { width:40vw; }
		.carousel-readout { font-size:.47rem; line-height:1.6; }
		.event-footer { flex-wrap:wrap; gap:.35rem; min-height:1.8rem; padding:.25rem .5rem; font-size:.44rem; }
	}
	@media (max-height:760px) {
		.category-heading { padding:.32rem 0 .25rem; }
		.category-tabs { margin:.35rem auto .18rem; }
		.category-tabs a { padding:.5rem .85rem; }
		.matrix-caption { margin-top:.2rem; }
		.event-art-wrap { flex-basis:clamp(90px,18svh,135px); }
		.carousel-readout { margin-bottom:.28rem; }
	}
	@media (prefers-reduced-motion:reduce) { .event-card { transition:none; } }
</style>
