<script lang="ts">
	import { afterUpdate, onMount } from 'svelte';
	import { schedule } from '$lib/data/schedule';

	type ScheduleItem = {
		event_name: string;
		timing: string;
		venue: string;
		event_type: string;
		category: 'tech' | 'cultural' | 'pronites' | 'other';
	};

	const days = Object.keys(schedule);
	const filters = [
		{ id: 'all', label: 'all/' },
		{ id: 'tech', label: 'tech/' },
		{ id: 'cultural', label: 'cultural/' },
		{ id: 'pronites', label: 'pronites/' }
	];

	let selectedDay = days[0] ?? '';
	let selectedFilter = 'all';
	let timelineTrack: HTMLDivElement;
	let timelinePath = '';
	let timelineViewBox = '0 0 1 1';
	let drawFrame = 0;

	function categoryFor(type: string): ScheduleItem['category'] {
		const normalized = type.toLowerCase();
		if (normalized.includes('technical') || normalized.includes('tech')) return 'tech';
		if (normalized.includes('cultural') || normalized.includes('cult')) return 'cultural';
		if (normalized.includes('proshow') || normalized.includes('pronite')) return 'pronites';
		return 'other';
	}

	function startTimeInMinutes(value: string) {
		const match = value.match(/(\d{1,2})(?::(\d{2}))?\s*(AM|PM)/i);
		if (!match) return Number.MAX_SAFE_INTEGER;
		let hours = Number(match[1]) % 12;
		if (match[3].toUpperCase() === 'PM') hours += 12;
		return hours * 60 + Number(match[2] ?? 0);
	}

	function compactDay(value: string) {
		const match = value.match(/(\d{1,2})(?:st|nd|rd|th)?\s+([a-z]+)/i);
		return match ? `${match[1]} ${match[2].slice(0, 3).toUpperCase()}` : value.toUpperCase();
	}

	function drawTimeline() {
		if (!timelineTrack) return;

		const trackRect = timelineTrack.getBoundingClientRect();
		const width = Math.max(timelineTrack.scrollWidth, trackRect.width);
		const height = trackRect.height;
		const nodes = Array.from(timelineTrack.querySelectorAll<HTMLElement>('.event-node'));
		const points = nodes.map((node) => {
			const rect = node.getBoundingClientRect();
			return {
				x: rect.left + rect.width / 2 - trackRect.left,
				y: rect.top + rect.height / 2 - trackRect.top
			};
		});

		let path = '';
		if (points.length > 0) {
			path = `M ${points[0].x} ${points[0].y}`;
			for (let index = 1; index < points.length; index += 1) {
				const previous = points[index - 1];
				const current = points[index];
				const handle = (current.x - previous.x) * 0.42;
				path += ` C ${previous.x + handle} ${previous.y}, ${current.x - handle} ${current.y}, ${current.x} ${current.y}`;
			}
		}

		const viewBox = `0 0 ${width} ${height}`;
		if (viewBox !== timelineViewBox) timelineViewBox = viewBox;
		if (path !== timelinePath) timelinePath = path;
	}

	function scheduleTimelineDraw() {
		cancelAnimationFrame(drawFrame);
		drawFrame = requestAnimationFrame(drawTimeline);
	}

	afterUpdate(scheduleTimelineDraw);
	onMount(() => {
		window.addEventListener('resize', scheduleTimelineDraw);
		scheduleTimelineDraw();
		return () => {
			window.removeEventListener('resize', scheduleTimelineDraw);
			cancelAnimationFrame(drawFrame);
		};
	});

	$: daySchedule = schedule[selectedDay] ?? {};
	$: allEvents = Object.entries(daySchedule)
		.flatMap(([type, entries]) => entries.map((entry) => ({
			...entry,
			event_type: type,
			category: categoryFor(type)
		})))
		.sort((a, b) => startTimeInMinutes(a.timing) - startTimeInMinutes(b.timing));
	$: visibleEvents = allEvents.filter((event) => selectedFilter === 'all' || event.category === selectedFilter);
	$: dayIndex = Math.max(0, days.indexOf(selectedDay));

</script>

