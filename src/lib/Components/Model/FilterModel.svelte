<script>
	let minValue = $state(0);
	let maxValue = $state(300);
	const priceGap = 10;
	const minRange = 0;
	const maxRange = 1000;

	function updateRange(e) {
		const { className, value } = e.target;
		if (className === 'range-min') {
			minValue = Math.min(Number(value), maxValue - priceGap);
		} else {
			maxValue = Math.max(Number(value), minValue + priceGap);
		}
	}

	function updateInput(e) {
		const { className, value } = e.target;
		if (className === 'input-min') {
			minValue = Math.min(Number(value), maxValue - priceGap);
		} else {
			maxValue = Math.max(Number(value), minValue + priceGap);
		}
	}
</script>

<div
	class="modal popUpModal fade"
	id="filterPopUp"
	tabindex="-1"
	aria-labelledby="exampleModalLabel"
	aria-hidden="true"
>
	<div class="modal-dialog modal-fullscreen modal-dialog-centered">
		<div class="container">
			<div class="filter-area-tab modal-content">
				<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
				<div class="position-relative">
					<div class="main-title fw-500 text-dark ps-4 pe-4 pt-15 pb-15 border-bottom">
						Filter By
					</div>
					<div class="pt-25 pb-30 ps-4 pe-4">
						<div class="row">
							<div class="col-lg-3 col-sm-6">
								<div class="filter-block pb-50 lg-pb-20">
									<div class="filter-title fw-500 text-dark">Keyword or Title</div>
									<form action="" class="input-box position-relative">
										<input type="text" placeholder="Search by Keywords" />
										<button><i class="bi bi-search"></i></button>
									</form>
								</div>
								<!-- /.filter-block -->
							</div>
							<div class="col-lg-3 col-sm-6">
								<div class="filter-block pb-50 lg-pb-20">
									<div class="filter-title fw-500 text-dark">Category</div>
									<select class="nice-select">
										<option value="0">Web Design</option>
										<option value="1">Design & Creative </option>
										<option value="2">It & Development</option>
										<option value="3">Web & Mobile Dev</option>
										<option value="4">Writing</option>
										<option value="5">Sales & Marketing</option>
									</select>
								</div>
								<!-- /.filter-block -->
							</div>
							<div class="col-lg-3 col-sm-6">
								<div class="filter-block pb-50 lg-pb-20">
									<div class="filter-title fw-500 text-dark">Location</div>
									<select class="nice-select">
										<option value="0">Washington DC</option>
										<option value="1">California, CA</option>
										<option value="2">New York</option>
										<option value="3">Miami</option>
									</select>
								</div>
								<!-- /.filter-block -->
							</div>
							<div class="col-lg-3 col-sm-6">
								<div class="filter-block pb-50 lg-pb-20">
									<div class="filter-title fw-500 text-dark">English Fluency</div>
									<select class="nice-select">
										<option value="0">Basic</option>
										<option value="1">Conversational</option>
										<option value="2" selected>Fluent</option>
										<option value="3">Native/Bilingual</option>
									</select>
								</div>
								<!-- /.filter-block -->
							</div>
						</div>

						<div class="row">
							<div class="col-lg-4 col-sm-6">
								<div class="filter-block d-xl-flex pb-25">
									<div class="filter-title fw-500 text-dark mt-1">Job Type :</div>
									<div class="main-body ps-xl-4 flex-fill">
										<ul class="style-none filter-input">
											<li>
												<input type="checkbox" name="JobType" value="01" />
												<label for="">Fulltime</label>
											</li>
											<li>
												<input type="checkbox" name="JobType" value="02" />
												<label for="">Hourly-Contract </label>
											</li>
											<li>
												<input type="checkbox" name="JobType" value="03" />
												<label for="">Part-time (20hr/week)</label>
											</li>
											<li>
												<input type="checkbox" name="JobType" value="04" />
												<label for="">Fixed-Price</label>
											</li>
										</ul>
									</div>
								</div>
								<!-- /.filter-block -->
							</div>
							<div class="col-lg-4 col-sm-6">
								<div class="filter-block d-xl-flex pb-25">
									<div class="filter-title fw-500 text-dark mt-1">Experience Level :</div>
									<div class="main-body ps-xl-4 flex-fill">
										<ul class="style-none filter-input">
											<li>
												<input type="checkbox" name="Experience" value="01" />
												<label for="">Beginner (1-3 yrs) </label>
											</li>
											<li>
												<input type="checkbox" name="Experience" value="02" />
												<label for="">Intermediate (1-5 yrs) </label>
											</li>
											<li>
												<input type="checkbox" name="Experience" value="03" />
												<label for="">Expert (1-10 yrs)</label>
											</li>
											<li>
												<input type="checkbox" name="Experience" value="04" />
												<label for="">Internship</label>
											</li>
										</ul>
									</div>
								</div>
								<!-- /.filter-block -->
							</div>
							<div class="col-lg-4">
								<div class="filter-block d-xl-flex pb-25">
									<div class="filter-title fw-500 text-dark mt-1">Salary Range :</div>
									<div class="main-body ps-xl-4 flex-fill">
										<div class="salary-slider">
											<div class="price-input d-flex align-items-center pt-5">
												<div class="field d-flex align-items-center">
													<input
														type="number"
														class="input-min"
														bind:value={minValue}
														oninput={updateInput}
														readonly
													/>
												</div>
												<div class="pe-1 ps-1">-</div>
												<div class="field d-flex align-items-center">
													<input
														type="number"
														class="input-max"
														bind:value={maxValue}
														oninput={updateInput}
														readonly
													/>
												</div>
												<div class="currency ps-1">USD</div>
											</div>
											<div class="slider">
												<div
													class="progress"
													style="left: {(minValue / maxRange) * 100}%; right: {100 -
														(maxValue / maxRange) * 100}%;"
												></div>
											</div>
											<div class="range-input mb-10">
												<input
													type="range"
													class="range-min"
													min={minRange}
													max={maxRange}
													bind:value={minValue}
													step="10"
													oninput={updateRange}
												/>
												<input
													type="range"
													class="range-max"
													min={minRange}
													max={maxRange}
													bind:value={maxValue}
													step="10"
													oninput={updateRange}
												/>
											</div>
										</div>
									</div>
								</div>
								<!-- /.filter-block -->
							</div>
						</div>

						<div class="row">
							<div class="col-xl-2 m-auto">
								<a
									href="#!"
									class="btn-ten fw-500 text-white w-100 text-center tran3s mt-30 md-mt-10"
									>Apply Filter</a
								>
							</div>
						</div>
					</div>
					<!-- /.filter header -->
				</div>
			</div>
			<!-- /.filter-area-tab -->
		</div>
	</div>
</div>
