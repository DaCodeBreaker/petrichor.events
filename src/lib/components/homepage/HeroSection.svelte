<script lang="ts">
	import shrineArtwork from '$lib/assets/HomePage/nature-shrine.png';
	import canopyArtwork from '$lib/assets/HomePage/nature-canopy.png';
</script>

<main class="hero" aria-labelledby="hero-title">
	<div class="hero-grid" aria-hidden="true"></div>
	<img class="canopy-art" src={canopyArtwork} alt="" aria-hidden="true" draggable="false" />
	<div class="hero-cross cross-left" aria-hidden="true">+</div>
	<div class="hero-cross cross-right" aria-hidden="true">+</div>

	<div class="hero-inner">
		<section class="hero-copy" aria-label="Petrichor festival introduction">
			<div class="signal-panel">
				<div class="signal-label">[ RECLAIMED SIGNAL // REWILDED ARCHIVE ]</div>
				<svg class="waveform" viewBox="0 0 1200 180" preserveAspectRatio="none" role="img" aria-label="Cyan heartbeat monitor waveform">
					<path d="M0 90 H55 L65 90 L74 78 L84 104 L96 28 L108 152 L120 78 L130 90 H255 L265 90 L274 78 L284 104 L296 28 L308 152 L320 78 L330 90 H455 L465 90 L474 78 L484 104 L496 28 L508 152 L520 78 L530 90 H655 L665 90 L674 78 L684 104 L696 28 L708 152 L720 78 L730 90 H855 L865 90 L874 78 L884 104 L896 28 L908 152 L920 78 L930 90 H1055 L1065 90 L1074 78 L1084 104 L1096 28 L1108 152 L1120 78 L1130 90 H1200" />
				</svg>
				<div class="signal-caption"><span>FREQ: IIT PALAKKAD</span><span>STATUS: OVERGROWN</span></div>
			</div>

			<h1 id="hero-title"><span class="title-word">PETRICHOR<img class="title-sprig" src={canopyArtwork} alt="" aria-hidden="true" /></span><em>'26</em></h1>
			<p class="hero-subtitle">Annual techno-cultural festival <i>•</i> IIT Palakkad</p>

			<div class="console-copy">
				<p>Where nature reclaims technology: the meeting point of human innovation, biological rewilding, and cultural expression. Explore reclaimed events and find your place in the ruins of the festival.</p>
			</div>

			<div class="hero-actions">
				<a class="primary-action" href="/home#events-and-footer">
					<img class="action-vine action-vine-left" src={canopyArtwork} alt="" aria-hidden="true" />
					<img class="action-vine action-vine-right" src={canopyArtwork} alt="" aria-hidden="true" />
					<span class="action-arrow" aria-hidden="true">↘</span>
					<span>EXPLORE RECLAIMED EVENTS</span>
					<span class="action-chevron" aria-hidden="true">››</span>
				</a>
			</div>

			<div class="system-readout"><span>TECHNOLOGY</span><b>·</b><span>NATURE</span><b>·</b><span>COMMUNITY</span></div>
		</section>

		<figure class="hero-visual">
			<img src={shrineArtwork} alt="A ruined circular signal shrine reclaimed by vines, ferns, and glowing cyan growth" fetchpriority="high" draggable="false" />
			<figcaption><span>01 // REWILDED SIGNAL</span><span>10.824° N, 76.643° E</span></figcaption>
		</figure>
	</div>

	<div class="hero-status-bar" aria-label="Petrichor festival status">
		<svg viewBox="0 0 44 24" aria-hidden="true"><path d="M0 12h5l3-7 5 14 5-18 5 22 5-13h5l3-6 5 13 3-5h5" /></svg>
		<span>PETRICHOR '26</span><b>//</b><span>IIT PALAKKAD</span><b>//</b><span>NATURE RECLAIMS TECHNOLOGY</span><b>//</b><span>FOLLOW THE BIOLOGICAL SIGNAL</span>
		<svg viewBox="0 0 44 24" aria-hidden="true"><path d="M0 12h5l3-7 5 14 5-18 5 22 5-13h5l3-6 5 13 3-5h5" /></svg>
	</div>
</main>

<style>
	.hero {
		--cyan: #65e4f5;
		position: relative;
		isolation: isolate;
		display: flex;
		min-height: 100%;
		flex-direction: column;
		justify-content: space-between;
		overflow: hidden;
		color: #e7f3f7;
		background: radial-gradient(ellipse at 74% 47%, rgba(14, 88, 112, .18), transparent 38%), radial-gradient(ellipse at 10% 100%, rgba(9, 48, 70, .2), transparent 35%), #071016;
	}
	.hero::before { position: absolute; z-index: 0; inset: 0; pointer-events: none; content: ''; opacity: .35; background: linear-gradient(180deg, rgba(19, 50, 72, .55), transparent 15%), linear-gradient(90deg, rgba(13, 47, 66, .3), transparent 12%, transparent 88%, rgba(13, 47, 66, .24)), radial-gradient(ellipse at 0 0, rgba(28, 111, 150, .18), transparent 24%), radial-gradient(ellipse at 100% 0, rgba(28, 111, 150, .16), transparent 24%); }
	.canopy-art { position: absolute; z-index: 0; top: -19%; left: 0; width: 100%; height: 92%; object-fit: fill; object-position: top; opacity: .72; pointer-events: none; filter: saturate(.88) brightness(.72); }
	.hero-grid {
		position: absolute;
		z-index: -1;
		inset: 0;
		pointer-events: none;
		background-image: linear-gradient(rgba(84, 152, 139, 0.105) 1px, transparent 1px), linear-gradient(90deg, rgba(84, 152, 139, 0.105) 1px, transparent 1px);
		background-size: 68px 68px;
		mask-image: linear-gradient(180deg, #000, #000 84%, transparent);
	}
	.hero-cross { position: absolute; color: var(--cyan); font: 1.2rem/1 ui-monospace, monospace; opacity: 0.75; }
	.cross-left { top: 1rem; left: 3.2vw; }.cross-right { top: 1rem; right: 3.2vw; }
	.hero-inner {
		position: relative;
		z-index: 1;
		display: grid;
		grid-template-columns: minmax(0, 0.96fr) minmax(0, 1.04fr);
		align-items: center;
		gap: clamp(1.5rem, 3.2vw, 3.5rem);
		width: min(1500px, calc(100% - 10vw));
		flex: 1;
		margin: 0 auto;
		padding: clamp(1.8rem, 4vh, 3.5rem) 0 1rem;
		box-sizing: border-box;
	}
	.hero-copy { min-width: 0; }
	.signal-panel { position: relative; display: flex; width: min(100%, 460px); height: clamp(42px, 4vw, 60px); flex-direction: column; justify-content: center; gap: 10px; margin-bottom: clamp(0.65rem, 1.2vh, 0.9rem); overflow: visible; padding: 7px 14px; border: 1px solid rgba(96, 198, 218, .32); border-left: 3px solid rgba(101, 228, 245, .8); background: linear-gradient(110deg, rgba(11, 30, 39, .75), rgba(7, 16, 22, .35)); box-shadow: inset 0 0 24px rgba(59, 195, 220, .035); }
	.hero-subtitle, .console-copy, .system-readout, .hero-status-bar, .hero-visual figcaption { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace; }
	.signal-label, .signal-caption { position: relative; z-index: 1; display: flex; justify-content: space-between; gap: 12px; color: #8eaeb9; font: 9px/1.2 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: .08em; }
	.signal-label { color: #d1e7ed; }
	.signal-caption { font-size: 8px; }
	.waveform { display: none; }
	.waveform path { fill: none; stroke: var(--cyan); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; filter: drop-shadow(0 0 4px rgba(101, 228, 245, .8)) drop-shadow(0 0 11px rgba(35, 193, 225, .3)); }
	.hero-status-bar svg path { fill: none; stroke: var(--cyan); stroke-width: 1.5; vector-effect: non-scaling-stroke; }
	h1 { display: flex; align-items: baseline; gap: 0.12em; margin: 0; white-space: nowrap; font: 800 clamp(2.8rem, 5.2vw, 5.4rem)/0.9 Arial, Helvetica, sans-serif; letter-spacing: -0.055em; }
	h1 span { color: #eafaff; -webkit-text-stroke: 0; text-shadow: 0 0 24px rgba(190, 239, 250, 0.12); }
	h1 em { position: relative; display: inline-block; padding: 0 0.08em; color: var(--cyan); font: inherit; letter-spacing: inherit; font-style: normal; text-shadow: 0 0 18px rgba(79, 218, 241, 0.34); }
	h1 em::before, h1 em::after { position: absolute; width: 0.22em; height: 0.2em; border-color: currentColor; border-style: solid; content: ''; pointer-events: none; }
	h1 em::before { top: -0.05em; left: 0; border-width: 2px 0 0 2px; }
	h1 em::after { right: 0; bottom: -0.05em; border-width: 0 2px 2px 0; }
	.hero-subtitle { margin: 1rem 0 0; color: #b3c9d1; font: clamp(1.15rem, 1.8vw, 1.8rem)/1.4 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0; }
	.hero-subtitle i { color: var(--cyan); font-style: normal; }
	.console-copy { display: grid; gap: 0.48rem; max-width: 39rem; margin-top: clamp(1.1rem, 2.5vh, 1.75rem); color: #c2d4dc; font: clamp(1rem, 1.45vw, 1.3rem)/1.55 Arial, Helvetica, sans-serif; }
	.console-copy p { margin: 0; }
	.console-copy b { color: var(--cyan); font-weight: 500; }.console-copy i { color: #668d9d; font-style: normal; }
	.hero-actions { display: flex; flex-wrap: wrap; align-items: stretch; gap: 0.85rem; margin-top: clamp(1.4rem, 3vh, 2.3rem); }
	.primary-action { position: relative; isolation: isolate; display: inline-flex; min-height: 3.6rem; align-items: center; justify-content: center; gap: 0.8rem; padding: 0.5rem 0.85rem; border: 0; color: #dbe9ed; background: transparent; font: 700 clamp(0.68rem, 0.82vw, 0.82rem)/1.2 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0.03em; text-decoration: none; transition: filter 160ms ease, transform 160ms ease; }
	.primary-action::before, .primary-action::after { position: absolute; inset: 0; z-index: -1; content: ''; clip-path: polygon(0 0, calc(100% - 13px) 0, 100% 13px, 100% 100%, 13px 100%, 0 calc(100% - 13px)); }
	.primary-action::before { background: rgba(107, 175, 194, 0.88); }
	.primary-action::after { inset: 1px; background: rgba(8, 21, 29, 0.96); clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px)); transition: background 160ms ease; }
	.primary-action:hover, .primary-action:focus-visible { filter: drop-shadow(0 0 9px rgba(74, 218, 241, 0.7)) drop-shadow(0 0 25px rgba(74, 218, 241, 0.52)); transform: translateY(-2px); }
	.primary-action:hover::before, .primary-action:focus-visible::before { background: rgba(121, 236, 255, 0.98); }
	.primary-action:hover::after, .primary-action:focus-visible::after { background: rgba(18, 49, 63, 0.96); }
	.primary-action small { display: block; margin-top: 0.24rem; font-size: 0.58em; font-weight: 500; letter-spacing: 0.1em; }
	.action-arrow { font-size: 1.25rem; }
	.action-chevron { font-size: 1.3rem; }
	.primary-action:focus-visible { outline: 2px solid #fff; outline-offset: 4px; }
	.system-readout { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; margin-top: clamp(1.4rem, 2.7vh, 2.2rem); color: #7995a1; font-size: 0.57rem; letter-spacing: 0.1em; }
	.system-readout span:first-child { color: var(--cyan); }.system-readout i { color: #567887; font-style: normal; }.system-readout b { color: var(--cyan); font-weight: 400; }
	.hero-visual { position: relative; display: grid; width: 100%; min-width: 0; aspect-ratio: 1.38; place-items: center; margin: 0; isolation: isolate; background: radial-gradient(ellipse at center, rgba(24, 115, 139, .15), transparent 70%); }
	.hero-visual::before { position: absolute; inset: 6% 5%; border: 1px solid rgba(92, 181, 204, .23); border-radius: 50%; content: ''; box-shadow: 0 0 55px rgba(42, 153, 197, .08), inset 0 0 55px rgba(42, 153, 197, .08); }
	.hero-visual img { display: block; width: 112%; height: 112%; object-fit: contain; object-position: center; opacity: .92; filter: saturate(.9) hue-rotate(4deg) brightness(.9) contrast(1.04); -webkit-mask-image: radial-gradient(ellipse, #000 57%, transparent 78%); mask-image: radial-gradient(ellipse, #000 57%, transparent 78%); }
	.hero-visual figcaption { position: absolute; right: 4%; bottom: 3%; left: 4%; display: flex; justify-content: space-between; gap: 0.75rem; color: #83a5b1; font-size: 0.52rem; letter-spacing: 0.09em; }
	.hero-visual figcaption span:first-child { color: #c4dce3; }
	.title-word { position: relative; }
	.title-sprig { position: absolute; top: -.18em; left: .18em; width: .72em; height: .25em; object-fit: cover; object-position: left top; pointer-events: none; filter: saturate(.95) brightness(.95); }
	.action-vine { position: absolute; z-index: 2; width: 3.5rem; height: 1.45rem; object-fit: cover; object-position: left top; pointer-events: none; filter: drop-shadow(0 1px 2px #06120f); }
	.action-vine-left { top: -.55rem; left: -.1rem; transform: rotate(-4deg); }
	.action-vine-right { right: -.5rem; bottom: -.4rem; transform: rotate(176deg); }
	.hero-status-bar { display: flex; min-height: 2.6rem; align-items: center; justify-content: center; gap: clamp(0.45rem, 1vw, 1rem); overflow: hidden; padding: 0.3rem 1rem; border-top: 1px solid rgba(98, 170, 191, 0.32); background: rgba(8, 20, 27, 0.85); color: #96adb6; font-size: clamp(0.52rem, 0.7vw, 0.67rem); letter-spacing: 0.08em; white-space: nowrap; }
	.hero-status-bar b { color: var(--cyan); font-weight: 400; }.hero-status-bar svg { width: 2rem; flex: 0 0 2rem; }.hero-status-bar svg path { stroke-width: 1; }
	@media (max-width: 1000px) {
		.hero-inner { width: min(900px, calc(100% - 3rem)); grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: 1rem; }
		h1 { font-size: clamp(2.55rem, 5.7vw, 4.4rem); }.hero-visual figcaption { font-size: 0.45rem; }
	}
	@media (max-width: 760px) {
		.hero-inner { width: calc(100% - 2rem); grid-template-columns: 1fr; gap: 0.6rem; padding: 1.5rem 0 0.6rem; }
		.hero-copy { position: relative; z-index: 2; }.signal-panel { width: min(100%, 420px); height: clamp(76px, 12vw, 94px); margin-bottom: 0.6rem; }
		h1 { font-size: clamp(2.7rem, 9.5vw, 4.4rem); }.hero-subtitle { max-width: 32rem; font-size: 0.72rem; }.console-copy { max-width: 44rem; font-size: 0.72rem; }
		.hero-visual { width: min(100%, 620px); aspect-ratio: 2.2; justify-self: center; margin-top: -0.3rem; }.hero-visual figcaption { bottom: 1%; }
		.hero-status-bar { justify-content: flex-start; }
	}
	@media (max-width: 480px) {
		.hero-inner { width: calc(100% - 1.4rem); padding-top: 1.1rem; }
		.signal-panel { width: min(100%, 360px); height: 76px; padding: 5px 8px 4px; }.signal-label { font-size: 7px; }.signal-caption { font-size: 6px; }.waveform { height: 56%; }
		h1 { font-size: clamp(2.7rem, 12.5vw, 3.8rem); }.hero-subtitle { margin-top: 0.7rem; font-size: 0.61rem; letter-spacing: 0.03em; }.console-copy { margin-top: 0.8rem; font-size: 0.64rem; line-height: 1.5; }
		.hero-actions { gap: 0.5rem; margin-top: 1rem; }.primary-action { min-height: 3.1rem; padding: 0.4rem 0.55rem; gap: 0.5rem; font-size: 0.6rem; }.system-readout { gap: 0.35rem; margin-top: 0.9rem; font-size: 0.47rem; }.hero-visual { width: calc(100% + 0.3rem); aspect-ratio: 2.1; margin-top: -0.5rem; }.hero-visual figcaption { display: none; }.hero-status-bar { min-height: 2.2rem; gap: 0.5rem; font-size: 0.48rem; }.hero-status-bar span:nth-of-type(3), .hero-status-bar b:nth-of-type(2), .hero-status-bar svg:last-child { display: none; }
	}
</style>
