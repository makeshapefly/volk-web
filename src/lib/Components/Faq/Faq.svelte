<script lang="ts">
	import { useAnimation } from '$lib/js/animations.js';
	interface Props {
		addSectionClasses?: string;
		container?: import('svelte').Snippet;
		title?: import('svelte').Snippet;
	}

	let { addSectionClasses = 'position-relative mt-180 xl-mt-150 lg-mt-100 mb-150 lg-mb-100', container, title }: Props = $props();
</script>

<section class="faq-section {addSectionClasses}">
	{#if container}{@render container()}{:else}
		<div class="container">
			{#if title}{@render title()}{:else}
				<div class="title-one text-center">
					<h2 class="text-dark">Questions & Answers</h2>
				</div>
			{/if}

			<div class="bg-wrapper mt-60 lg-mt-40">
				<div class="accordion accordion-style-two" id="accordionTwo">
					<div class="accordion-item">
						<div class="accordion-header" id="FheadingOne">
							<button
								class="accordion-button collapsed"
								type="button"
								data-bs-toggle="collapse"
								data-bs-target="#FcollapseOne"
								aria-expanded="false"
								aria-controls="FcollapseOne"
							>
								How does the free trial work?
							</button>
						</div>
						<div
							id="FcollapseOne"
							class="accordion-collapse collapse"
							aria-labelledby="FheadingOne"
							data-bs-parent="#accordionTwo"
						>
							<div class="accordion-body">
								<p>
									Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
									Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
									fugiat nulla pariatur.
								</p>
							</div>
						</div>
					</div>
					<div class="accordion-item">
						<div class="accordion-header" id="FheadingTwo">
							<button
								class="accordion-button collapsed"
								type="button"
								data-bs-toggle="collapse"
								data-bs-target="#FcollapseTwo"
								aria-expanded="false"
								aria-controls="FcollapseTwo"
							>
								How do you find different criteria in your process?
							</button>
						</div>
						<div
							id="FcollapseTwo"
							class="accordion-collapse collapse"
							aria-labelledby="FheadingTwo"
							data-bs-parent="#accordionTwo"
						>
							<div class="accordion-body">
								<p>
									Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
									Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
									fugiat nulla pariatur.
								</p>
							</div>
						</div>
					</div>
					<div class="accordion-item">
						<div class="accordion-header" id="FheadingThree">
							<button
								class="accordion-button"
								type="button"
								data-bs-toggle="collapse"
								data-bs-target="#FcollapseThree"
								aria-expanded="false"
								aria-controls="FcollapseThree"
							>
								What do you look for in a founding team?
							</button>
						</div>
						<div
							id="FcollapseThree"
							class="accordion-collapse collapse show"
							aria-labelledby="FheadingThree"
							data-bs-parent="#accordionTwo"
						>
							<div class="accordion-body">
								<p>
									Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
									Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
									fugiat nulla pariatur.
								</p>
							</div>
						</div>
					</div>
					<div class="accordion-item">
						<div class="accordion-header" id="FheadingFour">
							<button
								class="accordion-button collapsed"
								type="button"
								data-bs-toggle="collapse"
								data-bs-target="#FcollapseFour"
								aria-expanded="false"
								aria-controls="FcollapseFour"
							>
								Do you recommend Pay as you go or Pre pay?
							</button>
						</div>
						<div
							id="FcollapseFour"
							class="accordion-collapse collapse"
							aria-labelledby="FheadingFour"
							data-bs-parent="#accordionTwo"
						>
							<div class="accordion-body">
								<p>
									Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
									Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
									fugiat nulla pariatur.
								</p>
							</div>
						</div>
					</div>
					<div class="accordion-item">
						<div class="accordion-header" id="FheadingFive">
							<button
								class="accordion-button collapsed"
								type="button"
								data-bs-toggle="collapse"
								data-bs-target="#FcollapseFive"
								aria-expanded="false"
								aria-controls="FcollapseFive"
							>
								What do I get for $0 with my plan?
							</button>
						</div>
						<div
							id="FcollapseFive"
							class="accordion-collapse collapse"
							aria-labelledby="FheadingFive"
							data-bs-parent="#accordionTwo"
						>
							<div class="accordion-body">
								<p>
									Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
									Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
									fugiat nulla pariatur.
								</p>
							</div>
						</div>
					</div>
				</div>
				<!-- /.accordion-style-two -->
			</div>
			<!-- ./bg-wrapper -->
			<div use:useAnimation class="text-center mt-50 sm-mt-40 wow fadeInUp">
				<div class="btn-eight style-two fw-500">
					Don’t find the answer? We can help. <a href="/faq">Click here</a>
				</div>
			</div>
		</div>
	{/if}
</section>
