<script lang="ts">
	import type { Link } from '../../types';
	import Icon from 'svelte-awesome/components/Icon.svelte';
	import { facebookSquare, twitterSquare, envelopeSquare, instagram, linkedinSquare } from 'svelte-awesome/icons';

	export let title: string;
	export let links: Array<Link> = [];

	const socialIcons: Record<string, any> = {
		Facebook: facebookSquare,
		Twitter: twitterSquare,
		Instagram: instagram,
		Contact: envelopeSquare,
		LinkedIn: linkedinSquare,
		Linkedin: linkedinSquare,
		Email: envelopeSquare
	};

	function getIconForLink(linkText: string) {
		return socialIcons[linkText] || null;
	}

	function displayName(linkText: string) {
		if (linkText === 'Linkedin') return 'LinkedIn';
		if (linkText === 'Youtube') return 'YouTube';
		return linkText;
	}

	function endpoint(url: string) {
		return url.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\?.*$/, '');
	}
</script>

<footer class="signal-footer">
	<div class="footer-grid" aria-hidden="true"></div>
	<div class="footer-cross cross-left" aria-hidden="true">+</div>
	<div class="footer-cross cross-right" aria-hidden="true">+</div>
	<div class="footer-cross cross-left cross-bottom" aria-hidden="true">+</div>
	<div class="footer-cross cross-right cross-bottom" aria-hidden="true">+</div>

	<div class="footer-topline" aria-hidden="true"><span></span></div>

	<div class="footer-radar" aria-hidden="true"><span></span><i></i></div>

	<div class="footer-content">
		<header class="footer-brand">
			<h2><span>{title}</span> <b>'26</b></h2>
			<p><i></i> CONNECT TO THE FREQUENCY <b>//</b> IIT PALAKKAD <i></i></p>
		</header>

		<nav class="channel-grid" aria-label="Petrichor contact channels">
			{#each links as link}
				<a class="channel-card" href={link.url} aria-label={link.linkText} target="_blank" rel="noreferrer">
					<div class="channel-heading">
						<span class="channel-icon" aria-hidden="true">
							{#if link.linkIcon || getIconForLink(link.linkText)}
								<Icon data={link.linkIcon || getIconForLink(link.linkText)} scale={1.8} />
							{/if}
						</span>
						<strong>{displayName(link.linkText)}</strong>
						<span class="channel-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
						<span class="channel-corners" aria-hidden="true">[ ]</span>
					</div>
					<div class="channel-detail"><span>› {endpoint(link.url)}</span><small>[ TRACE ]</small></div>
				</a>
			{/each}
		</nav>

		<div class="transmit" aria-hidden="true">[ TRANSMIT ]</div>
		<div class="coordinate-axis" aria-hidden="true">
			<span>IIT PALAKKAD // ORIGIN NODE</span><i><b></b></i><span>SIGNAL CHANNELS // ONLINE</span>
		</div>
	</div>

	<div class="footer-baseline">PETRICHOR '26 <b>//</b> IIT PALAKKAD <b>//</b> SIGNAL CHANNELS <b>//</b> ALL SYSTEM COMMUNICATORS ONLINE</div>
</footer>

<style>
	.signal-footer {
		--footer-cyan: #65e6fb;
		position: relative;
		isolation: isolate;
		display: flex;
		width: 100%;
		min-height: 620px;
		flex-direction: column;
		align-items: center;
		justify-content: space-between;
		overflow: hidden;
		border-top: 1px solid rgba(92, 205, 233, 0.38);
		background: radial-gradient(ellipse at 50% 35%, rgba(10, 74, 101, 0.3), transparent 45%), #030a10;
		color: #e8f6fa;
	}
	.footer-grid { position: absolute; z-index: -1; inset: 0; opacity: 0.54; background-image: linear-gradient(rgba(74, 158, 184, 0.095) 1px, transparent 1px), linear-gradient(90deg, rgba(74, 158, 184, 0.095) 1px, transparent 1px); background-size: 64px 64px; mask-image: linear-gradient(180deg, #000, transparent 95%); }
	.footer-cross { position: absolute; top: 2rem; color: var(--footer-cyan); font: 1.35rem/1 ui-monospace, monospace; opacity: 0.7; }
	.cross-left { left: 3.3vw; }.cross-right { right: 3.3vw; }
	.footer-cross.cross-bottom { top: auto; bottom: 3.3rem; }
	.footer-topline { position: absolute; top: 4rem; right: 4vw; left: 4vw; z-index: 1; height: 1px; background: linear-gradient(90deg, transparent, rgba(93, 184, 211, 0.4) 4%, rgba(93, 184, 211, 0.4) 43%, transparent 48%, transparent 52%, rgba(93, 184, 211, 0.4) 57%, rgba(93, 184, 211, 0.4) 96%, transparent); }
	.footer-topline span { position: absolute; top: 50%; left: 50%; width: 1.9rem; aspect-ratio: 1; border: 1px solid rgba(101, 230, 251, 0.78); border-radius: 50%; background: radial-gradient(circle, var(--footer-cyan) 0 4px, rgba(10, 37, 49, 0.95) 5px 100%); box-shadow: 0 0 20px rgba(88, 222, 249, 0.42); transform: translate(-50%, -50%); }
	.footer-topline span::before, .footer-topline span::after { position: absolute; top: 50%; width: 1.6rem; height: 1px; background: rgba(101, 230, 251, 0.68); content: ''; }
	.footer-topline span::before { right: 100%; }.footer-topline span::after { left: 100%; }
	.footer-radar { position: absolute; top: -7.5rem; left: 50%; z-index: -1; width: 23rem; aspect-ratio: 1; border: 1px solid rgba(91, 210, 240, 0.18); border-radius: 50%; transform: translateX(-50%); background: repeating-radial-gradient(circle, transparent 0 2.25rem, rgba(71, 171, 204, 0.11) 2.3rem 2.35rem); }
	.footer-radar::before, .footer-radar::after { position: absolute; inset: 2.5rem; border: 1px dashed rgba(100, 215, 245, 0.22); border-radius: 50%; content: ''; }
	.footer-radar::after { inset: 5.3rem; border-style: solid; opacity: 0.6; }
	.footer-radar span { position: absolute; top: 50%; left: 50%; width: 34px; aspect-ratio: 1; border: 1px solid rgba(117, 232, 255, 0.8); border-radius: 50%; box-shadow: 0 0 22px rgba(88, 222, 249, 0.42), inset 0 0 14px rgba(88, 222, 249, 0.35); transform: translate(-50%, -50%); }
	.footer-radar i { position: absolute; top: 50%; left: 50%; width: 8px; aspect-ratio: 1; border-radius: 50%; background: var(--footer-cyan); box-shadow: 0 0 18px var(--footer-cyan); transform: translate(-50%, -50%); }
	.footer-content { display: flex; width: min(1500px, calc(100% - 7vw)); flex: 1; flex-direction: column; justify-content: center; padding: 4.2rem 0 1.8rem; }
	.footer-brand { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; margin: 0 0 clamp(1.6rem, 3.5vh, 2.7rem); text-align: center; }
	.footer-brand h2 { margin: 0; color: #eafaff; font: 800 clamp(2.75rem, 6.1vw, 5.4rem)/0.95 Arial, Helvetica, sans-serif; letter-spacing: -0.065em; text-shadow: 0 0 25px rgba(90, 223, 250, 0.2); text-transform: uppercase; }
	.footer-brand h2 span, .footer-brand h2 b { font: inherit; }
	.footer-brand h2 b { display: inline-block; padding: 0 0.08em; color: var(--footer-cyan); text-shadow: 0 0 25px rgba(90, 223, 250, 0.54); }
	.footer-brand p { display: flex; align-items: center; gap: 0.75rem; margin: 0.65rem 0 0; color: #8ab4c0; font: 500 clamp(0.62rem, 0.86vw, 0.75rem)/1.5 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0.12em; }
	.footer-brand p b { color: #527e8d; font-weight: 400; }
	.channel-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 0.8rem; }
	.channel-card { position: relative; display: flex; min-width: 0; min-height: 100px; flex-direction: column; justify-content: space-between; padding: 0.75rem 0.75rem 0.62rem; border: 1px solid rgba(86, 196, 223, 0.52); border-radius: 4px; background: linear-gradient(145deg, rgba(20, 51, 67, 0.92), rgba(5, 19, 29, 0.9)); box-shadow: inset 0 0 26px rgba(53, 186, 217, 0.07), 0 0 14px rgba(36, 138, 166, 0.06); color: #edfaff; text-decoration: none; transition: border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease, background 180ms ease; }
	.channel-card::before, .channel-card::after { position: absolute; width: 10px; height: 10px; border-color: var(--footer-cyan); border-style: solid; content: ''; opacity: 0.85; }
	.channel-card::before { top: -1px; left: -1px; border-width: 2px 0 0 2px; }.channel-card::after { right: -1px; bottom: -1px; border-width: 0 2px 2px 0; }
	.channel-card:hover { z-index: 1; transform: translateY(-3px); border-color: var(--footer-cyan); background: linear-gradient(145deg, rgba(25, 69, 88, 0.98), rgba(6, 24, 37, 0.96)); box-shadow: 0 0 22px rgba(69, 212, 243, 0.18), inset 0 0 28px rgba(53, 186, 217, 0.1); }
	.channel-heading { display: flex; min-width: 0; align-items: center; gap: 0.55rem; padding-bottom: 0.65rem; border-bottom: 1px solid rgba(118, 193, 213, 0.29); }
	.channel-icon { display: grid; width: 2.2rem; height: 2.2rem; flex: 0 0 2.2rem; place-items: center; color: var(--footer-cyan); filter: drop-shadow(0 0 7px rgba(86, 226, 255, 0.42)); }
	.channel-heading strong { min-width: 0; color: #f4fbfd; font: 500 clamp(0.86rem, 1.15vw, 1.08rem)/1.1 Arial, sans-serif; white-space: nowrap; }
	.channel-wave { display: flex; height: 1.3rem; flex: 1; align-items: center; justify-content: flex-end; gap: 2px; opacity: 0.52; }
	.channel-wave i { width: 2px; height: 30%; background: #71d9ef; }.channel-wave i:nth-child(2), .channel-wave i:nth-child(4) { height: 65%; }.channel-wave i:nth-child(3) { height: 100%; }
	.channel-corners { color: #8cc5d4; font: 0.62rem ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0.08em; }
	.channel-detail { display: flex; min-width: 0; align-items: center; justify-content: space-between; gap: 0.5rem; padding-top: 0.5rem; color: #d4e6eb; font: 0.6rem ui-monospace, SFMono-Regular, Menlo, monospace; }
	.channel-detail > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.channel-detail small { flex: 0 0 auto; color: #81a7b4; font-size: 0.52rem; }
	.transmit { align-self: flex-end; margin-top: 0.55rem; color: #85a9b5; font: 0.54rem ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0.12em; }
	.coordinate-axis { display: grid; width: calc(100vw - 8vw); grid-template-columns: 1fr minmax(4rem, 6rem) 1fr; align-items: center; gap: 1rem; margin: 1.5rem 0 0 50%; color: #8fb6c2; font: 0.56rem ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0.08em; transform: translateX(-50%); }
	.coordinate-axis span:last-child { text-align: left; }.coordinate-axis span:first-child { text-align: right; }
	.coordinate-axis i { position: relative; display: grid; height: 2px; place-items: center; background: linear-gradient(90deg, transparent, var(--footer-cyan), transparent); }
	.coordinate-axis i::before, .coordinate-axis i::after { position: absolute; width: 8px; height: 14px; border: 1px solid var(--footer-cyan); content: ''; }.coordinate-axis i::before { left: 0; }.coordinate-axis i::after { right: 0; }
	.coordinate-axis b { z-index: 1; width: 23px; aspect-ratio: 1; border: 1px solid var(--footer-cyan); border-radius: 50%; background: #09202b; box-shadow: 0 0 14px rgba(78, 220, 248, 0.46); }
	.footer-baseline { width: 100%; padding: 0.7rem 1rem; border-top: 1px solid rgba(83, 174, 198, 0.36); background: rgba(6, 18, 27, 0.88); color: #9ac5d0; font: 0.58rem ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0.08em; text-align: center; }
	.footer-baseline b { margin: 0 0.5rem; color: var(--footer-cyan); font-weight: 400; }
	@media (max-width: 1050px) { .channel-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }.footer-content { width: calc(100% - 3rem); } }
	@media (max-width: 680px) {
		.signal-footer { min-height: 580px; }
		.footer-topline { top: 3.2rem; }
		.footer-content { width: calc(100% - 2rem); padding: 4rem 0 1.5rem; }
		.footer-brand h2 { font-size: clamp(2.35rem, 10vw, 3.6rem); }
		.footer-brand p { gap: 0.4rem; font-size: 0.58rem; letter-spacing: 0.06em; }
		.footer-brand p i { width: 4px; height: 4px; }
		.channel-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.65rem; }
		.channel-card { min-height: 98px; padding: 0.65rem; }
		.channel-heading { gap: 0.35rem; }.channel-icon { width: 1.7rem; height: 1.7rem; flex-basis: 1.7rem; }.channel-heading strong { font-size: 0.95rem; }.channel-corners, .channel-wave { display: none; }
		.channel-detail { font-size: 0.55rem; }.coordinate-axis { grid-template-columns: 1fr 3rem 1fr; gap: 0.4rem; margin-top: 1.5rem; font-size: 0.48rem; letter-spacing: 0.035em; }.coordinate-axis b { width: 16px; }
		.coordinate-axis { width: calc(100vw - 2rem); gap: 0.4rem; }
		.footer-baseline { overflow: hidden; font-size: 0.48rem; letter-spacing: 0.03em; white-space: nowrap; }
	}
</style>
