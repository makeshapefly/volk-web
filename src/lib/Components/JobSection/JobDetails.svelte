<script lang="ts">
	interface Props {
		addSectionClasses?: string;
		container?: import('svelte').Snippet;
	}

	let { addSectionClasses = 'pt-100 lg-pt-80 pb-130 lg-pb-80', container }: Props = $props();
</script>

<section class="job-details {addSectionClasses}">
	{#if container}{@render container()}{:else}
		<div class="container">
			<div class="row">
				<div class="col-xxl-9 col-xl-8">
					<div class="details-post-data me-xxl-5 pe-xxl-4">
						<div class="post-date">
							18 Jul 2022 by <a href="#!" class="fw-500 text-dark">Adobe</a>
						</div>
						<h3 class="post-title">Senior Product & Brand Design</h3>
						<ul class="share-buttons d-flex flex-wrap style-none">
							<li>
								<a href="#!" class="d-flex align-items-center justify-content-center">
									<i class="bi bi-facebook"></i>
									<span>Facebook</span>
								</a>
							</li>
							<li>
								<a href="#!" class="d-flex align-items-center justify-content-center">
									<i class="bi bi-twitter"></i>
									<span>Twitter</span>
								</a>
							</li>
							<li>
								<a href="#!" class="d-flex align-items-center justify-content-center">
									<i class="bi bi-link-45deg"></i>
									<span>Copy</span>
								</a>
							</li>
						</ul>

						<div class="post-block border-style mt-50 lg-mt-30">
							<div class="d-flex align-items-center">
								<div class="block-numb text-center fw-500 text-white rounded-circle me-2">1</div>
								<h4 class="block-title">Overview</h4>
							</div>
							<p>
								When team members told us they needed more flexibility around where and how they
								worked, we acted, creating two options to accommodate two different styles of work.
								One non-negotiable principle along the way? We had to retain our deep culture of
								collaboration, both among ourselves and with our clients. Introducing Work From Near
								and Work From Anywhere at WillowTree. <a href="#!">Learn more here</a>. Please
								indicate which location(s) you're interested.
							</p>
						</div>
						<div class="post-block border-style mt-30">
							<div class="d-flex align-items-center">
								<div class="block-numb text-center fw-500 text-white rounded-circle me-2">2</div>
								<h4 class="block-title">Job Description</h4>
							</div>
							<p>
								As a <a href="#!">Product Designer</a> at WillowTree, you’ll give form to ideas by being
								the voice and owner of product decisions. You’ll drive the design direction, and then
								make it happen!
							</p>
							<p>
								We understand our responsibility to create a diverse, equitable, and inclusive place
								within the tech industry, while pushing to make our industry more representative.
							</p>
						</div>
						<div class="post-block border-style mt-40 lg-mt-30">
							<div class="d-flex align-items-center">
								<div class="block-numb text-center fw-500 text-white rounded-circle me-2">3</div>
								<h4 class="block-title">Responsibilities</h4>
							</div>
							<ul class="list-type-one style-none mb-15">
								<li>
									Collaborate daily with a multidisciplinary team of Software Engineers,
									Researchers, Strategists, and Project Managers.
								</li>
								<li>
									Co-lead ideation sessions, workshops, demos, and presentations with clients
									on-site
								</li>
								<li>Push for and create inclusive, accessible design for all</li>
								<li>
									Maintain quality of the design process and ensure that when designs are translated
									into code they accurately reflect the design specifications.
								</li>
								<li>Sketch, wireframe, build IA, motion design, and run usability tests</li>
								<li>
									Design pixel perfect responsive UI’s and understand that adopting common interface
									pattern is better for UX than reinventing the wheel
								</li>
								<li>Ensure content strategy and design are perfectly in-sync</li>
								<li>
									Give and receive design critique to help constantly refine and push our work
								</li>
							</ul>
						</div>
						<div class="post-block border-style mt-40 lg-mt-30">
							<div class="d-flex align-items-center">
								<div class="block-numb text-center fw-500 text-white rounded-circle me-2">4</div>
								<h4 class="block-title">Required Skills:</h4>
							</div>
							<ul class="list-type-two style-none mb-15">
								<li>You’ve been designing digital products for 2+ years.</li>
								<li>
									A portfolio that exemplifies strong visual design and a focus on defining the user
									experience.
								</li>
								<li>You’ve proudly shipped and launched several products.</li>
								<li>
									You have some past experience working in an agile environment – Think two-week
									sprints.
								</li>
								<li>
									Experience effectively presenting and communicating your design decisions to
									clients and team members
								</li>
								<li>Up-to-date knowledge of design software like Figma, Sketch etc.</li>
							</ul>
						</div>
						<div class="post-block border-style mt-40 lg-mt-30">
							<div class="d-flex align-items-center">
								<div class="block-numb text-center fw-500 text-white rounded-circle me-2">5</div>
								<h4 class="block-title">Benefits:</h4>
							</div>
							<ul class="list-type-two style-none mb-15">
								<li>We are a remote-first company.</li>
								<li>100% company-paid health insurance premiums for you & your dependents</li>
								<li>Vacation stipend</li>
								<li>Unlimited paid vacation and paid company holidays</li>
								<li>Monthly wellness/gym stipend</li>
							</ul>
						</div>
					</div>
					<!-- /.details-post-data -->
				</div>

				<div class="col-xxl-3 col-xl-4">
					<div class="job-company-info ms-xl-5 ms-xxl-0 lg-mt-50">
						<img
							src="/assets/images/lazy.svg"
							data-src="/assets/images/logo/media_37.png"
							alt=""
							class="lazy-img m-auto logo"
						/>
						<div class="text-md text-dark text-center mt-15 mb-20">Adobe Inc.</div>
						<a href="#!" class="website-btn tran3s">Visit website</a>

						<div class="border-top mt-40 pt-40">
							<ul class="job-meta-data row style-none">
								<li class="col-xl-7 col-md-4 col-sm-6">
									<span>Salary</span>
									<div>50k-60k/year</div>
								</li>
								<li class="col-xl-5 col-md-4 col-sm-6">
									<span>Expertise</span>
									<div>Intermediate</div>
								</li>
								<li class="col-xl-7 col-md-4 col-sm-6">
									<span>Location</span>
									<div>Spain, Barcelona</div>
								</li>
								<li class="col-xl-5 col-md-4 col-sm-6">
									<span>Job Type</span>
									<div>Fulltime</div>
								</li>
								<li class="col-xl-7 col-md-4 col-sm-6">
									<span>Date</span>
									<div>12 jun, 2022</div>
								</li>
								<li class="col-xl-5 col-md-4 col-sm-6">
									<span>Experience</span>
									<div>2 Years</div>
								</li>
							</ul>

							<div class="job-tags d-flex flex-wrap pt-15">
								<a href="#!">Design</a>
								<a href="#!">Product Design</a>
								<a href="#!">Brands</a>
								<a href="#!">Application</a>
								<a href="#!">UI/UX</a>
							</div>
							<a href="#!" class="btn-one w-100 mt-25">Apply Now</a>
						</div>
					</div>
					<!-- /.job-company-info -->
				</div>
			</div>
		</div>
	{/if}
</section>
