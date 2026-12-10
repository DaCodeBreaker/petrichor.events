<script lang="ts">
	export let eventName = 'Event';
	export let imageUrl: string;
	export let number = '01';
	export let active = false;
</script>

<div class:active class="event-card">
	<div class="image-wrapper">
		<img src={imageUrl} alt="" class="card-image" draggable="false" />
	</div>
	<div class="card-meta">
		<span class="card-number">{number} / PETRICHOR '26</span>
		<span class="card-open" aria-hidden="true">↗</span>
	</div>
	<p class="card-title">{eventName}</p>
	<div class="card-scan" aria-hidden="true"></div>
</div>

<style>
	.event-card {
		position: relative;
		display: flex;
		width: 100%;
		height: 100%;
		min-height: 0;
		flex-direction: column;
		padding: 11px;
		box-sizing: border-box;
		overflow: hidden;
		border: 1px solid rgba(114, 215, 247, 0.44);
		border-radius: 10px;
		background: linear-gradient(145deg, rgba(5, 20, 33, 0.96), rgba(1, 6, 12, 0.98));
		box-shadow: 0 20px 70px rgba(0, 0, 0, 0.48), inset 0 0 34px rgba(22, 125, 176, 0.1);
		transition: border-color 350ms ease, box-shadow 350ms ease;
	}
	.event-card.active {
		border-color: rgba(108, 233, 255, 0.92);
		box-shadow: 0 0 0 1px rgba(43, 187, 234, 0.14), 0 24px 80px rgba(0, 95, 160, 0.24), inset 0 0 44px rgba(28, 155, 204, 0.13);
	}
	.image-wrapper { position: relative; flex: 1; min-height: 0; overflow: hidden; border-radius: 5px; background: #040b13; }
	.image-wrapper::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(2, 9, 17, 0.02) 28%, rgba(2, 9, 17, 0.72) 100%); }
	.card-image { display: block; width: 100%; height: 100%; object-fit: cover; opacity: 0.84; filter: saturate(0.82) contrast(1.06); transition: transform 700ms cubic-bezier(0.2, 0.7, 0.2, 1), opacity 350ms ease; }
	.event-card.active .card-image { opacity: 1; }
	.card-meta { position: absolute; z-index: 1; top: 24px; left: 25px; right: 25px; display: flex; align-items: center; justify-content: space-between; color: #b7d7e2; font: 0.58rem/1.3 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0.13em; }
	.card-number { display: none; }
	.card-open { display: grid; place-items: center; width: 30px; height: 30px; border: 1px solid rgba(171, 230, 247, 0.3); border-radius: 50%; color: #8de9ff; font-size: 1rem; }
	.card-title { position: absolute; z-index: 1; left: 25px; bottom: 26px; margin: 0; color: #f1fbff; font-family: var(--ofont, Georgia, serif); font-size: clamp(1.6rem, 3vw, 2.65rem); font-weight: 500; letter-spacing: 0.015em; text-shadow: 0 2px 20px rgba(0, 0, 0, 0.68); }
	.card-scan { position: absolute; z-index: 2; top: 0; left: 0; width: 100%; height: 1px; background: linear-gradient(90deg, transparent, rgba(126, 231, 255, 0.7), transparent); opacity: 0.65; transform: translateY(-2px); transition: transform 500ms ease; }
	.event-card.active .card-scan { transform: translateY(320px); }
	.event-card:not(.active) .card-meta, .event-card:not(.active) .card-title { opacity: 0; }
	@media (hover: hover) {
		.event-card:hover .card-image { transform: scale(1.035); }
	}
	@media (max-width: 560px) {
		.event-card { padding: 8px; border-radius: 8px; }
		.card-meta { top: 18px; left: 18px; right: 18px; font-size: 0.52rem; }
		.card-title { left: 18px; bottom: 18px; font-size: 1.8rem; }
	}
	@media (prefers-reduced-motion: reduce) { .card-image, .card-scan { transition: none; } }
</style>
