import { superValidate } from 'sveltekit-superforms';
import { fail, type Actions } from '@sveltejs/kit';
import { zod } from 'sveltekit-superforms/adapters';
import { schema } from './schema';
import axios from 'axios';

export const prerender = false;

export const load = async () => {
    const form = await superValidate(zod(schema));
    console.log("form from load: " + JSON.stringify(form))
    return { form };
};

export const actions: Actions = {
    getStarted: async ({ request }) => {
        const form = await superValidate(request, zod(schema));
        console.log(JSON.stringify(form))

        if (!form.valid) {
            return fail(400, { form });
        }

        try {
            await axios.post(
                'http://localhost:3000/organisation/get-started',
                {
                    "organisation": {
                        "name": form.data.organisation
                    },
                    "user": {
                        "name": form.data.name,
                        "email": form.data.email,
                        "password": form.data.password
                    }
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                    }
                }
            );

            return { form };
        } catch (e) {
            console.error(e);
            return fail(500, { form });
        }
    },
};

