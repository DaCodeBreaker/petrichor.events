<script lang="ts">
	import placeholder from '$lib/assets/CoreTeam/placeholder.png';
	import canopyArtwork from '$lib/assets/HomePage/nature-canopy.png';
	import Parv from '$lib/assets/CoreTeam/Fest_Coordinator_Parv_Patel.jpg';
	import Emmanuel from '$lib/assets/CoreTeam/Emmanuel_Johnson_Assistant_Fest_Coordinator.jpg';
	import Aaron from '$lib/assets/CoreTeam/Aaron-Assistant Fest Coordinator.jpg';
	import Dev from '$lib/assets/CoreTeam/Technical_Head_Dev_Mittal.jpg';
	import Shravani from '$lib/assets/CoreTeam/Technical _Head Shravani Devanand Mudkanna.jpg';
	import Abhijith from '$lib/assets/CoreTeam/Abhijith_HospitalityHead.jpg';
	import Rizwan from '$lib/assets/CoreTeam/Hospitality-Head-Rizwan.jpg';
	import Karan from '$lib/assets/CoreTeam/Media_Head_Karan.jpg';
	import Ashvand from '$lib/assets/CoreTeam/Media_Head_Ashvand.jpg';
	import Simeon from '$lib/assets/CoreTeam/webdev-head-simeon.jpg';
	import Aditya from '$lib/assets/CoreTeam/Informals_Head_Aditya.jpg';
	import Jeeva from '$lib/assets/CoreTeam/Pro-show and Guest lecture head Jeeva Jayaprakash_.jpg';
	import Nimesh from '$lib/assets/CoreTeam/Marketing_head_Nimesh_Garg.jpg';
	import Mathew from '$lib/assets/CoreTeam/Mathew_Marketing_Head.jpg';
	import Prisha from '$lib/assets/CoreTeam/Prisha_Finance_Head.jpg';
	import Akshat from '$lib/assets/CoreTeam/Cultural Head_Akshat.jpg';
	import Keerthana from '$lib/assets/CoreTeam/Keerthana - Cultural head.jpg';
	import Mandar from '$lib/assets/CoreTeam/Mandar Patil Hackathon and Tech Summit Head.jpg';
	import Hemanth from '$lib/assets/CoreTeam/Hemanth_Kashyap_Gundamaraju_Workshop_Head.jpg';
	import Tarun from '$lib/assets/CoreTeam/Social media head _ Tarun.jpg';
	import Bavitej from '$lib/assets/CoreTeam/Cinematography head-bavi.jpg';
	import Jatin from '$lib/assets/CoreTeam/Jatin - Decoration Head.jpg';
	import Abhirami from '$lib/assets/Organisers/ABHIRAMI R IYER.jpg';
	import Pavitra from '$lib/assets/Organisers/Pavitra.jpg';
	import Parthiv from '$lib/assets/Organisers/PARTHIV P.jpg';

	type Category = 'coordinators' | 'technical' | 'creative' | 'hospitality' | 'media' | 'web' | 'informals' | 'pro_show' | 'sponsorship' | 'finance' | 'cultural' | 'hackathon' | 'workshop' | 'social_media' | 'cinematography' | 'decoration';
	type Member = { name: string; img?: string };
	type Team = { title: string; category: Category; members: Member[] };
	type Filter = { id: 'all' | Category; label: string };

	const filters: Filter[] = [
		{ id: 'all', label: 'all_crew/' },
		{ id: 'coordinators', label: 'coordinators/' },
		{ id: 'technical', label: 'technical/' },
		{ id: 'creative', label: 'creative/' },
		{ id: 'hospitality', label: 'hospitality/' },
		{ id: 'media', label: 'media_publicity/' },
		{ id: 'web', label: 'web_dev/' },
		{ id: 'informals', label: 'informals/' },
		{ id: 'pro_show', label: 'pro_show/' },
		{ id: 'sponsorship', label: 'sponsorship/' },
		{ id: 'finance', label: 'finance/' },
		{ id: 'cultural', label: 'cultural/' },
		{ id: 'hackathon', label: 'hackathon/' },
		{ id: 'workshop', label: 'workshops/' },
		{ id: 'social_media', label: 'social_media/' },
		{ id: 'cinematography', label: 'cinematography/' },
		{ id: 'decoration', label: 'decoration/' }
	];

	const teams: Team[] = [
		{ title: 'Fest Coordinator', category: 'coordinators', members: [{ name: 'Parv Patel', img: Parv }] },
		{ title: 'Assistant Coordinators', category: 'coordinators', members: [{ name: 'Emmanuel Johnson', img: Emmanuel }, { name: 'Aaron C Abraham', img: Aaron }] },
		{ title: 'Technical Heads', category: 'technical', members: [{ name: 'Dev Mittal', img: Dev }, { name: 'Shravani Devanand Mudkanna', img: Shravani }] },
		{ title: 'Creative Heads', category: 'creative', members: [{ name: 'Abhirami R Iyer', img: Abhirami }, { name: 'Pavitra R', img: Pavitra }] },
		{ title: 'Hospitality Heads', category: 'hospitality', members: [{ name: 'Abhijith Sureshbabu', img: Abhijith }, { name: 'Rizwan Muhamed Mehaboob', img: Rizwan }] },
		{ title: 'Media and Publicity Heads', category: 'media', members: [{ name: 'Karan Pareth Sreekumar', img: Karan }, { name: 'Ashvand Sathyajith M', img: Ashvand }] },
		{ title: 'Web Dev Head', category: 'web', members: [{ name: 'Simeon K', img: Simeon }] },
		{ title: 'Informals Head', category: 'informals', members: [{ name: 'Aditya Anand Mishra', img: Aditya }] },
		{ title: 'Pro Show Head', category: 'pro_show', members: [{ name: 'Jeeva Jayaprakash', img: Jeeva }] },
		{ title: 'Sponsorship Heads', category: 'sponsorship', members: [{ name: 'Nimesh Garg', img: Nimesh }, { name: 'Mathew Joy Poothokaren', img: Mathew }, { name: 'Parthiv P', img: Parthiv }] },
		{ title: 'Finance Head', category: 'finance', members: [{ name: 'Prisha Italiya', img: Prisha }] },
		{ title: 'Cultural Heads', category: 'cultural', members: [{ name: 'Akshat Nair', img: Akshat }, { name: 'Keerthana Kandarpi', img: Keerthana }] },
		{ title: 'Hackathon & Tech Summit Head', category: 'hackathon', members: [{ name: 'Mandar Ashish Patil', img: Mandar }] },
		{ title: 'Workshop Head', category: 'workshop', members: [{ name: 'Gundamaraju Hemanth Kashyap', img: Hemanth }] },
		{ title: 'Social Media Head', category: 'social_media', members: [{ name: 'Surisetti Tarun', img: Tarun }] },
		{ title: 'Cinematography Head', category: 'cinematography', members: [{ name: 'Ethalapaka Bavitej', img: Bavitej }] },
		{ title: 'Decoration Head', category: 'decoration', members: [{ name: 'Jatin Vimal', img: Jatin }] }
	];

	let selectedFilter: Filter['id'] = 'all';
	$: visibleTeams = teams.filter((team) => selectedFilter === 'all' || team.category === selectedFilter);
	$: memberCount = teams.reduce((total, team) => total + team.members.length, 0);
