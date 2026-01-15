<script>
	import { niceSelect } from '$lib/js/custom.js';
	import Model1 from './../lib/Components/Model/Model1.svelte';
	import BackToTop from './../lib/BackToTop.svelte';
	import ContactusSection from '$lib/Components/Section/ContactusSection.svelte';
	import LazyImageLoader from './../lib/LazyImageLoader.svelte';
	import Preloader from '../lib/Preloader.svelte';
	import Header from '../lib/Header.svelte';
	import Footer from '../lib/Components/Footers/Footer.svelte';
	import LoginButton from '$lib/Components/Buttons/LoginButton.svelte';
	import { onMount } from 'svelte';
	import HeroBanner3 from '$lib/Components/Banners/HeroBanner3.svelte';
	import { page } from '$app/stores';
	// Props
	let isPreloading = true;

	onMount(() => {
		niceSelect();
	});

	$: {
		const params = $page.url.searchParams;
		const error = params.get('error');
		const description = params.get('error_description');

		if (error) {
			console.log('Error:', error);
			console.log('Description:', description);
		}
	}
</script>

<div class="main-page-wrapper">
	<Preloader bind:isPreloading />
	{#if !isPreloading}
		<LazyImageLoader />
		<Header>
			<div slot="right-widget" class="right-widget ms-auto order-lg-3">
				<ul class="d-flex align-items-center style-none">
					<LoginButton />
				</ul>
			</div>
			<!--/.right-widget-->
		</Header>
		<HeroBanner3 />
		<ContactusSection />
		<Footer />
		<BackToTop />
		<Model1 />
	{/if}
</div>
