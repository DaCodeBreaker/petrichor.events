<script lang="ts">
	import Neurobots from '$lib/assets/Sponsors/Neurobots.jpeg';
	import IITiansNetwork from '$lib/assets/Sponsors/IITiansNetwork.png';
	import Feelfirst from '$lib/assets/Sponsors/feelfirst.png';
	import RoyalEnfield from '$lib/assets/Sponsors/RoyalEnfield.jpeg';
	import MYOP from '$lib/assets/Sponsors/MYOP.jpeg';
	import Dreamotel from '$lib/assets/Sponsors/Dreamotel.jpeg';
	import DKMS from '$lib/assets/Sponsors/DKMS.jpeg';
	import canopyArtwork from '$lib/assets/HomePage/nature-canopy.png';

	// The seven active partners and their labels are the current published sponsor list.
	const featuredSponsor = {
		name: 'Neurobots',
		title: 'Knowledge & Title Sponsor',
		image: Neurobots
	};

	const partners = [
		{ name: 'IITians Network', title: 'Community Partner', image: IITiansNetwork },
		{ name: 'FeelFirst Publishing', title: 'Silver Sponsor', image: Feelfirst },
		{ name: '', title: 'Gift Partner', image: MYOP },
		{ name: '', title: 'Food Partner', image: Dreamotel },
		{ name: '', title: 'Social Initiative Partner', image: DKMS },
		{ name: '', title: 'Automobile Partner', image: RoyalEnfield }
	];

	// Set this to the approved brochure URL when it is ready.
	const brochureUrl = '';
</script>