</script>

<main class="team-page">
	<div class="team-grid-bg" aria-hidden="true"></div>
	<img class="team-canopy" src={canopyArtwork} alt="" aria-hidden="true" />
	<div class="team-shell">
		<header class="team-intro">
			<p class="eyebrow">04 // ARCHITECTURE // PEOPLE</p>
			<h1>OUR TEAM <span>// THE PEOPLE BEHIND PETRICHOR</span></h1>
			<p class="intro-copy">The thinkers, organisers, and creators behind Petrichor '26, IIT Palakkad.</p>
		</header>

		<div class="team-browser">
			<aside class="team-sidebar" aria-label="Filter team members">
				<nav class="team-filters">
					{#each filters as filter}
						<button
							class:active={selectedFilter === filter.id}
							aria-pressed={selectedFilter === filter.id}
							type="button"
							on:click={() => (selectedFilter = filter.id)}
						>
							<span aria-hidden="true">›</span> {filter.label}
						</button>
					{/each}
				</nav>
				<div class="team-status">
					<p>STATUS: SYNCHRONIZED</p>
					<p>[ TOTAL // {memberCount} MEMBERS ]</p>
				</div>
			</aside>

				<div class="team-groups" aria-live="polite">
					{#each visibleTeams as team}
						<section class="team-group" aria-label={team.title}>
							<header class="group-heading">
								<h2>{team.title}</h2>
								<span>[ {String(team.members.length).padStart(2, '0')} MEMBERS ]</span>
							</header>
							<div class="member-grid">
								{#each team.members as person, index (`${person.name}-${team.title}`)}
									<article class="member-card">
										<div class="portrait-frame">
											<img src={person.img || placeholder} alt={`Portrait of ${person.name}`} loading={index < 4 ? 'eager' : 'lazy'} />
										</div>
										<div class="member-details">
											<h3>{person.name}</h3>
										</div>
										<span class="card-corner card-corner-top" aria-hidden="true"></span>
										<span class="card-corner card-corner-bottom" aria-hidden="true"></span>
									</article>
								{/each}
							</div>
						</section>
					{/each}
				</div>
		</div>
	</div>
</main>

<style>
	.team-page {
		--team-cyan: #63e5f7;
		position: relative;
		isolation: isolate;
		min-height: calc(100vh - var(--site-header-height, 7rem));
		margin: -2rem -1rem 0;
		overflow: hidden;
		background: radial-gradient(ellipse at 82% 12%, rgba(18, 75, 91, .2), transparent 40%), #050b10;
		color: #ecf7fa;
	}
	.team-grid-bg {
		position: absolute;
		z-index: 0;
		inset: 0;
		background-image: linear-gradient(rgba(94, 160, 179, .12) 1px, transparent 1px), linear-gradient(90deg, rgba(94, 160, 179, .12) 1px, transparent 1px);
		background-size: 68px 68px;
		mask-image: linear-gradient(180deg, #000 0%, #000 82%, transparent 100%);
	}
	.team-canopy { position: absolute; z-index: 0; top: 0; left: 0; width: 100%; max-height: 20rem; object-fit: cover; object-position: top; opacity: .2; mix-blend-mode: screen; pointer-events: none; }
	.team-shell { position: relative; z-index: 1; width: min(1640px, calc(100% - 8vw)); margin: 0 auto; padding: clamp(2.3rem, 4vw, 4rem) 0 3.5rem; }
	.team-intro { margin: 0 0 clamp(2rem, 4vw, 3.4rem); }
	.eyebrow,.team-status,.team-filters button { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
	.eyebrow { margin: 0 0 .9rem; color: #8faab5; font-size: clamp(.68rem, .95vw, .9rem); letter-spacing: .08em; }
	.team-intro h1 { margin: 0; color: #f1f8fa; font: 700 clamp(2rem, 4.1vw, 4.2rem)/1.08 Arial, Helvetica, sans-serif; letter-spacing: -.04em; }
	.team-intro h1 span { color: #cdebf1; font-weight: 500; }
	.intro-copy { margin: .7rem 0 0; color: #9db3bb; font-size: clamp(.95rem, 1.25vw, 1.2rem); line-height: 1.5; }
	.team-browser { display: grid; grid-template-columns: 190px minmax(0, 1fr); align-items: start; gap: clamp(1.4rem, 2.6vw, 2.6rem); }
	.team-sidebar { position: sticky; top: calc(var(--site-header-height, 7rem) + 1rem); }
	.team-filters { display: grid; max-height: calc(100svh - 12rem); gap: .24rem; overflow-y: auto; scrollbar-color: rgba(99, 229, 247, .45) transparent; scrollbar-width: thin; }
	.team-filters button { width: 100%; min-height: 38px; padding: .55rem .65rem; border: 1px solid transparent; background: transparent; color: #d5e3e8; font-size: .8rem; text-align: left; white-space: nowrap; cursor: pointer; transition: background .18s, border-color .18s, color .18s; }
	.team-filters button span { margin-right: .28rem; color: var(--team-cyan); font-size: 1.35rem; line-height: .7; }
	.team-filters button:hover,.team-filters button.active { border-color: rgba(99, 229, 247, .85); background: rgba(27, 65, 77, .58); color: #f4fcfe; }
	.team-filters button:focus-visible { outline: 2px solid #dcfbff; outline-offset: 3px; }
	.team-status { margin-top: 1.4rem; padding-top: .8rem; border-top: 1px solid rgba(111, 170, 185, .4); color: #8faab5; font-size: .65rem; line-height: 1.5; letter-spacing: .035em; }
	.team-status p { margin: .2rem 0; }
	.team-groups { min-width: 0; }
	.team-group + .team-group { margin-top: 1.8rem; padding-top: 1.2rem; border-top: 1px solid rgba(111, 170, 185, .28); }
	.group-heading { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; margin-bottom: .85rem; }
	.group-heading h2 { margin: 0; color: #dff5fa; font: 600 clamp(1.05rem, 1.5vw, 1.4rem)/1.3 Arial, Helvetica, sans-serif; letter-spacing: .01em; }
	.group-heading span { flex: 0 0 auto; color: #7898a4; font: .58rem ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: .05em; }
	.member-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1rem; }
	.member-card { position: relative; display: flex; min-width: 0; flex-direction: column; padding: 1rem; border: 1px solid rgba(85, 165, 187, .48); background: linear-gradient(150deg, rgba(15, 37, 47, .94), rgba(6, 18, 26, .96)); box-shadow: inset 0 0 25px rgba(66, 178, 202, .045); }
	.portrait-frame { width: 100%; aspect-ratio: .92; overflow: hidden; border: 1px solid rgba(94, 181, 202, .58); border-radius: 12px; background: #0b1a22; }
	.portrait-frame img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: center 28%; }
	.member-details { padding-top: .8rem; }
	.member-details h3 { margin: 0; color: #f0f7f9; font: 700 clamp(.86rem, 1.05vw, 1.08rem)/1.3 Arial, Helvetica, sans-serif; text-transform: uppercase; overflow-wrap: anywhere; }
	.card-corner { position: absolute; width: 14px; height: 14px; border-color: var(--team-cyan); border-style: solid; pointer-events: none; }
	.card-corner-top { top: -1px; left: -1px; border-width: 2px 0 0 2px; }
	.card-corner-bottom { right: -1px; bottom: -1px; border-width: 0 2px 2px 0; }
	@media (max-width: 1280px) { .member-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
	@media (max-width: 980px) { .team-browser { grid-template-columns: 1fr; gap: 1.3rem; }.team-sidebar { position: static; }.team-filters { display: flex; max-height: none; gap: .4rem; overflow-x: auto; padding: .1rem .1rem .5rem; }.team-filters button { width: auto; flex: 0 0 auto; }.team-status { margin-top: .4rem; }.member-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
	@media (max-width: 680px) { .team-shell { width: calc(100% - 2rem); padding-top: 2rem; }.team-intro { margin-bottom: 1.6rem; }.team-intro h1 { font-size: clamp(1.8rem, 7vw, 2.7rem); }.member-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .7rem; }.member-card { padding: .65rem; }.member-details { padding-top: .6rem; }.member-details h3 { font-size: .78rem; }.group-heading h2 { font-size: 1rem; } }
	@media (max-width: 390px) { .member-grid { grid-template-columns: 1fr; }.team-filters button { min-height: 38px; padding: .55rem .6rem; font-size: .82rem; } }
	@media (prefers-reduced-motion: reduce) { *, *::before, *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; } }
</style>
