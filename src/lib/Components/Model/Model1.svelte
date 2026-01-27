<script lang="ts">
	interface Props {
		name: string;
		email: string;
	}

	let { name, email }: Props = $props();
</script>

<!-- Modal -->
<div>
	<div>
		<div class="container">
			<div class="user-data-form modal-content">
				<div class="text-center">
					<h2>Hi {name}</h2>
					<p>
						We have sent an email to {email}.
					</p>
					<p>
						Follow the link in the email to validate your account and sign in.
					</p>
					<p>
						If you've validated your email on another device, you can press the Login Button.
					</p>
				</div>
						<div class="row">
							<div class="col-12">
								<button
									class="btn-eleven fw-500 tran3s d-block mt-20"
									>Login</button
								>
							</div>
						</div>
			</div>
			<!-- /.user-data-form -->
		</div>
	</div>
</div>
