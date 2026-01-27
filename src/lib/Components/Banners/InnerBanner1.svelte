<!-- @migration-task Error while migrating Svelte code: This migration would change the name of a slot (title-two to title_two) making the component unusable -->
<script>
	import ContactusSection from "../Section/ContactusSection.svelte";
</script>
<div class="inner-banner-one position-relative">
	<div class="container">
		<div class="position-relative">
			<slot name="row">
				<div class="row">
					<slot name="title-two">
						<div class="col-xl-6 m-auto text-center">
							<div class="title-two">
								<h2 class="text-white">Get Started</h2>
							</div>
							<p class="text-lg text-white mt-30 lg-mt-20 mb-35 lg-mb-20">
								Try Volk right away for Free.
							</p>
						</div>
					</slot>
				</div>
				<div class="position-relative">
					<div class="row">
						<div class="col-xl-9 col-lg-8 m-auto">
							<div class="job-search-one position-relative">
								<form action="/job-grid-v1">
									<div class="row">
										<div class="col-md-5">
											<div class="input-box">
												<input type="text" id="org" name="org" style="border: 0px; width: 100%; padding: 10px" placeholder="Enter the name of your Organisation"/>
											</div>
										</div>
										<div class="col-md-4">
											<div class="input-box border-left">
												<input type="text" id="email" name="email" style="border: 0px; width: 100%; padding: 10px" placeholder="Enter your email address"/>
											</div>
										</div>
										<div class="col-md-3">
											<button class="fw-500 text-uppercase h-100 tran3s search-btn">Create</button>
										</div>
									</div>
								</form>
							</div>
							<!-- /.job-search-one -->
						</div>
					</div>
				</div>
			</slot>
		</div>
	</div>
	<img
		src="/assets/images/lazy.svg"
		data-src="/assets/images/shape/shape_02.svg"
		alt=""
		class="lazy-img shapes shape_01"
	/>
</div>
<!-- /.inner-banner-one -->
