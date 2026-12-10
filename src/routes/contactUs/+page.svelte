<script lang="ts">
	import { enhance } from '$app/forms';
	import { getContext } from 'svelte';
	import { footerLinks } from '$lib/helper';
	import canopyArtwork from '$lib/assets/HomePage/nature-canopy.png';

	const displayPopUp: Function = getContext('displayPopUp');
	const loading: Function = getContext('loading');
	$: socialChannels = footerLinks.filter((link) => link.linkText !== 'Contact');

	const feedbackResult = () => {
		loading(true);

		// @ts-ignore — SvelteKit supplies the enhanced form result at runtime.
		return async ({ result }) => {
			loading(false);
			if (result.type === 'success' && result.data) {
				if (result.data.success) {
					displayPopUp('Success', 'Your message has been received. Thank you for getting in touch.', 4000, () => {});
					return;
				}
			}
			displayPopUp('Error', result.data?.err ?? 'Unable to process the request', 3000, () => {});
		};
	};
</script>

<main class="contact-page" id="contact">
	<div class="page-grid" aria-hidden="true"></div>
	<img class="canopy-ornament" src={canopyArtwork} alt="" aria-hidden="true" />
	<div class="page-cross cross-one" aria-hidden="true">+</div>
	<div class="page-cross cross-two" aria-hidden="true">+</div>

	<div class="contact-shell">
		<header class="page-intro">
			<p class="eyebrow">[ 07 // TERMINAL LINK // TRANSMIT SIGNAL ]</p>
			<h1>GET IN TOUCH</h1>
			<p class="subtitle">CONNECT WITH THE PETRICHOR '26 ORGANIZING TEAM <span>•</span> SIGNAL STATUS: ONLINE</p>
		</header>

		<div class="contact-layout">
			<section class="panel transmission-panel" aria-labelledby="transmission-heading">
				<div class="panel-corner" aria-hidden="true"></div>
				<h2 id="transmission-heading">SEND A TRANSMISSION</h2>
				<form id="contact-form" action="?/feedback" method="post" use:enhance={feedbackResult}>
					<label>
						<span>[ NAME ]</span>
						<input type="text" name="name" autocomplete="name" placeholder="Enter your name..." required />
					</label>
					<label>
						<span>[ EMAIL ]</span>
						<input type="email" name="email" autocomplete="email" placeholder="Enter your email..." required />
					</label>
					<label>
						<span>[ MESSAGE ]</span>
						<textarea name="content" placeholder="Type your message here..." required></textarea>
					</label>
					<button type="submit">[ TRANSMIT SIGNAL <span aria-hidden="true">→</span> ]</button>
				</form>
				<p class="form-status"><i></i> FEEDBACK CHANNEL // READY</p>
			</section>

			<aside class="contact-side" aria-label="Contact information">
				<section class="panel info-panel">
					<div class="panel-corner" aria-hidden="true"></div>
					<p class="panel-index">01 // OPEN CHANNEL</p>
					<h2>GENERAL INQUIRIES</h2>
					<p>Send a message to the Petrichor organizing team using the transmission form.</p>
					<a class="text-link" href="#contact-form" on:click|preventDefault={() => document.querySelector<HTMLInputElement>('[name="name"]')?.focus()}>OPEN TRANSMISSION <span aria-hidden="true">↗</span></a>
				</section>

				<section class="panel info-panel channels-panel">
					<div class="panel-corner" aria-hidden="true"></div>
					<p class="panel-index">02 // NETWORK LINKS</p>
					<h2>FOLLOW THE SIGNAL</h2>
					<nav class="social-links" aria-label="Petrichor social channels">
						{#each socialChannels as link}
							<a href={link.url} target="_blank" rel="noreferrer">{link.linkText}<span aria-hidden="true">↗</span></a>
						{/each}
					</nav>
				</section>

				<section class="panel location-panel">
					<div class="panel-corner" aria-hidden="true"></div>
					<div class="location-copy">
						<p class="panel-index">03 // CAMPUS NODE</p>
						<h2>CAMPUS LOCATION</h2>
						<p>IIT Palakkad</p>
						<a href="https://maps.google.com/?q=IIT+Palakkad" target="_blank" rel="noreferrer" class="text-link">VIEW ON MAP <span aria-hidden="true">↗</span></a>
					</div>
					<div class="coordinate-card" aria-label="IIT Palakkad coordinates, 10.824 degrees north, 76.643 degrees east">
						<span class="map-label">IIT PALAKKAD</span><span class="map-node"></span><span class="coordinates">10.824° N<br />76.643° E</span>
					</div>
				</section>
			</aside>
		</div>
	</div>

	<footer class="page-baseline"><span></span> PETRICHOR '26 <b>//</b> IIT PALAKKAD <b>//</b> SIGNAL CHANNELS OPEN <b>//</b> 10.824° N, 76.643° E</footer>
</main>

<style>
	.contact-page { --cyan:#65e6fb; position:relative; isolation:isolate; display:flex; min-height:calc(100svh - var(--site-header-height, 7rem)); flex-direction:column; overflow:hidden; background:radial-gradient(ellipse at 78% 40%,rgba(13,68,83,.2),transparent 42%),#040c12; color:#e8f6fa; }
	.page-grid { position:absolute; z-index:-1; inset:0; opacity:.5; background-image:linear-gradient(rgba(83,159,182,.1) 1px,transparent 1px),linear-gradient(90deg,rgba(83,159,182,.1) 1px,transparent 1px); background-size:64px 64px; mask-image:linear-gradient(180deg,transparent,#000 12%,#000 94%,transparent); }
	.canopy-ornament { position:absolute; z-index:0; top:-2rem; left:0; width:100%; height:auto; max-height:24rem; object-fit:cover; object-position:top; opacity:.34; mix-blend-mode:screen; pointer-events:none; }
	.page-cross { position:absolute; color:var(--cyan); font:1.3rem/1 ui-monospace,monospace; opacity:.65; }
	.cross-one { top:8rem; left:31%; }.cross-two { top:8rem; right:18%; }
	.contact-shell { position:relative; z-index:1; width:min(1460px,calc(100% - 8vw)); flex:1; align-self:center; padding:clamp(2.1rem,5vw,4.8rem) 0 2.5rem; }
	.page-intro { margin-bottom:clamp(1.7rem,3.4vw,3rem); }
	.eyebrow,.subtitle,.panel-index,.form-status,.page-baseline,.text-link,.social-links { font-family:ui-monospace,SFMono-Regular,Menlo,monospace; letter-spacing:.08em; }
	.eyebrow { margin:0 0 .8rem; color:#9ec6d1; font-size:clamp(.72rem,1vw,.95rem); }
	h1 { margin:0; color:#8cecff; font:800 clamp(3rem,6.4vw,6.4rem)/.98 Arial,Helvetica,sans-serif; letter-spacing:-.055em; text-shadow:0 0 24px rgba(76,216,244,.17); }
	.subtitle { margin:.8rem 0 0; color:#a7cbd4; font-size:clamp(.68rem,1.18vw,1rem); line-height:1.6; }
	.subtitle span { padding:0 .45rem; color:var(--cyan); }
	.contact-layout { display:grid; grid-template-columns:minmax(0,1.02fr) minmax(0,1fr); gap:clamp(1rem,2vw,1.8rem); align-items:stretch; }
	.panel { position:relative; overflow:hidden; border:1px solid rgba(94,190,216,.42); background:linear-gradient(145deg,rgba(14,35,46,.94),rgba(5,17,26,.96)); box-shadow:inset 0 0 32px rgba(64,178,205,.055); }
	.panel::before,.panel::after { position:absolute; z-index:1; width:20px; height:20px; border-color:var(--cyan); border-style:solid; content:''; pointer-events:none; }
	.panel::before { top:-1px; left:-1px; border-width:3px 0 0 3px; }.panel::after { right:-1px; bottom:-1px; border-width:0 3px 3px 0; }
	.transmission-panel { padding:clamp(1.25rem,2vw,2rem); }
	h2 { margin:0; color:#aeeaf5; font:700 clamp(1.05rem,1.45vw,1.45rem)/1.2 Arial,Helvetica,sans-serif; letter-spacing:-.025em; }
	.transmission-panel form { display:flex; flex-direction:column; gap:1rem; margin-top:1.05rem; }
	label { display:flex; flex-direction:column; gap:.42rem; color:#9bc7d2; font: .72rem ui-monospace,SFMono-Regular,Menlo,monospace; letter-spacing:.08em; }
	input,textarea { width:100%; border:1px solid rgba(99,170,192,.38); border-radius:5px; outline:none; background:rgba(145,196,210,.09); box-shadow:inset 0 1px 6px rgba(0,0,0,.2); color:#e8f6fa; font: .94rem/1.45 ui-monospace,SFMono-Regular,Menlo,monospace; transition:border-color .18s,box-shadow .18s; }
	input { min-height:48px; padding:.65rem .8rem; }textarea { min-height:125px; resize:vertical; padding:.75rem .8rem; }
	input::placeholder,textarea::placeholder { color:#829da8; }input:focus,textarea:focus { border-color:var(--cyan); box-shadow:0 0 0 2px rgba(101,230,251,.14); }
	.transmission-panel button { min-height:50px; margin-top:.1rem; border:1px solid rgba(101,230,251,.9); border-radius:4px; background:linear-gradient(100deg,#70e9fa,#49c9e2); color:#06141c; font:700 .91rem ui-monospace,SFMono-Regular,Menlo,monospace; letter-spacing:.07em; cursor:pointer; transition:filter .18s,box-shadow .18s; }
	.transmission-panel button:hover { filter:brightness(1.08); box-shadow:0 0 20px rgba(80,218,245,.22); }.transmission-panel button:focus-visible,.text-link:focus-visible,.social-links a:focus-visible { outline:2px solid #dcfbff; outline-offset:3px; }
	.form-status { display:flex; align-items:center; gap:.55rem; margin:1rem 0 0; color:#9cbec8; font-size:.66rem; }.form-status i,.page-baseline span { width:7px; height:7px; flex:0 0 auto; border-radius:50%; background:var(--cyan); box-shadow:0 0 12px var(--cyan); }
	.contact-side { display:grid; grid-template-rows:1fr 1.12fr 1.15fr; gap:1rem; }
	.info-panel,.location-panel { padding:clamp(1.15rem,1.7vw,1.6rem); }
	.panel-index { margin:0 0 .55rem; color:#76a9b8; font-size:.62rem; }
	.info-panel>p:not(.panel-index),.location-copy>p:not(.panel-index) { margin:.55rem 0 0; color:#d2e5eb; font: .86rem/1.55 ui-monospace,SFMono-Regular,Menlo,monospace; }
	.text-link { display:inline-flex; align-items:center; gap:.45rem; margin-top:.85rem; color:var(--cyan); font-size:.68rem; font-weight:700; text-decoration:none; }.text-link:hover { color:#effcff; }
	.social-links { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:.4rem .8rem; margin-top:.7rem; }
	.social-links a { display:flex; align-items:center; justify-content:space-between; gap:.5rem; padding:.42rem 0; border-bottom:1px solid rgba(107,171,192,.22); color:#d9edf2; font-size:.72rem; text-decoration:none; }.social-links a span { color:var(--cyan); }.social-links a:hover { color:var(--cyan); }
	.location-panel { display:flex; align-items:center; justify-content:space-between; gap:1rem; }.location-copy { min-width:0; }.location-copy h2 { white-space:nowrap; }
	.coordinate-card { position:relative; display:flex; width:min(42%,190px); min-width:135px; height:110px; flex-direction:column; justify-content:space-between; padding:.48rem; overflow:hidden; border:1px solid rgba(85,179,204,.38); background:linear-gradient(30deg,transparent 47%,rgba(82,184,208,.18) 48% 49%,transparent 50%),linear-gradient(145deg,transparent 42%,rgba(82,184,208,.15) 43% 44%,transparent 45%),repeating-linear-gradient(0deg,transparent 0 20px,rgba(82,184,208,.12) 21px 22px),repeating-linear-gradient(90deg,transparent 0 26px,rgba(82,184,208,.12) 27px 28px),rgba(10,33,44,.82); }
	.map-label,.coordinates { z-index:1; width:max-content; padding:.22rem .3rem; background:rgba(6,23,33,.86); color:#9edce8; font: .48rem ui-monospace,SFMono-Regular,Menlo,monospace; letter-spacing:.04em; }.coordinates { align-self:flex-end; text-align:right; }
	.map-node { position:absolute; top:50%; left:55%; width:11px; height:11px; border:1px solid #c9f8ff; border-radius:50%; background:var(--cyan); box-shadow:0 0 0 7px rgba(101,230,251,.14),0 0 21px var(--cyan); transform:translate(-50%,-50%); }
	.page-baseline { position:relative; z-index:1; display:flex; min-height:2.7rem; align-items:center; justify-content:center; gap:.6rem; padding:.5rem 1rem; border-top:1px solid rgba(90,174,198,.36); background:rgba(5,16,24,.88); color:#a1c6d0; font-size:.65rem; text-align:center; }.page-baseline b { color:var(--cyan); font-weight:400; }
	@media (max-width:900px) { .contact-shell { width:calc(100% - 3rem); }.contact-layout { grid-template-columns:1fr; }.contact-side { grid-template-columns:repeat(2,minmax(0,1fr)); grid-template-rows:auto auto; }.location-panel { grid-column:1/-1; min-height:145px; } }
	@media (max-width:560px) { .contact-shell { width:calc(100% - 1.5rem); padding-top:2rem; }.page-intro { margin-bottom:1.4rem; }.eyebrow { font-size:.59rem; }.subtitle { max-width:34rem; font-size:.62rem; }.contact-side { grid-template-columns:1fr; }.location-panel { grid-column:auto; }.transmission-panel,.info-panel,.location-panel { padding:1rem; }.location-copy h2 { white-space:normal; }.coordinate-card { min-width:118px; width:40%; }.page-baseline { flex-wrap:wrap; font-size:.49rem; line-height:1.55; } }
	@media (prefers-reduced-motion:reduce) { *,*::before,*::after { scroll-behavior:auto!important; transition-duration:.01ms!important; } }
</style>
