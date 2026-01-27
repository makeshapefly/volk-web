<script lang="ts">
	import { preventDefault } from 'svelte/legacy';

	import { login } from '$lib/stores/auth';

	async function handleLogin() {
		await login();
	}
</script>

<li class="d-none d-md-block ms-4">
  <a href="/" class="btn-one" onclick={preventDefault(login)}>
    Sign In
  </a>
</li>
