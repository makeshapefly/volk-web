<script lang="ts">
	import { preventDefault } from 'svelte/legacy';

	import { logout } from '$lib/stores/auth';

	async function handleLogout() {
		await logout();
	}
</script>

<a
	href="#!"
	class="d-flex w-100 align-items-center logout-btn"
	onclick={preventDefault(handleLogout)}
>
	<img
		src="/assets/images/lazy.svg"
		data-src="/assets/images/dashboard/icon/icon_9.svg"
		alt=""
		class="lazy-img"
	/>
	<span>Logout</span>
</a>
