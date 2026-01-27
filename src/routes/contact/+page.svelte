<script>
	import Header from '$lib/Header.svelte';
	import Model1 from '../../lib/Components/Model/Model1.svelte';
	import BackToTop from '$lib/BackToTop.svelte';
	import LazyImageLoader from '$lib/LazyImageLoader.svelte';
	import Preloader from '$lib/Preloader.svelte';
	import Footer from '../../lib/Components/Footers/Footer.svelte';
	import InnerBanner from '../../lib/Components/Banners/InnerBanner.svelte';
	import ContactusSection from '../../lib/Components/Section/ContactusSection.svelte';

	// Props
	let isPreloading = $state(true);
</script>

<div class="main-page-wrapper">
	<Preloader bind:isPreloading />
	{#if !isPreloading}
		<LazyImageLoader />
		<Header>
			<!-- @migration-task: migrate this slot by hand, `right-widget` is an invalid identifier -->
	<div slot="right-widget" class="right-widget ms-auto order-lg-3">
				<ul class="d-flex align-items-center style-none">
					<li class="d-none d-md-block">
						<a href="/dashboard/employer-dashboard-submit-job" class="job-post-btn tran3s"
							>Post Job</a
						>
					</li>
					<li>
						<a href="#!" class="login-btn-one" data-bs-toggle="modal" data-bs-target="#loginModal"
							>Login</a
						>
					</li>
					<li class="d-none d-md-block ms-4">
						<a href="/candidates-v1" class="btn-one">Hire Top Talents</a>
					</li>
				</ul>
			</div>
			<!--/.right-widget-->
		</Header>
		<InnerBanner />
		<ContactusSection />
		<Footer />
		<BackToTop />
		<Model1 />
	{/if}
</div>
