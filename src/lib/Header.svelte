<!-- @migration-task Error while migrating Svelte code: This migration would change the name of a slot (right-widget to right_widget) making the component unusable -->
<script>
	import { onMount } from 'svelte';
	let isSticky = false;
	// Props
	//export let isCategoryShow = true;
	export let addonClasses = 'menu-overlay menu-style-one sticky-menu';
	export let navbarClasses = 'navbar-expand-lg p0 ms-lg-5 ms-3 order-lg-2';
	export let topHeaderClasses = 'd-flex align-items-center';
	onMount(() => {
		const handleScroll = () => (isSticky = window.scrollY >= 100);
		// Add scroll event listener
		window.addEventListener('scroll', handleScroll);

		// Clean up
		return () => {
			window.removeEventListener('scroll', handleScroll);
		};
	});
</script>

<header class={`theme-main-menu ${addonClasses} ${isSticky ? 'fixed' : ''}`}>
	<div class="inner-content position-relative">
		<div class="top-header">
			<div class={topHeaderClasses}>
				<slot name="logo">
					<div class="logo order-lg-0">
						<a href="/index" class="d-flex align-items-center">
							<img src="/assets/images/logo/logo_01.png" alt="" />
						</a>
					</div>
				</slot>
				<!-- logo -->
				<slot name="right-widget"></slot>
				<!--/.right-widget-->
				<slot name="navbar">
					<nav class="navbar {navbarClasses}">
						<button
							class="navbar-toggler d-block d-lg-none"
							type="button"
							data-bs-toggle="collapse"
							data-bs-target="#navbarNav"
							aria-controls="navbarNav"
							aria-expanded="false"
							aria-label="Toggle navigation"
						>
							<span></span>
						</button>
						<div class="collapse navbar-collapse" id="navbarNav">
							<ul class="navbar-nav align-items-lg-center">
								<li class="d-block d-lg-none">
									<slot name="sidebarLogo">
										<div class="logo">
											<a href="/index" class="d-block"
												><img src="/assets/images/logo/logo_01.png" alt="" width="100" /></a
											>
										</div>
									</slot>
								</li>
								<slot name="sidebar-btn">
									<li class="d-md-none">
										<a href="/dashboard/employer-dashboard-submit-job" class="job-post-btn tran3s"
											>Post Job</a
										>
									</li>
									<li class="d-md-none">
										<a href="/candidates-v1" class="btn-one w-100">Hire Top Talents</a>
									</li>
								</slot>
							</ul>
						</div>
					</nav>
				</slot>
			</div>
		</div>
		<!--/.top-header-->
	</div>
	<!-- /.inner-content -->
</header>
<!-- /.theme-main-menu -->
