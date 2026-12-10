<script lang="ts">
	import aboutSignal from '$lib/assets/HomePage/about-signal.jpg';

	// Replace these values when the next edition's copy, artwork, or verified figures are ready.
	const aboutContent = {
		title: "ABOUT PETRICHOR",
		edition: "'26",
		subtitle: 'NATURE RECLAIMS TECHNOLOGY  •  IIT PALAKKAD',
		origin:
			'Petrichor returns to IIT Palakkad as a meeting point for human innovation, biological rewilding, and cultural expression. Named for the earthy fragrance after rain, the festival brings together people who build, perform, make, and imagine.',
		visual: aboutSignal,
		visualAlt: 'Cyan ASCII map signal artwork for Petrichor at IIT Palakkad',
		facts: [
			{ value: 'IIT PALAKKAD', label: 'ORIGIN POINT' },
			{ value: 'ANNUAL', label: 'GROWING CYCLE' },
			{ value: 'TECH + NATURE', label: 'SIGNAL MIX' },
			{ value: 'STUDENT-LED', label: 'CULTIVATED BY' }
		]
	};

	type AboutFile = 'manifesto' | 'legacy' | 'signal';
	let activeFile: AboutFile = 'manifesto';

	const files: { id: AboutFile; label: string }[] = [
		{ id: 'manifesto', label: 'manifesto/' },
		{ id: 'legacy', label: 'legacy/' },
		{ id: 'signal', label: 'statistics/' }
	];

	$: activeCopy = activeFile === 'manifesto'
		? aboutContent.origin
		: activeFile === 'legacy'
			? 'The name Petrichor describes the scent released by dry earth when rain arrives. It is a fitting idea for a festival built around new work, shared curiosity, and the energy of a fresh beginning.'
			: 'One festival brings technical disciplines, cultural expression, and the IIT Palakkad community into the same space.';
</script>

