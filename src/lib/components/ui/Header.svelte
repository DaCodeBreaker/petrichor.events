<script lang="ts">
	import { getContext, onMount } from 'svelte';
	import { page } from '$app/stores';
	import { invalidate, loggedIn } from '$lib/stores';
	import type { HeaderLink } from '../../types';
	import Icon from 'svelte-awesome/components/Icon.svelte';
	import ellipsisV from 'svelte-awesome/icons/ellipsisV';
	import userO from 'svelte-awesome/icons/userO';
	import canopyArtwork from '$lib/assets/HomePage/nature-canopy.png';
	import { fade } from 'svelte/transition';
	import { afterNavigate } from '$app/navigation';

	export let title: string;
	export let links: Array<HeaderLink> = [];

	let showMenu: boolean = false;
	let popupMenuPosition: { top: number; right: number } = { top: 0, right: 10 };
	let headerElement: HTMLElement;
	let activeHomeSection: 'home' | 'about' | 'events' = 'home';
	$: currentPath = normalizePath($page.url.pathname);
	$: isHomeRoute = currentPath === '/home';
	$: if (isHomeRoute && $page.url.hash) activeHomeSection = sectionFromHash($page.url.hash);
	$: activeStates = links.map((link) => {
		const [targetPath, targetHash = ''] = link.url.split('#');
		const normalizedTarget = normalizePath(targetPath || '/');
		if (normalizedTarget === '/home') {
			return isHomeRoute && activeHomeSection === sectionFromHash(targetHash);
		}
		return currentPath === normalizedTarget;
	});

	function normalizePath(path: string) {
		return path.replace(/\/+$/, '') || '/';
	}

	function sectionFromHash(hash: string): 'home' | 'about' | 'events' {
		if (hash.includes('about')) return 'about';
		if (hash.includes('events')) return 'events';
		return 'home';
	}

	function updateActiveHomeSection() {
		if (!isHomeRoute) return;
		const scroller = document.querySelector<HTMLElement>('.maincontent');
		if (!scroller) return;
		const focusY = scroller.getBoundingClientRect().top + Math.min(180, scroller.clientHeight * 0.38);
		const sections = [
			{ id: 'hero', key: 'home' as const },
			{ id: 'about', key: 'about' as const },
			{ id: 'events-and-footer', key: 'events' as const }
		];
		const activeSection = sections.find(({ id }) => {
			const section = document.getElementById(id);
			if (!section) return false;
			const bounds = section.getBoundingClientRect();
			return bounds.top <= focusY && bounds.bottom > focusY;
		});
		if (activeSection) activeHomeSection = activeSection.key;
	}

	function toggleMenu() {
		showMenu = !showMenu;
		updatePopupMenuPosition();
	}

	function handleScroll() {
		if (showMenu) {
			showMenu = false;
			updatePopupMenuPosition();
		}
	}

	function handleClickOutside(event: MouseEvent) {
		const menuButton = document.querySelector('.menu-icon');
		const popupMenu = document.querySelector('.popup-menu');
		if (
			showMenu &&
			!popupMenu?.contains(event.target as Node) &&
			!menuButton?.contains(event.target as Node)
		) {
			showMenu = false;
			updatePopupMenuPosition();
		}
	}

	function updatePopupMenuPosition() {
		const menuButton = document.querySelector('.menu-icon');
		if (menuButton) {
			const rect = menuButton.getBoundingClientRect();
			popupMenuPosition = { top: rect.bottom + 5, right: window.innerWidth - rect.right };
		}
	}

	onMount(() => {
		const scroller = document.querySelector<HTMLElement>('.maincontent');
		scroller?.addEventListener('scroll', updateActiveHomeSection, { passive: true });
		requestAnimationFrame(updateActiveHomeSection);
		const syncHeaderHeight = () => {
			if (headerElement) {
				document.documentElement.style.setProperty(
					'--site-header-height',
					`${headerElement.getBoundingClientRect().height}px`
				);
			}
		};
		const headerObserver = new ResizeObserver(syncHeaderHeight);
		if (headerElement) headerObserver.observe(headerElement);
		syncHeaderHeight();
		window.addEventListener('scroll', handleScroll);
		document.addEventListener('click', handleClickOutside);
		return () => {
			headerObserver.disconnect();
			scroller?.removeEventListener('scroll', updateActiveHomeSection);
			document.documentElement.style.removeProperty('--site-header-height');
			window.removeEventListener('scroll', handleScroll);
			document.removeEventListener('click', handleClickOutside);
		};
	});

	afterNavigate(() => requestAnimationFrame(updateActiveHomeSection));

	$: {
		if (showMenu) {
			updatePopupMenuPosition();
		}
	}

	const displayPopUp: Function = getContext('displayPopUp');
