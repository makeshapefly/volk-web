<script lang="ts">
	import "$lib/fonts/gordita/stylesheet.css";
	import "bootstrap/dist/css/bootstrap.min.css";
	import "$lib/fonts/bootstrap-icons-1.10.2/font.css";
	import "$lib/css/style.css";
	import "$lib/css/responsive.css";
	import { onMount } from "svelte";
	import { getToken, initializeAuth } from "$lib/stores/auth";
	import { isLoggedIn } from "$lib/stores/auth";
	import { get } from "svelte/store";
	import { goto } from "$app/navigation";
	import { browser } from '$app/environment';
	interface Props {
		children?: import('svelte').Snippet;
	}

	let { children }: Props = $props();

	onMount(async () => {
		if (browser) {
			const { default: Jq } = await import('jquery');
			window.$ = Jq;
			window.jQuery = Jq;
			await import('bootstrap/dist/js/bootstrap.bundle.min.js');
		}
	});

	onMount(async () => {
		await initializeAuth();

		const loggedIn = get(isLoggedIn);
		console.log("isLoggedIn2:", loggedIn);

		const url = new URL(window.location.href);
		console.log(url);

		// Get all search params
		const params = url.searchParams;

		// Example: get a specific param
		const error = params.get("error");
		console.log(error);
		const code = params.get("code");

		if (loggedIn) {
			//const token = await getToken();
			goto("/dashboard/employer-dashboard-index");
		} else {
			if (error === "access_denied") {
				goto("/access-denied");
			} else {
				goto("/");
				//goto('/job-grid-v2')
			}
		}
	});
</script>

{@render children?.()}
