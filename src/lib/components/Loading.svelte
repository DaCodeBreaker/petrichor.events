<script lang="ts">
	import petrichorLogo from '$lib/assets/petrichor_logo.png';

	export let spinning: boolean;
</script>

{#if spinning}
	<div class="loading-screen" role="status" aria-label="Loading Petrichor">
		<div class="logo-wrap">
			<span class="logo-aura" aria-hidden="true"></span>
			<img src={petrichorLogo} alt="Petrichor" />
			<span class="loading-label">REWILDING THE SIGNAL</span>
		</div>
	</div>
{/if}

<style>
	.loading-screen {
		position: fixed;
		z-index: 1001;
		inset: 0;
		display: grid;
		place-items: center;
		background: radial-gradient(ellipse at center, rgba(15, 42, 52, .97), rgba(4, 10, 15, .985) 66%);
		animation: screen-in 180ms ease-out both;
	}
	.logo-wrap {
		position: relative;
		display: grid;
		justify-items: center;
		gap: 1.2rem;
		width: min(38vw, 220px);
		min-width: 150px;
		animation: logo-pulse 1.8s ease-in-out infinite;
	}
	.logo-wrap img {
		position: relative;
		z-index: 1;
		display: block;
		width: 100%;
		height: auto;
		object-fit: contain;
		filter: drop-shadow(0 0 12px rgba(112, 228, 255, .42)) drop-shadow(0 0 34px rgba(112, 228, 255, .2));
	}
	.logo-aura {
		position: absolute;
		inset: 10% -24%;
		border-radius: 50%;
		background: radial-gradient(ellipse, rgba(61, 190, 218, .2), transparent 68%);
		filter: blur(22px);
	}
	.loading-label {
		color: #8db7c2;
		font: 600 .62rem/1.2 ui-monospace, SFMono-Regular, Menlo, monospace;
		letter-spacing: .18em;
		text-align: center;
		text-shadow: 0 0 12px rgba(112, 228, 255, .3);
	}
	@keyframes screen-in { from { opacity: 0; } to { opacity: 1; } }
	@keyframes logo-pulse { 0%, 100% { transform: scale(.98); opacity: .86; } 50% { transform: scale(1); opacity: 1; } }
	@media (prefers-reduced-motion: reduce) { .logo-wrap { animation: none; } .loading-screen { animation: none; } }
</style>
