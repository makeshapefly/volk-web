<script>
	import '$lib/fonts/gordita/stylesheet.css';
	import 'bootstrap/dist/css/bootstrap.min.css';
	import '$lib/fonts/bootstrap-icons-1.10.2/font.css';
	import '$lib/css/style.css';
	import '$lib/css/responsive.css';
	import { browser } from '$app/environment';
	import { onMount } from 'svelte';
	import { getToken, initializeAuth } from '$lib/stores/auth';
	import { isLoggedIn } from '$lib/stores/auth';
	import { get } from 'svelte/store';
	import { goto } from '$app/navigation';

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
		console.log('isLoggedIn2:', loggedIn);
		if (loggedIn) {
			const token = await getToken();
			console.log(token)
			goto('/dashboard/employer-dashboard-index')
		} else {
			goto('/')
		}
	});
</script>

<slot></slot>