<main class="schedule-page">
	<div class="page-frame">
		<div class="status-line"><span class="status-dot"></span> SYS // <strong>ACTIVE</strong><span class="coordinates">10.824 N, 76.643 E</span></div>

		<section class="schedule-heading" aria-label="Schedule controls">
			<div class="heading-copy">
				<div class="eyebrow">02 // THE CHRONICLES</div>
				<h1>FESTIVAL SCHEDULE</h1>
				<p class="festival-name">PETRICHOR ’26 <span>•</span> IIT PALAKKAD</p>
				<p class="sync">[ SIGNAL_SYNC: {selectedDay.toUpperCase()} ]</p>
			</div>

			<div class="controls">
				<div class="day-tabs" role="tablist" aria-label="Festival day">
					{#each days as day, index}
						<button
							class:active={selectedDay === day}
							role="tab"
							aria-selected={selectedDay === day}
							on:click={() => (selectedDay = day)}
						>
							<span class="tab-day">DAY {String(index + 1).padStart(2, '0')}</span>
							<span class="tab-date">// {compactDay(day)}</span>
						</button>
					{/each}
				</div>
				<div class="category-filters" aria-label="Filter events by category">
					{#each filters as filter}
						<button class:active={selectedFilter === filter.id} on:click={() => (selectedFilter = filter.id)}>
							&gt; {filter.label}
						</button>
					{/each}
				</div>
			</div>
		</section>

		<section class="timeline-section" aria-label="Events for {selectedDay}">
			<div class="timeline-meta"><span>EVENT SEQUENCE // {String(dayIndex + 1).padStart(2, '0')}</span><span>{visibleEvents.length} SIGNALS FOUND</span></div>
			{#if visibleEvents.length}
				<div class="timeline-viewport" tabindex="0" aria-label="Scrollable event timeline">
					<div class="timeline-track" bind:this={timelineTrack}>
						<div class="timeline-rail" aria-hidden="true">
							<svg viewBox={timelineViewBox} preserveAspectRatio="none">
								<path d={timelinePath} />
							</svg>
						</div>
						{#each visibleEvents as event, index}
							<article class="event-card" class:above={index % 2 === 0} class:below={index % 2 !== 0}>
								<span class="event-node" aria-hidden="true"></span>
								<div class="card-topline">
									<span class="time-pill">{event.timing}</span>
									<span class="event-index">{String(index + 1).padStart(2, '0')} // {event.category.toUpperCase()}</span>
								</div>
								<h2>{event.event_name}</h2>
								<p class="venue">{event.venue}</p>
								<div class="card-footer"><span>[ {event.event_type.toUpperCase()} ]</span><span class="card-arrow">↗</span></div>
							</article>
						{/each}
					</div>
				</div>
			{:else}
				<div class="empty-state"><span>NO SIGNALS IN THIS BAND</span><p>Choose another category to view scheduled events.</p></div>
			{/if}
			<div class="scroll-prompt"><span class="scroll-mark">→</span> SCROLL HORIZONTALLY TO EXPLORE THE DAY</div>
		</section>
	</div>
	<div class="bottom-line">PETRICHOR ’26 // IIT PALAKKAD // INTERACTIVE SCHEDULE MATRIX // SCROLL TO EXPLORE</div>
</main>

<style>
	:global(body) { background: #050d12; }
	.schedule-page {
		--cyan: #63dff3;
		--muted: #8eabb6;
		position: relative;
		isolation: isolate;
		min-height: calc(100vh - 88px);
		overflow: hidden;
		color: #e8f6fa;
		background:
			radial-gradient(ellipse at 78% 12%, rgba(15, 103, 125, .18), transparent 34%),
			linear-gradient(rgba(52, 115, 137, .13) 1px, transparent 1px),
			linear-gradient(90deg, rgba(52, 115, 137, .13) 1px, transparent 1px),
			#061016;
		background-size: auto, 56px 56px, 56px 56px, auto;
		font-family: var(--pfont, 'Rajdhani', sans-serif);
	}
	.schedule-page::before, .schedule-page::after { content: '+'; position: absolute; color: var(--cyan); opacity: .75; font: 30px monospace; z-index: -1; }
	.schedule-page::before { top: 30px; left: 4%; }
	.schedule-page::after { top: 30px; right: 4%; }
	.page-frame { width: min(1440px, 100%); margin: 0 auto; padding: 34px clamp(22px, 5.5vw, 88px) 70px; }
	.status-line { display: flex; align-items: center; justify-content: flex-end; gap: 9px; color: var(--muted); font: 12px/1.3 var(--mfont, monospace); letter-spacing: .09em; text-transform: uppercase; }
	.status-line strong { color: var(--cyan); font-weight: 500; }
	.status-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--cyan); box-shadow: 0 0 12px var(--cyan); }
	.coordinates { margin-left: 15px; opacity: .72; }
	.schedule-heading { display: grid; grid-template-columns: minmax(280px, .9fr) minmax(480px, 1.45fr); gap: clamp(28px, 5vw, 80px); align-items: end; padding: clamp(48px, 7vh, 90px) 0 32px; }
	.eyebrow { margin-bottom: 13px; color: #64d9ed; font: 500 15px/1.2 var(--mfont, monospace); letter-spacing: .12em; }
	h1 { margin: 0; font: 700 clamp(35px, 4vw, 56px)/.98 var(--hfont, 'Arial Narrow', sans-serif); letter-spacing: -.035em; }
	.festival-name { margin: 15px 0 0; color: #a7c1ca; font: 500 18px/1.2 var(--mfont, monospace); letter-spacing: .04em; }
	.festival-name span { color: var(--cyan); padding: 0 5px; }
	.sync { margin: 13px 0 0; color: #829ca7; font: 12px/1.3 var(--mfont, monospace); letter-spacing: .06em; }
	.controls { display: flex; flex-direction: column; align-items: flex-end; gap: 17px; }
	.day-tabs { width: 100%; display: flex; padding: 3px; border: 1px solid rgba(96, 213, 239, .28); border-radius: 999px; background: rgba(12, 28, 36, .82); box-shadow: inset 0 0 24px rgba(68, 189, 218, .07); }
	.day-tabs button { flex: 1; min-height: 52px; padding: 8px 16px; display: flex; align-items: center; justify-content: center; gap: 8px; border: 1px solid transparent; border-radius: 999px; background: transparent; color: #9bb4be; cursor: pointer; font: 500 14px/1.15 var(--mfont, monospace); white-space: nowrap; transition: color .2s, border-color .2s, background .2s, box-shadow .2s; }
	.day-tabs button.active { color: var(--cyan); border-color: var(--cyan); background: rgba(50, 181, 210, .17); box-shadow: 0 0 16px rgba(84, 217, 241, .28), inset 0 0 15px rgba(84, 217, 241, .1); }
	.tab-day { font-weight: 700; }
	.tab-date { opacity: .8; }
	.category-filters { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; }
	.category-filters button { padding: 8px 13px; border: 1px solid rgba(102, 193, 215, .25); border-radius: 7px; color: #9db6c0; background: rgba(14, 30, 38, .8); font: 13px/1 var(--mfont, monospace); cursor: pointer; transition: .2s ease; }
	.category-filters button:hover, .category-filters button.active { color: var(--cyan); border-color: var(--cyan); background: rgba(51, 168, 193, .14); box-shadow: 0 0 14px rgba(69, 207, 232, .12); }
	.timeline-section { position: relative; border-top: 1px solid rgba(90, 159, 180, .23); padding-top: 17px; }
	.timeline-meta { display: flex; justify-content: space-between; gap: 12px; color: #77939e; font: 11px/1.3 var(--mfont, monospace); letter-spacing: .08em; }
	.timeline-viewport { width: 100%; overflow-x: auto; overflow-y: hidden; overscroll-behavior-x: contain; scroll-snap-type: x proximity; scrollbar-color: rgba(91, 211, 234, .55) rgba(15, 34, 42, .75); scrollbar-width: thin; touch-action: pan-x pan-y; }
	.timeline-viewport:focus-visible { outline: 1px solid rgba(99, 223, 243, .7); outline-offset: 4px; }
	.timeline-track { position: relative; display: flex; align-items: center; gap: clamp(24px, 3vw, 44px); width: max-content; min-width: 100%; height: 386px; padding: 55px clamp(18px, 3vw, 42px); }
	.timeline-rail { position: absolute; z-index: 0; inset: 0 2%; opacity: .56; pointer-events: none; }
	.timeline-rail svg { width: 100%; height: 100%; overflow: visible; }
	.timeline-rail path { fill: none; stroke: #39c5e1; stroke-width: .28; vector-effect: non-scaling-stroke; filter: drop-shadow(0 0 3px rgba(72, 220, 244, .5)); }
	.event-card { position: relative; z-index: 1; flex: 0 0 clamp(250px, 24vw, 310px); min-height: 158px; padding: 15px 17px 12px; border: 1px solid rgba(88, 179, 205, .4); border-radius: 10px; background: linear-gradient(135deg, rgba(17, 41, 52, .94), rgba(8, 22, 29, .91)); box-shadow: 0 8px 22px rgba(0, 0, 0, .2), inset 0 0 18px rgba(57, 168, 192, .05); backdrop-filter: blur(8px); scroll-snap-align: center; }
	.event-card::before { content: ''; position: absolute; top: -1px; left: 15px; width: 38px; height: 2px; background: var(--cyan); box-shadow: 0 0 8px rgba(91, 218, 239, .65); }
	.event-card.above { transform: translateY(-72px); }
	.event-card.below { transform: translateY(72px); }
	.event-node { position: absolute; left: 50%; width: 10px; height: 10px; border: 2px solid var(--cyan); border-radius: 50%; background: #09202a; box-shadow: 0 0 0 4px rgba(71, 205, 231, .12), 0 0 12px rgba(99, 223, 243, .75); transform: translateX(-50%); }
	.event-card.above .event-node { bottom: -5px; }
	.event-card.below .event-node { top: -5px; }
	.card-topline { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
	.time-pill { display: inline-flex; padding: 7px 9px; border-radius: 6px; color: #04202a; background: linear-gradient(110deg, #7cecff, #42cde9); box-shadow: 0 0 10px rgba(76, 212, 239, .18); font: 700 12px/1 var(--mfont, monospace); white-space: nowrap; }
	.event-index { color: #7294a0; font: 9px/1.2 var(--mfont, monospace); letter-spacing: .06em; text-align: right; }
	.event-card h2 { margin: 14px 0 5px; color: #eff9fc; font: 700 18px/1.12 var(--hfont, 'Arial Narrow', sans-serif); text-transform: uppercase; }
	.venue { margin: 0; color: #a2bbc4; font-size: 13px; }
	.card-footer { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 12px; color: #6fdaf0; font: 10px/1.2 var(--mfont, monospace); letter-spacing: .04em; }
	.card-arrow { font-size: 17px; }
	.scroll-prompt { display: flex; align-items: center; justify-content: center; gap: 10px; color: #7796a1; font: 10px/1.2 var(--mfont, monospace); letter-spacing: .08em; }
	.scroll-mark { display: inline-grid; place-items: center; width: 23px; height: 23px; border: 1px solid rgba(87, 208, 231, .5); border-radius: 50%; color: var(--cyan); }
	.empty-state { min-height: 270px; display: grid; align-content: center; justify-items: center; color: var(--cyan); font: 14px var(--mfont, monospace); letter-spacing: .1em; }
	.empty-state p { color: #8ca6b0; font: 14px var(--mfont, monospace); letter-spacing: 0; }
	.bottom-line { min-height: 42px; display: grid; place-items: center; border-top: 1px solid rgba(91, 173, 197, .28); color: #92aeb8; background: rgba(10, 24, 31, .9); font: 11px/1.4 var(--mfont, monospace); letter-spacing: .09em; text-align: center; padding: 8px 16px; }
	@media (max-width: 900px) {
		.schedule-heading { grid-template-columns: 1fr; align-items: start; padding-top: 48px; gap: 26px; }
		.controls { align-items: stretch; }
		.category-filters { justify-content: flex-start; }
		.timeline-track { gap: 24px; }
	}
	@media (max-width: 620px) {
		.page-frame { padding: 23px 18px 45px; }
		.status-line { font-size: 10px; }
		.coordinates { display: none; }
		.schedule-heading { padding: 47px 0 24px; }
		h1 { font-size: clamp(34px, 10vw, 48px); }
		.festival-name { font-size: 14px; }
		.sync { font-size: 10px; overflow-wrap: anywhere; }
		.day-tabs { border-radius: 13px; }
		.day-tabs button { min-height: 53px; padding: 7px 3px; flex-direction: column; gap: 4px; font-size: 10px; }
		.tab-date { font-size: 9px; }
		.category-filters { gap: 6px; }
		.category-filters button { padding: 8px 10px; font-size: 11px; }
		.timeline-meta { font-size: 9px; }
		.timeline-track { height: 348px; gap: 16px; padding: 42px 14px; }
		.event-card { flex-basis: min(78vw, 286px); min-height: 148px; padding: 14px 15px 11px; }
		.event-card.above { transform: translateY(-62px); }
		.event-card.below { transform: translateY(62px); }
		.event-card.above .event-node { bottom: -5px; }
		.event-card.below .event-node { top: -5px; }
		.event-card h2 { margin-top: 12px; font-size: 17px; }
		.venue { font-size: 12px; }
		.card-footer { margin-top: 10px; }
		.bottom-line { font-size: 9px; letter-spacing: .03em; }
	}
</style>