<main class="about-shell" aria-labelledby="about-title">
	<div class="matrix-grid" aria-hidden="true"></div>
	<div class="frame-corner corner-tl" aria-hidden="true"></div>
	<div class="frame-corner corner-tr" aria-hidden="true"></div>
	<div class="frame-corner corner-bl" aria-hidden="true"></div>
	<div class="frame-corner corner-br" aria-hidden="true"></div>

	<div class="system-strip" aria-label="Festival system status">
		<span>PETRICHOR '26</span><b>//</b><span>SIGNAL ACQUIRED</span><b>//</b><span>IIT PALAKKAD</span>
	</div>

	<div class="about-layout">
		<section class="signal-panel" aria-label="Petrichor signal artwork">
			<div class="panel-top"><span>01 // THE SIGNAL</span><span>VISUAL_FEED: READY</span></div>
			<div class="signal-art">
				<img class="festival-image" src={aboutContent.visual} alt={aboutContent.visualAlt} loading="lazy" decoding="async" />
				<div class="scanlines" aria-hidden="true"></div>
				<div class="scan-cross cross-one" aria-hidden="true"></div>
				<div class="scan-cross cross-two" aria-hidden="true"></div>
				<div class="scan-orbit orbit-one" aria-hidden="true"></div>
				<div class="scan-orbit orbit-two" aria-hidden="true"></div>
				<div class="signal-caption"><span>ASCII_RENDER //</span><br />PETRICHOR_SIGNAL.DAT</div>
				<div class="signal-cursor" aria-hidden="true">&gt;<i></i></div>
			</div>
			<div class="panel-bottom"><span>TECHNOLOGY</span><i>·</i><span>CULTURE</span><i>·</i><span>COMMUNITY</span></div>
		</section>

		<section class="terminal-panel" aria-label="About Petrichor">
			<div class="terminal-path"><span class="prompt-mark">&gt;</span> root / about/</div>
			<nav class="file-nav" aria-label="About files">
				{#each files as file}
					<button type="button" class:active={activeFile === file.id} aria-pressed={activeFile === file.id} on:click={() => (activeFile = file.id)}>
						<span aria-hidden="true">&gt;</span> {file.label}
					</button>
				{/each}
			</nav>

			<div class="copy-block" aria-live="polite">
				<h1 id="about-title">{aboutContent.title} <span>{aboutContent.edition}</span></h1>
				<p class="about-subtitle">{aboutContent.subtitle}</p>
				<div class="rule"></div>
				<p class="origin-tag">[SIGNAL_ORIGIN: PALAKKAD]</p>
				<p class="about-copy">{activeCopy}</p>
			</div>

			<div class="fact-grid" aria-label="Festival details">
				{#each aboutContent.facts as fact}
					<div class="fact-cell">
						<strong>{fact.value}</strong>
						<span>// {fact.label}</span>
					</div>
				{/each}
			</div>

			<div class="terminal-footer">
				<p><span>root@petrichor:~#</span> initialize_signal --mode=explore</p>
				<a href="/home#events-and-footer">Explore the festival <span aria-hidden="true">↗</span></a>
			</div>
		</section>
	</div>

	<div class="vertical-id" aria-hidden="true">PETRICHOR '26 // IIT PALAKKAD</div>
</main>

<style>
	.about-shell {
		--cyan: #61def3;
		--cyan-dim: #4b9aad;
		--ink: #071016;
		position: relative;
		isolation: isolate;
		display: flex;
		align-self: stretch;
		flex-direction: column;
		width: 100%;
		min-height: 100%;
		overflow: hidden;
		color: #d6e1e7;
		background: #060d12;
		font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace;
	}
	.matrix-grid {
		position: absolute;
		z-index: -1;
		inset: 0;
		pointer-events: none;
		background-image: linear-gradient(rgba(82, 145, 166, 0.13) 1px, transparent 1px), linear-gradient(90deg, rgba(82, 145, 166, 0.13) 1px, transparent 1px);
		background-size: 56px 56px;
		mask-image: linear-gradient(180deg, #000 0%, #000 88%, transparent 100%);
	}
	.system-strip {
		display: flex;
		justify-content: flex-end;
		align-items: center;
		gap: 0.7rem;
		min-height: 2.2rem;
		padding: 0 2.2rem;
		border-bottom: 1px solid rgba(102, 167, 186, 0.22);
		color: #7f99a6;
		font-size: 0.61rem;
		letter-spacing: 0.08em;
	}
	.system-strip b { color: var(--cyan-dim); font-weight: 400; }
	.about-layout {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 0.94fr) minmax(0, 1.06fr);
		flex: 1;
		min-height: 0;
		margin: 0 2.1rem;
		border-bottom: 1px solid rgba(102, 167, 186, 0.24);
	}
	.signal-panel {
		position: relative;
		display: flex;
		min-width: 0;
		flex-direction: column;
		justify-content: space-between;
		padding: 1.2rem clamp(1.2rem, 3.2vw, 3rem) 1.15rem 0;
		border-right: 1px solid rgba(102, 167, 186, 0.24);
	}
	.panel-top, .panel-bottom { display: flex; align-items: center; justify-content: space-between; gap: 0.7rem; color: #829ba7; font-size: 0.59rem; letter-spacing: 0.1em; }
	.panel-top span:first-child { color: #b4cbd3; }
	.signal-art {
		position: relative;
		display: grid;
		flex: 1 1 auto;
		min-height: 0;
		place-items: center;
		overflow: hidden;
		margin: 1rem 0;
		border: 1px solid rgba(96, 186, 207, 0.3);
		background: rgba(4, 12, 17, 0.72);
	}
	.signal-art::before, .signal-art::after { content: ''; position: absolute; z-index: 2; pointer-events: none; }
	.signal-art::before { inset: 0; background: linear-gradient(180deg, rgba(2, 8, 12, 0.08), transparent 28%, transparent 78%, rgba(3, 10, 15, 0.14)); }
	.signal-art::after { inset: 12px; border: 1px solid rgba(116, 196, 215, 0.13); }
	.festival-image { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; opacity: 1; filter: none; }
	.scanlines { position: absolute; z-index: 3; inset: 0; pointer-events: none; opacity: 0.07; background: repeating-linear-gradient(0deg, transparent 0 3px, rgba(123, 222, 237, 0.18) 4px, transparent 5px); }
	.scan-cross { position: absolute; z-index: 4; width: 14px; height: 14px; border: 1px solid var(--cyan); border-radius: 50%; box-shadow: 0 0 0 5px rgba(82, 212, 231, 0.08); }
	.scan-cross::before, .scan-cross::after { content: ''; position: absolute; top: 50%; left: 50%; background: var(--cyan); transform: translate(-50%, -50%); }
	.scan-cross::before { width: 25px; height: 1px; }.scan-cross::after { width: 1px; height: 25px; }
	.cross-one { top: 24%; right: 24%; }.cross-two { bottom: 19%; left: 17%; transform: scale(0.7); }
	.scan-orbit { position: absolute; z-index: 1; width: 68%; height: 44%; border: 1px dashed rgba(94, 200, 222, 0.4); border-radius: 50%; transform: rotate(-33deg); }
	.orbit-two { width: 82%; height: 58%; border-style: solid; border-color: rgba(94, 200, 222, 0.18); transform: rotate(52deg); }
	.signal-caption { position: absolute; z-index: 5; right: 1.1rem; bottom: 1rem; color: #95b4c1; font-size: 0.57rem; line-height: 1.6; }
	.signal-caption span { color: var(--cyan); }
	.signal-cursor { position: absolute; z-index: 5; bottom: 1rem; left: 1.1rem; color: var(--cyan); font-size: 0.92rem; }
	.signal-cursor i { display: inline-block; width: 0.5rem; height: 0.9rem; margin-left: 0.2rem; vertical-align: -0.1rem; background: var(--cyan); animation: blink 1.1s steps(2, start) infinite; }
	.panel-bottom { justify-content: flex-start; color: #7293a1; }
	.panel-bottom i { color: var(--cyan); font-style: normal; }
	.terminal-panel { display: flex; min-width: 0; flex-direction: column; padding: 1.15rem 0 1.35rem clamp(1.25rem, 3vw, 2.8rem); }
	.terminal-path { padding: 0.05rem 0 0.9rem; color: var(--cyan); font-size: clamp(1rem, 1.55vw, 1.48rem); letter-spacing: 0.02em; }
	.prompt-mark { padding-right: 0.3rem; }
	.file-nav { display: flex; flex-wrap: wrap; gap: clamp(0.65rem, 1.8vw, 1.7rem); padding: 0.75rem 0; border-top: 1px solid rgba(102, 167, 186, 0.2); border-bottom: 1px solid rgba(102, 167, 186, 0.2); }
	.file-nav button { padding: 0; border: 0; background: transparent; color: var(--cyan-dim); font: inherit; font-size: clamp(0.73rem, 1vw, 0.93rem); cursor: pointer; }
	.file-nav button span { color: #7de7f2; }
	.file-nav button.active, .file-nav button:hover { color: #d4faff; }
	.file-nav button:focus-visible, .terminal-footer a:focus-visible { outline: 2px solid var(--cyan); outline-offset: 4px; }
	.copy-block { margin: auto 0 1.05rem; padding-top: clamp(1.5rem, 4.4vh, 3.2rem); }
	h1 { margin: 0; color: #f3f7f8; font: 750 clamp(2rem, 3.2vw, 3.45rem)/0.98 Arial, Helvetica, sans-serif; letter-spacing: -0.055em; }
	h1 span { color: var(--cyan); font-size: 1em; vertical-align: baseline; letter-spacing: inherit; }
	.about-subtitle { margin: 0.8rem 0 1.15rem; color: #91aab5; font: 500 clamp(0.73rem, 1.2vw, 1rem)/1.4 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0.08em; }
	.rule { height: 1px; margin: 0 0 1rem; background: rgba(103, 169, 189, 0.2); }
	.origin-tag { margin: 0 0 0.45rem; color: #829ba7; font-size: 0.75rem; }
	.about-copy { max-width: 75ch; min-height: 4.7em; margin: 0; color: #d0d9de; font: 400 clamp(0.85rem, 1.1vw, 1rem)/1.7 ui-monospace, SFMono-Regular, Menlo, monospace; }
	.fact-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; }
	.fact-cell { position: relative; display: flex; min-height: 4.25rem; flex-direction: column; justify-content: center; gap: 0.3rem; padding: 0.65rem 0.85rem; border: 1px solid rgba(89, 164, 185, 0.25); background: rgba(15, 29, 37, 0.58); }
	.fact-cell::before, .fact-cell::after { content: ''; position: absolute; width: 8px; height: 8px; border-color: var(--cyan); border-style: solid; }
	.fact-cell::before { top: -1px; left: -1px; border-width: 1px 0 0 1px; }.fact-cell::after { right: -1px; bottom: -1px; border-width: 0 1px 1px 0; }
	.fact-cell strong { color: var(--cyan); font-size: clamp(0.9rem, 1.5vw, 1.3rem); font-weight: 650; }
	.fact-cell span { color: #8ca5b0; font-size: 0.61rem; letter-spacing: 0.07em; }
	.terminal-footer { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; margin-top: 1.15rem; }
	.terminal-footer p { margin: 0 auto 0 0; color: #9baeb7; font-size: clamp(0.65rem, 0.9vw, 0.82rem); }
	.terminal-footer p span { color: #c0d1d7; }
	.terminal-footer a { display: inline-flex; align-items: center; gap: 0.75rem; padding: 0.6rem 0.85rem; border: 1px solid var(--cyan-dim); color: var(--cyan); font-size: 0.72rem; text-decoration: none; transition: background 160ms ease, color 160ms ease; }
	.terminal-footer a:hover { background: rgba(70, 207, 231, 0.12); color: #e1fbff; }
	.vertical-id { position: absolute; top: 50%; right: 0.35rem; color: #71909c; font-size: 0.55rem; letter-spacing: 0.11em; writing-mode: vertical-rl; transform: translateY(-50%); }
	.frame-corner { position: absolute; z-index: 2; width: 13px; height: 13px; pointer-events: none; border-color: var(--cyan); border-style: solid; }
	.corner-tl { top: 2.1rem; left: 2.1rem; border-width: 1px 0 0 1px; }.corner-tr { top: 2.1rem; right: 2.1rem; border-width: 1px 1px 0 0; }.corner-bl { bottom: 0.2rem; left: 2.1rem; border-width: 0 0 1px 1px; }.corner-br { right: 2.1rem; bottom: 0.2rem; border-width: 0 1px 1px 0; }
	@keyframes blink { to { visibility: hidden; } }
	@media (min-width: 1100px) and (min-height: 760px) { .about-shell { min-height: max(100%, 700px); } }
	@media (max-width: 900px) {
		.about-layout { grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); margin: 0 1.25rem; }
		.signal-panel { padding-right: 1.1rem; }.terminal-panel { padding-left: 1.1rem; }
	}
	@media (max-width: 680px) {
		.system-strip { justify-content: center; min-height: 2rem; padding: 0 0.5rem; gap: 0.4rem; font-size: 0.5rem; }
		.about-layout { display: flex; flex-direction: column; margin: 0 0.8rem; }
		.signal-panel { min-height: 280px; padding: 0.8rem 0 0.9rem; border-right: 0; border-bottom: 1px solid rgba(102, 167, 186, 0.24); }
		.signal-art { width: 100%; flex: 0 0 auto; aspect-ratio: 16 / 9; min-height: 0; margin: 0.7rem 0; }
		.terminal-panel { padding: 0.9rem 0 1.5rem; }
		.copy-block { margin: 0.8rem 0; padding-top: 0.75rem; }
		h1 { font-size: clamp(2rem, 9vw, 3.2rem); }
		.about-subtitle { font-size: 0.66rem; }
		.about-copy { min-height: 0; font-size: 0.76rem; }
		.fact-grid { gap: 0.5rem; }.fact-cell { min-height: 3.8rem; padding: 0.55rem; }.fact-cell strong { font-size: 0.88rem; }.fact-cell span { font-size: 0.53rem; }
		.terminal-footer { align-items: flex-start; flex-direction: column; }.vertical-id { display: none; }
		.frame-corner { display: none; }
	}
	@media (prefers-reduced-motion: reduce) { .signal-cursor i { animation: none; } *, *::before, *::after { scroll-behavior: auto !important; transition-duration: 0.01ms !important; } }
</style>