<main class="sponsors-page">
	<div class="page-grid" aria-hidden="true"></div>
	<img class="canopy-ornament" src={canopyArtwork} alt="" aria-hidden="true" />
	<div class="page-cross cross-left" aria-hidden="true">+</div>
	<div class="page-cross cross-right" aria-hidden="true">+</div>

	<div class="sponsors-shell">
		<header class="page-intro">
			<p class="eyebrow">[ 06 // ALLIED SIGNAL // NETWORK PARTNERS ]</p>
			<h1>OUR SPONSORS <span>&amp; PARTNERS</span></h1>
			<p class="subtitle">REBUILDING THE FUTURE <i>•</i> COLLABORATING ACROSS THE REWILDED FRONTIER</p>
		</header>

		<section class="featured-panel" aria-label={`${featuredSponsor.name}, ${featuredSponsor.title}`}>
			<div class="featured-tag">{featuredSponsor.title.toUpperCase()}</div>
			<div class="featured-logo"><img src={featuredSponsor.image} alt={featuredSponsor.name} /></div>
			<div class="featured-copy"><h2>{featuredSponsor.name}</h2><p>KNOWLEDGE &amp; TITLE SPONSOR</p></div>
			<span class="corner corner-top" aria-hidden="true"></span><span class="corner corner-bottom" aria-hidden="true"></span>
		</section>

		<section class="partner-grid" aria-label="Petrichor sponsors and partners">
			{#each partners as partner, index}
				<article class="partner-card" class:partner-featured={index < 3}>
					<span class="partner-tag">{partner.title.toUpperCase()}</span>
					<div class="partner-logo"><img src={partner.image} alt={partner.name || `${partner.title} logo`} loading="lazy" /></div>
					{#if partner.name}<h2>{partner.name}</h2>{/if}
					<span class="partner-index">PARTNER // {String(index + 2).padStart(2, '0')}</span>
				</article>
			{/each}
		</section>

		<div class="partner-actions">
				{#if brochureUrl}
					<a class="secondary-action" href={brochureUrl}>VIEW BROCHURE <span aria-hidden="true">↗</span></a>
				{:else}
					<button class="secondary-action" type="button" disabled title="Brochure link will be added soon">VIEW BROCHURE</button>
				{/if}
			<a class="primary-action" href="/contactUs#contact">PARTNER WITH US <span aria-hidden="true">→</span></a>
		</div>
	</div>

	<footer class="page-baseline"><span></span> PETRICHOR '26 <b>//</b> IIT PALAKKAD <b>//</b> REWILDED NETWORK <b>//</b> PARTNERSHIP SIGNAL: ACTIVE</footer>
</main>

<style>
	.sponsors-page { --cyan:#65e6fb; position:relative; isolation:isolate; display:flex; min-height:calc(100svh - var(--site-header-height, 7rem)); flex-direction:column; overflow:hidden; background:radial-gradient(ellipse at 50% 48%,rgba(12,69,86,.22),transparent 50%),#040c12; color:#e8f6fa; }
	.page-grid { position:absolute; z-index:-1; inset:0; opacity:.5; background-image:linear-gradient(rgba(83,159,182,.1) 1px,transparent 1px),linear-gradient(90deg,rgba(83,159,182,.1) 1px,transparent 1px); background-size:64px 64px; mask-image:linear-gradient(180deg,transparent,#000 12%,#000 94%,transparent); }
	.canopy-ornament { position:absolute; z-index:0; top:-2rem; left:0; width:100%; height:auto; max-height:24rem; object-fit:cover; object-position:top; opacity:.46; mix-blend-mode:screen; pointer-events:none; }
	.page-cross { position:absolute; z-index:0; top:6rem; color:var(--cyan); font:1.3rem/1 ui-monospace,monospace; opacity:.65; }.cross-left { left:6vw; }.cross-right { right:6vw; }
	.sponsors-shell { position:relative; z-index:1; width:min(1380px,calc(100% - 8vw)); flex:1; align-self:center; padding:clamp(1.5rem,3vw,2.6rem) 0 1.35rem; }
	.page-intro { margin-bottom:clamp(1.1rem,2vw,1.65rem); }
	.eyebrow,.subtitle,.featured-tag,.partner-tag,.partner-index,.page-baseline { font-family:ui-monospace,SFMono-Regular,Menlo,monospace; letter-spacing:.08em; }
	.eyebrow { margin:0 0 .72rem; color:#9ec6d1; font-size:clamp(.68rem,.95vw,.9rem); }
	h1 { margin:0; color:#8cecff; font:800 clamp(2.5rem,5.4vw,5.35rem)/1 Arial,Helvetica,sans-serif; letter-spacing:-.055em; text-shadow:0 0 24px rgba(76,216,244,.16); }
	h1 span { color:#dff9fe; }
	.subtitle { margin:.65rem 0 0; color:#a7cbd4; font-size:clamp(.65rem,1vw,.92rem); line-height:1.6; }.subtitle i { padding:0 .3rem; color:var(--cyan); font-style:normal; }
	.featured-panel { position:relative; display:flex; min-height:clamp(130px,12vw,165px); align-items:center; justify-content:center; gap:clamp(.8rem,2vw,1.8rem); margin:0 0 clamp(1.2rem,2vw,1.7rem); padding:1.25rem 1.5rem; overflow:visible; border:1px solid rgba(102,209,232,.62); background:linear-gradient(110deg,rgba(13,35,45,.94),rgba(7,24,34,.92)); box-shadow:0 0 30px rgba(63,197,225,.07),inset 0 0 45px rgba(63,197,225,.06); }
	.featured-panel::before,.featured-panel::after { position:absolute; width:32px; height:32px; border-color:var(--cyan); border-style:solid; content:''; }.featured-panel::before { top:-1px; left:-1px; border-width:4px 0 0 4px; }.featured-panel::after { right:-1px; bottom:-1px; border-width:0 4px 4px 0; }
	.featured-tag { position:absolute; top:0; left:50%; max-width:calc(100% - 2rem); padding:.5rem 1.1rem; border:1px solid rgba(142,215,231,.6); background:#173443; color:#c9eff6; font-size:.7rem; text-align:center; transform:translate(-50%,-50%); }
	.featured-logo { position:relative; width:clamp(120px,14vw,175px); height:clamp(70px,7vw,100px); min-width:0; min-height:0; flex:0 0 auto; overflow:hidden; }.featured-logo img { position:absolute; inset:0; display:block; width:100%; height:100%; object-fit:contain; filter:drop-shadow(0 0 14px rgba(115,225,245,.2)); }
	.featured-copy { text-align:left; }.featured-copy h2 { margin:0; color:#ecfbff; font:800 clamp(1.45rem,2.6vw,2.35rem)/1 Arial,sans-serif; letter-spacing:.025em; text-shadow:0 0 18px rgba(111,230,251,.24); }.featured-copy p { margin:.4rem 0 0; color:#9ec5d0; font: .68rem ui-monospace,SFMono-Regular,Menlo,monospace; letter-spacing:.12em; }
	.corner { position:absolute; width:35px; height:35px; border-color:rgba(94,227,248,.82); border-style:solid; pointer-events:none; }.corner-top { top:-1px; right:-1px; border-width:3px 3px 0 0; }.corner-bottom { bottom:-1px; left:-1px; border-width:0 0 3px 3px; }
	.partner-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:.7rem; }
	.partner-card { position:relative; display:flex; min-width:0; min-height:clamp(150px,13vw,178px); flex-direction:column; align-items:center; justify-content:center; padding:.85rem .75rem .65rem; border:1px solid rgba(94,174,197,.48); background:linear-gradient(145deg,rgba(16,40,51,.92),rgba(6,20,29,.94)); box-shadow:inset 0 0 26px rgba(63,179,204,.05); text-align:center; transition:border-color .2s,transform .2s,background .2s; }.partner-card:hover { transform:translateY(-3px); border-color:rgba(101,230,251,.8); background:linear-gradient(145deg,rgba(19,52,65,.95),rgba(7,24,34,.96)); }
	.partner-card::before,.partner-card::after { position:absolute; width:15px; height:15px; border-color:#64dbee; border-style:solid; content:''; }.partner-card::before { top:-1px; left:-1px; border-width:2px 0 0 2px; }.partner-card::after { right:-1px; bottom:-1px; border-width:0 2px 2px 0; }
	.partner-tag { position:absolute; top:-.65rem; left:50%; max-width:calc(100% - 1.2rem); padding:.34rem .55rem; border:1px solid rgba(103,199,220,.65); background:#102a38; color:#bde4ed; font-size:.55rem; line-height:1.3; white-space:nowrap; transform:translateX(-50%); }
	.partner-logo { position:relative; width:min(70%,185px); height:clamp(66px,6vw,84px); min-width:0; min-height:0; overflow:hidden; }.partner-logo img { position:absolute; inset:0; display:block; width:100%; height:100%; object-fit:contain; filter:drop-shadow(0 0 8px rgba(110,210,230,.12)); }
	.partner-card h2 { max-width:100%; margin:.25rem 0 0; color:#e7f5f9; font:700 clamp(.82rem,1.1vw,1rem)/1.2 Arial,sans-serif; }.partner-index { margin-top:.3rem; color:#6d9ba9; font-size:.46rem; }
	.partner-actions { display:flex; justify-content:flex-end; gap:.6rem; margin-top:1rem; }.primary-action,.secondary-action { display:inline-flex; min-height:42px; align-items:center; justify-content:center; gap:.55rem; padding:.6rem .85rem; border:1px solid rgba(101,230,251,.88); font:700 .7rem ui-monospace,SFMono-Regular,Menlo,monospace; letter-spacing:.07em; text-decoration:none; }.primary-action { background:linear-gradient(100deg,#70e9fa,#49c9e2); color:#06141c; transition:filter .18s,box-shadow .18s; }.primary-action:hover { filter:brightness(1.08); box-shadow:0 0 20px rgba(80,218,245,.2); }.secondary-action { background:rgba(9,29,39,.9); color:#bdeef7; cursor:pointer; }.secondary-action:disabled { border-color:rgba(101,180,198,.38); color:#7898a2; cursor:not-allowed; }.primary-action:focus-visible,.secondary-action:focus-visible { outline:2px solid #e3fcff; outline-offset:3px; }
	.page-baseline { position:relative; z-index:1; display:flex; min-height:2.7rem; align-items:center; justify-content:center; gap:.6rem; padding:.5rem 1rem; border-top:1px solid rgba(90,174,198,.36); background:rgba(5,16,24,.9); color:#a1c6d0; font-size:.62rem; text-align:center; }.page-baseline span { width:7px; height:7px; border-radius:50%; background:var(--cyan); box-shadow:0 0 12px var(--cyan); }.page-baseline b { color:var(--cyan); font-weight:400; }
	@media (max-width:800px) { .sponsors-shell { width:calc(100% - 3rem); }.partner-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }.partner-card { min-height:155px; }.canopy-ornament { max-height:18rem; } }
	@media (max-width:520px) { .sponsors-shell { width:calc(100% - 1.5rem); padding-top:1.6rem; }.eyebrow { font-size:.57rem; }.page-intro { margin-bottom:1.35rem; }h1 { font-size:clamp(2.15rem,10vw,3.2rem); }.subtitle { font-size:.58rem; }.featured-panel { min-height:140px; flex-direction:row; gap:.6rem; padding:1.8rem .65rem .7rem; }.featured-logo { width:34%; height:66px; }.featured-copy { min-width:0; text-align:left; }.featured-copy h2 { font-size:clamp(1rem,5vw,1.45rem); }.featured-copy p { font-size:.5rem; line-height:1.4; }.featured-tag { font-size:.52rem; }.partner-grid { gap:.75rem .55rem; }.partner-card { min-height:142px; padding:.8rem .4rem .55rem; }.partner-tag { max-width:calc(100% - .45rem); padding:.27rem .34rem; font-size:.4rem; letter-spacing:.025em; white-space:normal; }.partner-logo { width:88%; height:62px; }.partner-card h2 { font-size:.77rem; }.partner-index { font-size:.4rem; }.partner-actions { flex-wrap:wrap; justify-content:stretch; }.primary-action,.secondary-action { flex:1 1 100%; }.page-baseline { flex-wrap:wrap; font-size:.47rem; line-height:1.5; } }
	@media (prefers-reduced-motion:reduce) { *,*::before,*::after { transition-duration:.01ms!important; } }
</style>