</script>

{#if links.length > 0}
	<header bind:this={headerElement} class:home-route={isHomeRoute}>
		<div class="map_info">
			<span class="notice-label">FIELD NOTICE</span>
			<span>For accommodation, please fill this form:</span> <a
				href="https://forms.gle/7WDJMbCwVXSMAWcV9"
				style="text-decoration: underline;">Link</a
			>
			<span class="notice-divider">//</span>
			<span>Issues have been fixed; registration is open.</span>
		</div>
		<div class="actual_nav">
			<a class="brand" href="/home/#hero" aria-label="Petrichor '26, IIT Palakkad home">
				<span class="brand-sigil" aria-hidden="true"><img src="/favicon.png" alt="" /></span>
				<span class="brand-copy">
					<span class="brand-line"><span class="title atmos">पेट्रिचोर</span><b>// PETRICHOR '26</b></span>
					<span class="brand-campus"><i></i> IIT PALAKKAD</span>
				</span>
			</a>
			<nav class="menu">
				{#each links as link, index}
					<div>
						<a
							class="links"
							class:active={activeStates[index]}
							href={link.url}
							aria-label={link.linkText}
							aria-current={activeStates[index] ? 'page' : undefined}
							on:mouseenter={() => {
								link.show = true;
							}}
							on:click={() => {
								if (link.linkText == 'Workshop') {
									// displayPopUp(
									// "Message",
									// `${link.linkText} Details will be released soon.`,
									// 5000,
									// ()=>{}
									// )
								} else if (link.url === '#') {
									displayPopUp('Message', 'Coming Soon', 5000, () => {});
								}
							}}
							on:mouseleave={() => {
								setTimeout(() => {
									link.show = false;
								}, 3000);
							}}><span class="nav-title">{link.linkText}</span></a
						>
						{#if link.show}
							<div class="child_links" transition:fade>
								{#each link.childLinks as otherLink}
									<a href={otherLink.url} aria-label={otherLink.linkText}>{otherLink.linkText}</a>
								{/each}
							</div>
						{/if}
					</div>
				{/each}
			</nav>
			<a
				class="account"
				href={$invalidate || !$loggedIn ? `/login/?to=${$page.url.pathname}` : '/profile'}
				aria-label={$invalidate || !$loggedIn ? 'Sign in' : 'Profile'}
			>
				<Icon data={userO} scale={1.5} />
			</a>
			<div class="system-status"><span></span><div><b>SYS_STATUS: REWILDED</b><small>// 10.824° N, 76.643° E</small></div><img class="status-vine" src={canopyArtwork} alt="" aria-hidden="true" /></div>
			<button class="menu-icon" on:click={toggleMenu} aria-label="Toggle menu">
				<Icon data={ellipsisV} scale={1.6} />
			</button>
		</div>
	</header>

	<div
		class="popup-menu {showMenu ? 'show' : 'hide'}"
		style={`top: ${popupMenuPosition.top}px; right: ${popupMenuPosition.right}px;`}
	>
		<nav class="popup-nav">
				{#each links as link, index}
				<a href={link.url} class:active={activeStates[index]} aria-label={link.linkText} aria-current={activeStates[index] ? 'page' : undefined} on:click={() => (showMenu = false)}
					><span>{link.linkText}</span></a
				>
				{#each link.childLinks as otherLink}
					<a href={otherLink.url} aria-label={otherLink.linkText}>{otherLink.linkText}</a>
				{/each}
			{/each}
		</nav>
	</div>
{:else}
	<header bind:this={headerElement}>
		<div class="title">{title}</div>
	</header>
{/if}

<style>
	:global(:root) { --header-ink: #070f15; --header-line: rgba(103, 171, 190, 0.25); --header-cyan: #66dff2; }
	.actual_nav { display: flex; align-items: stretch; width: 100%; min-height: 4.25rem; padding: 0 1.6rem; box-sizing: border-box; background: rgba(5, 13, 19, 0.97); }
	.map_info { display: flex; justify-content: center; align-items: center; flex-wrap: wrap; gap: 0.35rem 0.65rem; min-height: 1.75rem; padding: 0.28rem 1rem; box-sizing: border-box; border-bottom: 1px solid var(--header-line); background: #09151d; color: #91a7b2; text-align: center; font: 500 0.63rem/1.35 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0.035em; }
	.map_info a { color: var(--header-cyan); text-decoration: none !important; }
	.notice-label { color: var(--header-cyan); letter-spacing: 0.1em; }
	.notice-divider { color: #476c7b; }
	header { position: sticky; top: 0; z-index: 1000; display: flex; flex-direction: column; align-items: stretch; width: 100%; box-sizing: border-box; border-bottom: 1px solid var(--header-line); background: rgba(5, 13, 19, 0.96); box-shadow: 0 8px 26px rgba(0, 0, 0, 0.22); backdrop-filter: blur(14px); }
	header.home-route { --header-cyan: #66dff2; --header-line: rgba(103, 171, 190, .3); border-bottom-color: rgba(88, 167, 191, .42); background: rgba(5, 13, 19, .96); box-shadow: 0 8px 26px rgba(0, 0, 0, .28); }
	header.home-route .actual_nav { background: rgba(5, 13, 19, .97); }
	header.home-route .map_info { background: #09151d; }
	header.home-route .system-status { position: relative; min-height: 2.8rem; margin: .45rem .6rem .45rem .2rem; padding: 0 .8rem 0 .65rem; border: 1px solid rgba(96, 171, 192, .34); border-radius: 5px; background: rgba(11, 30, 39, .7); }
	.status-vine { position: absolute; top: -.8rem; right: -.5rem; width: 3.4rem; height: 1.8rem; object-fit: cover; object-position: right top; opacity: .7; pointer-events: none; }
	header::after { content: ''; position: absolute; bottom: -1px; left: 1.6rem; right: 1.6rem; height: 1px; background: linear-gradient(90deg, transparent, rgba(101, 219, 239, 0.32), transparent); pointer-events: none; }
	.brand { display: flex; flex: 0 0 23%; align-items: center; gap: 0.72rem; min-width: 185px; color: #e9f4f7; text-decoration: none; }
	.brand-sigil { display: grid; width: 2.25rem; height: 2.25rem; place-items: center; overflow: hidden; }
	.brand-sigil img { width: 2rem; height: 2rem; object-fit: contain; filter: grayscale(0.75) sepia(0.35) hue-rotate(145deg) saturate(1.4); }
	.brand-copy { display: flex; flex-direction: column; gap: 0.2rem; min-width: 0; }
	.brand-line { display: flex; align-items: baseline; gap: 0.2rem; white-space: nowrap; }
	.title { display: inline-block; min-width: 0; color: #e7f3f6; font: 750 0.84rem/1 Arial, Helvetica, sans-serif; letter-spacing: 0.01em; }
	.brand-line b { color: #e7f3f6; font: 700 0.83rem/1 Arial, Helvetica, sans-serif; white-space: nowrap; }
	.brand-campus { display: flex; align-items: center; gap: 0.4rem; color: #8099a5; font: 0.57rem/1.2 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0.12em; }
	.brand-campus i, .system-status > span { width: 6px; height: 6px; border-radius: 50%; background: var(--header-cyan); box-shadow: 0 0 9px rgba(102, 223, 242, 0.7); }
	.menu { display: flex; flex: 1 1 auto; align-items: stretch; justify-content: center; min-width: 0; padding: 0; }
	.menu > div { position: relative; display: flex; align-items: stretch; }
	.menu a { position: relative; display: flex; flex-direction: row; align-items: center; justify-content: center; min-width: 4.5rem; gap: 0.32rem; padding: 0 0.72rem; border-bottom: 2px solid transparent; color: #93a6b0; font: 500 clamp(0.59rem, 0.75vw, 0.72rem)/1 Arial, Helvetica, sans-serif; letter-spacing: 0.045em; text-align: left; text-decoration: none; text-transform: uppercase; white-space: nowrap; transition: color 180ms ease, background 180ms ease, border-color 180ms ease; }
	.menu a:hover, .menu a.active { color: var(--header-cyan); background: rgba(70, 188, 211, 0.07); border-bottom-color: var(--header-cyan); }
	.menu a.active { font-weight: 700; }
	.menu a:focus-visible, .account:focus-visible, .menu-icon:focus-visible, .popup-nav a:focus-visible { outline: 2px solid var(--header-cyan); outline-offset: -3px; }
	.child_links { position: absolute; top: 100%; left: 0; display: flex; min-width: 10rem; flex-direction: column; border: 1px solid var(--header-line); background: #09151d; box-shadow: 0 12px 28px rgba(0, 0, 0, 0.4); }
	.child_links a { min-height: 2.5rem; justify-content: flex-start; padding: 0 0.8rem; border-bottom: 1px solid rgba(103, 171, 190, 0.13); font-size: 0.7rem !important; }
	.account { display: grid; flex: 0 0 3rem; place-items: center; align-self: center; height: 2.75rem; margin-left: 0.4rem; border: 1px solid var(--header-line); border-radius: 4px; color: #b6d2dc; transition: border-color 160ms ease, color 160ms ease, background 160ms ease; }
	.account:hover { border-color: var(--header-cyan); color: var(--header-cyan); background: rgba(70, 188, 211, 0.08); }
	.system-status { display: flex; flex: 0 0 auto; align-items: center; gap: 0.55rem; padding-left: 0.85rem; color: #8ba0ac; }
	.system-status > span { width: 5px; height: 5px; }
	.system-status div { display: flex; flex-direction: column; gap: 0.24rem; }
	.system-status b, .system-status small { font: 0.57rem/1.1 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0.05em; white-space: nowrap; }
	.system-status b { color: #96aab5; font-weight: 400; }.system-status small { color: #69808b; }
	.menu-icon { display: none; align-items: center; justify-content: center; margin-left: 0.5rem; padding: 0.5rem; border: 1px solid var(--header-line); background: transparent; color: #b9d0d8; cursor: pointer; }
	.popup-menu { position: fixed; z-index: 1001; display: flex; max-height: 0; overflow: hidden; padding: 0; border: 1px solid transparent; background: #08141c; box-shadow: 0 12px 28px rgba(0, 0, 0, 0.4); transition: max-height 220ms ease, padding 220ms ease, border-color 220ms ease; }
	.popup-menu.show { max-height: 80vh; padding: 0.35rem; border-color: var(--header-line); }
	.popup-menu.hide { max-height: 0; padding: 0; }
	.popup-nav { display: flex; min-width: 13rem; flex-direction: column; align-items: stretch; }
	.popup-nav a { position: relative; display: flex; width: 100%; padding: 0.8rem 0.65rem; color: #a6b9c2; font: 600 0.78rem/1.2 Arial, Helvetica, sans-serif; text-align: left; text-decoration: none; text-transform: uppercase; }
	.popup-nav a:not(:last-child) { border-bottom: 1px solid var(--header-line); }
	.popup-nav a:hover, .popup-nav a.active { color: var(--header-cyan); background: rgba(70, 188, 211, 0.07); }
	@media (max-width: 1180px) {
		.actual_nav { padding: 0 1rem; }.brand { flex-basis: 20%; min-width: 160px; gap: 0.4rem; }.brand-sigil { width: 1.9rem; height: 1.9rem; }.brand-sigil img { width: 1.8rem; height: 1.8rem; }
		.menu a { min-width: auto; padding: 0 0.42rem; font-size: 0.58rem; }.system-status { padding-left: 0.45rem; }.system-status b, .system-status small { font-size: 0.5rem; }
	}
	@media (max-width: 850px) {
		.actual_nav { min-height: 4rem; justify-content: space-between; }.brand { flex: 1 1 auto; }.menu { display: none; }.menu-icon { display: flex; }.account { flex-basis: 2.65rem; height: 2.6rem; margin-left: auto; }.system-status { display: none; }
	}
	@media (max-width: 480px) {
		.map_info { gap: 0.15rem 0.4rem; font-size: 0.52rem; }.notice-label, .notice-divider { display: none; }.actual_nav { padding: 0 0.75rem; }.brand { min-width: 0; }.brand-line { gap: 0.16rem; }.title { min-width: 0; font-size: 0.73rem; }.brand-line b { font-size: 0.7rem; }.brand-campus { font-size: 0.51rem; }
	}
</style>
