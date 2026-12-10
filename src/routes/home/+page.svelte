<script lang="ts">
    import HeroSection from '$lib/components/homepage/HeroSection.svelte';
    import AboutSection from '$lib/components/homepage/AboutSection.svelte';
    import EventSection from '$lib/components/homepage/event_section/EventSection.svelte';
    import Footer from '$lib/components/ui/Footer.svelte';
    import { access_token, loggedIn } from '$lib/stores';
    import { getContext, onMount, tick } from 'svelte';
	import { footerLinks } from '$lib/helper.js';

    export let data;
    const getData: Function = getContext('getData');

    async function scrollToHashTarget() {
        await tick();
        const id = window.location.hash.slice(1);
        const scroller = document.querySelector<HTMLElement>('.maincontent');
        const target = id ? document.getElementById(id) : null;
        if (!scroller || !target) return;

        requestAnimationFrame(() => {
            const targetTop = target.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
            scroller.style.scrollBehavior = 'auto';
            scroller.scrollTop = targetTop;
            requestAnimationFrame(() => scroller.style.removeProperty('scroll-behavior'));
        });
    }
    
    onMount(() => {
        if (!$loggedIn) {
            getData();
        }
        access_token.set(data.accessToken);
		scrollToHashTarget();
		window.addEventListener('hashchange', scrollToHashTarget);
		return () => window.removeEventListener('hashchange', scrollToHashTarget);
    });
</script>

<div class="maincontent">
    <section id="hero">
        <HeroSection />
    </section>
    
    <section id="about">
        <AboutSection />
    </section>

    <section id="events-and-footer">
        <EventSection />
        <div class="home-footer">
            <Footer title = 'Petrichor' links={footerLinks}/>
        </div>
    </section>
</div>

<style>
    * {
        user-select: none;
        -ms-user-select: none;
        -moz-user-select: none;
        -webkit-user-select: none;
    }

    .maincontent {
        height: calc(100svh - var(--site-header-height, 7.4rem));
        min-height: 500px;
        overflow-y: auto;
        overscroll-behavior-y: contain;
        scroll-snap-type: y proximity;
        scroll-behavior: smooth;
        background: #03060b;
    }

    .maincontent > section {
        min-height: 100%;
        width: 100%;
        scroll-snap-align: start; 
        display: flex;
        justify-content: center;
        align-items: center;
        position: relative;
        overflow: clip;
    }

    #events-and-footer {
        height: auto;
        min-height: 100%;
        align-items: stretch;
        flex-direction: column;
        justify-content: flex-start;
        overflow: visible;
    }

    .home-footer {
        background: #030812;
        border-top: 1px solid rgba(64, 190, 238, 0.24);
    }

    :global(.home-footer footer) {
        --footer-cyan: #65e6fb;
        background: radial-gradient(ellipse at 50% 35%, rgba(10, 74, 101, .3), transparent 45%), #030a10;
        border-color: rgba(64, 190, 238, 0.22);
        box-shadow: 0 -20px 80px rgba(0, 95, 160, 0.08);
    }

    :global(#about .about-shell) {
        --cyan: #61def3;
        --cyan-dim: #4b9aad;
        background: #060d12;
    }
    :global(#about .matrix-grid) {
        background-image: linear-gradient(rgba(82, 145, 166, .13) 1px, transparent 1px), linear-gradient(90deg, rgba(82, 145, 166, .13) 1px, transparent 1px);
    }

    @media (max-width: 560px) {
        .maincontent { min-height: 460px; }
    }
</style>
