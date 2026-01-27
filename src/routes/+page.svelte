<script lang="ts">
	import { niceSelect } from "$lib/js/custom.js";
	import Model1 from "./../lib/Components/Model/Model1.svelte";
	import BackToTop from "./../lib/BackToTop.svelte";
	import ContactusSection from "$lib/Components/Section/ContactusSection.svelte";
	import LazyImageLoader from "./../lib/LazyImageLoader.svelte";
	import Preloader from "../lib/Preloader.svelte";
	import Header from "../lib/Header.svelte";
	import Footer from "../lib/Components/Footers/Footer.svelte";
	import LoginButton from "$lib/Components/Buttons/LoginButton.svelte";
	import { onMount } from "svelte";
	import HeroBanner3 from "$lib/Components/Banners/HeroBanner3.svelte";
	import { page } from "$app/state";
	import { goto } from "$app/navigation";

	interface Props {
		// Props
		data: any;
	}

	let { data }: Props = $props();

	let isPreloading = $state(true);

	onMount(() => {
		niceSelect();
		/*const params = new URL(window.location.href).searchParams;
		const error = params.get("error");
		console.log("client-side error param:", error);
		if (error === "access_denied") {
			goto("/access-denied")
		} */
	});
</script>

<div class="main-page-wrapper">
	<Preloader bind:isPreloading />
	{#if !isPreloading}
		<LazyImageLoader />
		<Header>
			<!-- @migration-task: migrate this slot by hand, `right-widget` is an invalid identifier -->
			<div slot="right-widget" class="right-widget ms-auto order-lg-3">
				<ul class="d-flex align-items-center style-none">
					<LoginButton />
				</ul>
			</div>
			<!--/.right-widget-->
		</Header>
		<HeroBanner3 />
		<ContactusSection data={data.form} />
		<Footer />
		<BackToTop />
	{/if}
</div>
