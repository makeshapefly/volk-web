<script lang="ts">
	import {
		superForm,
		type Infer,
		type SuperValidated,
	} from "sveltekit-superforms/client";
	import { schema } from "../../../routes/schema";
	import Model1 from "../Model/Model1.svelte";
	import Modal from "../Modal.svelte";
	import { onMount } from "svelte";

	onMount(async () => {
		await import('bootstrap-validator/js/validator.js?client');
		if (window.$?.fn?.validator) {
			window.$('#contact-form').validator();
			// when the form is submitted
			window.$('#contact-form').on('submit', function (e) {
				// if the validator does not prevent form submit
				if (!e.isDefaultPrevented()) {
					var url = 'inc/contact.php';

					// POST values in the background the the script URL
					window.$.ajax({
						type: 'POST',
						url: url,
						data: window.$(this).serialize(),
						success: function (data) {
							// data = JSON object that contact.php returns

							// we recieve the type of the message: success x danger and apply it to the
							var messageAlert = 'alert-' + data.type;
							var messageText = data.message;

							// let's compose Bootstrap alert box HTML
							var alertBox =
								'<div class="alert ' +
								messageAlert +
								' alert-dismissable"><button type="button" class="close" data-dismiss="alert" aria-hidden="true">&times;</button>' +
								messageText +
								'</div>';

							// If we have messageAlert and messageText
							if (messageAlert && messageText) {
								// inject the alert to .messages div in our form
								window.$('#contact-form').find('.messages').html(alertBox);
								// empty the form
								window.$('#contact-form')[0].reset();
							}
						}
					});
					return false;
				}
			});
		}
	});

	let { data }: { data: SuperValidated<Infer<schema>> } = $props();
	let showModal = $state(false);
	let name = $state("")
	let email = $state("")

	function openModal() {
		showModal = true;
	}

	function closeModal() {
		showModal = false;
	}

	const { form, errors, enhance } = superForm(data, {
		dataType: "json",
		//validators: zod(schema),
		onResult({ result }) {
			console.log(result);
			name = result.data.form.data.name
			email = result.data.form.data.email
			openModal()
		},
	});
</script>

<section class="contact-us-section pt-100 lg-pt-80">
	<div class="container">
		<div class="border-bottom pb-150 lg-pb-80">
			<div class="title-one text-center mb-70 lg-mb-40">
				<h2>Get Started</h2>
			</div>
			<div class="row">
				<div class="col-xl-9 m-auto">
					<div class="form-style-one mt-85 lg-mt-50 wow fadeInUp">
						<form
							class="authentication-form"
							method="POST"
							action="?/getStarted"
							use:enhance
						>
							<div class="messages"></div>
							<div class="row controls">
								<div class="col-sm-6">
									<div
										class="input-group-meta form-group mb-30"
									>
										<label for="">Name*</label>
										<input
											type="text"
											placeholder="Your Name*"
											name="name"
											bind:value={$form.name}
											data-error="Name is required."
										/>
										<div
											class="help-block with-errors"
										></div>
									</div>
								</div>
								<div class="col-sm-6">
									<div
										class="input-group-meta form-group mb-30"
									>
										<label for="">Email*</label>
										<input
											type="email"
											placeholder="Email Address*"
											name="email"
											bind:value={$form.email}
											data-error="Valid email is required."
										/>
										<div
											class="help-block with-errors"
										></div>
									</div>
								</div>
								<div class="col-12">
									<div
										class="input-group-meta form-group mb-35"
									>
										<label for="">Organisation</label>
										<input
											type="text"
											placeholder="Your organisation"
											bind:value={$form.organisation}
											name="organisation"
										/>
									</div>
								</div>
								<div class="col-12">
									<div
										class="input-group-meta form-group mb-35"
									>
										<label for="">Password</label>
										<input
											type="password"
											placeholder="Enter an initial password"
											bind:value={$form.password}
											name="password"
										/>
									</div>
								</div>
								<div class="col-12">
									<button
										class="btn-eleven fw-500 tran3s d-block"
										type="submit">Create</button
									>
								</div>
							</div>
						</form>
					</div>
					<!-- /.form-style-one -->
				</div>
			</div>
		</div>
	</div>
</section>

<Modal bind:open={showModal}>
	<Model1 name={ name } email = { email }/>
</Modal>
