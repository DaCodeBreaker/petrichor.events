<script>
    
    import Globe from '$lib/assets/globe.svg';
</script>
<div class="strip">
    <div class="strip1">
        <!-- svelte-ignore a11y-missing-attribute -->
        <div class="banner"><img src={Globe} style="filter: invert();width: 20px;" /></div>
        <div class="banner">&nbsp;PETRICHOR</div>
    </div>
    <div class="strip1">
        <!-- svelte-ignore a11y-missing-attribute -->
        <div class="banner"><img src={Globe} style="filter: invert();width: 20px;" /></div>
        <div class="banner">&nbsp;PETRICHOR</div>
    </div>
    <div class="strip1">
        <!-- svelte-ignore a11y-missing-attribute -->
        <div class="banner"><img src={Globe} style="filter: invert();width: 20px;" /></div>
        <div class="banner">&nbsp;PETRICHOR</div>
    </div>
    <div class="strip1">
        <!-- svelte-ignore a11y-missing-attribute -->
        <div class="banner"><img src={Globe} style="filter: invert();width: 20px;" /></div>
        <div class="banner">&nbsp;PETRICHOR</div>
    </div>
    <div class="strip1">
        <!-- svelte-ignore a11y-missing-attribute -->
        <div class="banner"><img src={Globe} style="filter: invert();width: 20px;" /></div>
        <div class="banner">&nbsp;PETRICHOR</div>
    </div>
    <div class="strip1">
        <!-- svelte-ignore a11y-missing-attribute -->
        <div class="banner"><img src={Globe} style="filter: invert();width: 20px;" /></div>
        <div class="banner">&nbsp;PETRICHOR</div>
    </div>

</div>

<style>
    
    .strip {
		display: flex;
		align-items: center;
		overflow-x: hidden;
		width: 100%;
		margin: 1rem 0 0;
		border-top: 1px solid rgba(89, 204, 239, 0.22);
		border-bottom: 1px solid rgba(89, 204, 239, 0.22);
		padding: 11px 0;
		background: rgba(3, 15, 25, 0.58);
		color: #779baa;
		font: 0.62rem/1 ui-monospace, SFMono-Regular, Menlo, monospace;
		letter-spacing: 0.18em;
	}
	.strip1 {
		display: flex;
		justify-content: center;
		min-width: max(20%, 170px);

		/* Apply animation to this element */
		-moz-animation: example1 5s linear infinite;
		-webkit-animation: example1 5s linear infinite;
		animation: example1 5s linear infinite;
	}
	@media (prefers-reduced-motion: reduce) { .strip1 { animation: none; } }

	.banner {
		display: inline-block;
	}

    /* Move it (define the animation) */
	@-moz-keyframes example1 {
		0% {
			-moz-transform: translateX(0%);
		}
		100% {
			-moz-transform: translateX(-100%);
		}
	}
	@-webkit-keyframes example1 {
		0% {
			-webkit-transform: translateX(0%);
		}
		100% {
			-webkit-transform: translateX(-100%);
		}
	}
	@keyframes example1 {
		0% {
			-moz-transform: translateX(0%); /* Firefox bug fix */
			-webkit-transform: translateX(0%); /* Firefox bug fix */
			transform: translateX(0%);
		}
		100% {
			-moz-transform: translateX(-100%); /* Firefox bug fix */
			-webkit-transform: translateX(-100%); /* Firefox bug fix */
			transform: translateX(-100%);
		}
	}

</style>
