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
					<dl class="contact-facts">
						<div><dt>Email:</dt><dd><a href="mailto:contact@petrichor.iitpkd.ac.in">contact@petrichor.iitpkd.ac.in</a></dd></div>
						<div><dt>Phone:</dt><dd><a href="tel:+914923226300">+91 4923 226 300</a></dd></div>
						<div><dt>Support:</dt><dd><a href="mailto:support@petrichor.iitpkd.ac.in">support@petrichor.iitpkd.ac.in</a></dd></div>
					</dl>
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
						<svg class="map-routes" viewBox="0 0 240 130" preserveAspectRatio="none" aria-hidden="true">
							<path d="M-15 30H63L90 9H147L166 29H258M-18 94 38 94 59 76 116 76 134 58 181 58 208 34 255 34M23 145 59 111 95 111 118 91 153 91 182 114 248 114M28 -10V51L52 68V103L82 129M101 -10V31L123 48V79L147 98V140M193 -8V39L174 57V92L195 113V145" />
							<path class="main-route" d="M-8 119 45 83 88 83 119 53 162 53 201 21 248 21" />
							<circle cx="151" cy="67" r="24" /><circle cx="151" cy="67" r="39" />
						</svg>
						<span class="map-label">IIT PALAKKAD CAMPUS</span><span class="map-node"></span><span class="coordinates">10.824° N<br />76.643° E</span>
					</div>
					<nav class="social-links campus-social-links" aria-label="Petrichor social channels">
						{#each socialChannels as link}<a href={link.url} target="_blank" rel="noreferrer">{link.linkText}<span aria-hidden="true">↗</span></a>{/each}
					</nav>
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
	.contact-shell { position:relative; z-index:1; width:min(1460px,calc(100% - 8vw)); flex:1; align-self:center; padding:clamp(1.1rem,2.2vw,2rem) 0 1.1rem; }
	.page-intro { margin-bottom:clamp(.9rem,1.5vw,1.35rem); }
	.eyebrow,.subtitle,.panel-index,.form-status,.page-baseline,.text-link,.social-links { font-family:ui-monospace,SFMono-Regular,Menlo,monospace; letter-spacing:.08em; }
	.eyebrow { margin:0 0 .45rem; color:#9ec6d1; font-size:clamp(.68rem,.9vw,.86rem); }
	h1 { margin:0; color:#8cecff; font:800 clamp(2.7rem,5vw,4.7rem)/.98 Arial,Helvetica,sans-serif; letter-spacing:-.055em; text-shadow:0 0 24px rgba(76,216,244,.17); }
	.subtitle { margin:.45rem 0 0; color:#a7cbd4; font-size:clamp(.62rem,.95vw,.82rem); line-height:1.45; }
	.subtitle span { padding:0 .45rem; color:var(--cyan); }
	.contact-layout { display:grid; grid-template-columns:minmax(0,1.02fr) minmax(0,1fr); gap:clamp(.65rem,1.1vw,1rem); align-items:start; }
	.panel { position:relative; overflow:hidden; border:1px solid rgba(94,190,216,.42); background:linear-gradient(145deg,rgba(14,35,46,.94),rgba(5,17,26,.96)); box-shadow:inset 0 0 32px rgba(64,178,205,.055); }
	.panel::before,.panel::after { position:absolute; z-index:1; width:20px; height:20px; border-color:var(--cyan); border-style:solid; content:''; pointer-events:none; }
	.panel::before { top:-1px; left:-1px; border-width:3px 0 0 3px; }.panel::after { right:-1px; bottom:-1px; border-width:0 3px 3px 0; }
	.transmission-panel { padding:clamp(.85rem,1.2vw,1.15rem); }
	h2 { margin:0; color:#aeeaf5; font:700 clamp(1.05rem,1.45vw,1.45rem)/1.2 Arial,Helvetica,sans-serif; letter-spacing:-.025em; }
	.transmission-panel form { display:flex; flex-direction:column; gap:.62rem; margin-top:.7rem; }
	label { display:flex; flex-direction:column; gap:.42rem; color:#9bc7d2; font: .72rem ui-monospace,SFMono-Regular,Menlo,monospace; letter-spacing:.08em; }
	input,textarea { width:100%; border:1px solid rgba(99,170,192,.38); border-radius:5px; outline:none; background:rgba(145,196,210,.09); box-shadow:inset 0 1px 6px rgba(0,0,0,.2); color:#e8f6fa; font: .94rem/1.45 ui-monospace,SFMono-Regular,Menlo,monospace; transition:border-color .18s,box-shadow .18s; }
	input { min-height:41px; padding:.48rem .7rem; }textarea { min-height:78px; resize:vertical; padding:.55rem .7rem; }
	input::placeholder,textarea::placeholder { color:#829da8; }input:focus,textarea:focus { border-color:var(--cyan); box-shadow:0 0 0 2px rgba(101,230,251,.14); }
	.transmission-panel button { min-height:42px; margin-top:.05rem; border:1px solid rgba(101,230,251,.9); border-radius:4px; background:linear-gradient(100deg,#70e9fa,#49c9e2); color:#06141c; font:700 .78rem ui-monospace,SFMono-Regular,Menlo,monospace; letter-spacing:.07em; cursor:pointer; transition:filter .18s,box-shadow .18s; }
	.transmission-panel button:hover { filter:brightness(1.08); box-shadow:0 0 20px rgba(80,218,245,.22); }.transmission-panel button:focus-visible,.text-link:focus-visible,.social-links a:focus-visible { outline:2px solid #dcfbff; outline-offset:3px; }
	.form-status { display:flex; align-items:center; gap:.5rem; margin:.65rem 0 0; color:#9cbec8; font-size:.59rem; }.form-status i,.page-baseline span { width:7px; height:7px; flex:0 0 auto; border-radius:50%; background:var(--cyan); box-shadow:0 0 12px var(--cyan); }
	.contact-side { display:grid; grid-template-rows:auto; align-content:start; gap:.65rem; }
	.info-panel,.location-panel { padding:clamp(.8rem,1.1vw,1rem); }
	.panel-index { margin:0 0 .35rem; color:#76a9b8; font-size:.54rem; }
	.contact-facts { display:grid; gap:.25rem; margin:.48rem 0 0; }
	.contact-facts>div { display:grid; grid-template-columns:minmax(105px,max-content) minmax(0,1fr); align-items:baseline; gap:.45rem; color:#d2e5eb; font: .68rem/1.35 ui-monospace,SFMono-Regular,Menlo,monospace; }
	.contact-facts dt { color:#8ebdca; }.contact-facts dd { min-width:0; margin:0; overflow-wrap:anywhere; }.contact-facts a { color:#e3f4f8; text-decoration:none; }.contact-facts a:hover { color:var(--cyan); }
	.text-link { display:inline-flex; align-items:center; gap:.4rem; margin-top:.5rem; color:var(--cyan); font-size:.58rem; font-weight:700; text-decoration:none; }.text-link:hover { color:#effcff; }
	.social-links { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:.22rem .75rem; margin:.35rem 0 0; }
	.social-links a { display:flex; align-items:center; justify-content:space-between; gap:.4rem; padding:.24rem 0; border-bottom:1px solid rgba(107,171,192,.22); color:#d9edf2; font-size:.62rem; text-decoration:none; }.social-links a span { color:var(--cyan); }.social-links a:hover { color:var(--cyan); }
	.campus-social-links { flex:1 1 100%; display:flex; flex-wrap:wrap; gap:.2rem .7rem; margin:.2rem 0 0; }.campus-social-links a { justify-content:flex-start; gap:.25rem; padding:0; border:0; font-size:.5rem; }
	.location-panel { display:flex; flex-wrap:wrap; align-items:center; gap:.4rem 1rem; }.location-copy { min-width:0; flex:1 1 190px; }.location-copy h2 { white-space:nowrap; }.location-copy>p:not(.panel-index) { margin:.28rem 0 0; color:#d2e5eb; font: .72rem/1.4 ui-monospace,SFMono-Regular,Menlo,monospace; }
	.coordinate-card { position:relative; display:flex; min-width:135px; height:82px; flex:0 1 180px; flex-direction:column; justify-content:space-between; padding:.38rem; overflow:hidden; border:1px solid rgba(85,179,204,.48); background-color:rgba(10,33,44,.82); background-image:repeating-linear-gradient(0deg,transparent 0 20px,rgba(82,184,208,.11) 21px 22px),repeating-linear-gradient(90deg,transparent 0 26px,rgba(82,184,208,.11) 27px 28px); }
	.map-routes { position:absolute; inset:0; width:100%; height:100%; fill:none; stroke:rgba(105,197,220,.31); stroke-width:1.1; }.map-routes circle { stroke:rgba(97,225,246,.42); stroke-dasharray:2 3; }.map-routes .main-route { stroke:rgba(93,222,246,.62); stroke-width:2; }
	.map-label,.coordinates { z-index:1; width:max-content; max-width:100%; padding:.2rem .27rem; background:rgba(6,23,33,.88); color:#9edce8; font: .44rem ui-monospace,SFMono-Regular,Menlo,monospace; letter-spacing:.035em; }.coordinates { align-self:flex-end; text-align:right; }
	.map-node { position:absolute; top:52%; left:63%; z-index:1; width:8px; height:8px; border:1px solid #c9f8ff; border-radius:50%; background:var(--cyan); box-shadow:0 0 0 6px rgba(101,230,251,.14),0 0 16px var(--cyan); transform:translate(-50%,-50%); }
	.page-baseline { position:relative; z-index:1; display:flex; min-height:2rem; align-items:center; justify-content:center; gap:.55rem; padding:.38rem 1rem; border-top:1px solid rgba(90,174,198,.36); background:rgba(5,16,24,.88); color:#a1c6d0; font-size:.56rem; text-align:center; }.page-baseline b { color:var(--cyan); font-weight:400; }
	@media (max-width:900px) { .contact-shell { width:calc(100% - 3rem); }.contact-layout { grid-template-columns:1fr; }.contact-side { grid-template-columns:repeat(2,minmax(0,1fr)); grid-template-rows:auto auto; }.location-panel { grid-column:1/-1; min-height:145px; } }
	@media (max-width:560px) { .contact-shell { width:calc(100% - 1.5rem); padding-top:1.25rem; }.page-intro { margin-bottom:1rem; }.eyebrow { font-size:.55rem; }.subtitle { max-width:34rem; font-size:.57rem; }.contact-side { grid-template-columns:1fr; }.location-panel { grid-column:auto; }.transmission-panel,.info-panel,.location-panel { padding:.8rem; }.location-copy h2 { white-space:normal; }.coordinate-card { min-width:110px; flex-basis:115px; }.contact-facts>div { grid-template-columns:minmax(90px,max-content) minmax(0,1fr); font-size:.62rem; }.page-baseline { flex-wrap:wrap; font-size:.46rem; line-height:1.5; } }
	@media (prefers-reduced-motion:reduce) { *,*::before,*::after { scroll-behavior:auto!important; transition-duration:.01ms!important; } }
</style>
