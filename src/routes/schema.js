import { number } from 'yup';
import { z } from 'zod';

export const schema = z.object({
    name: z.string(),
    email: z.string(),
    organisation: z.string(),
    password: z.string(),
});

