import { z } from 'zod';

export const contactSchema = z.object({
  body: z.object({
    name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
    email: z.email("L'adresse email doit être valide"),
    telephone: z.string().min(10, "Le numéro de téléphone doit contenir au moins 10 caractères"),
    subject: z.string().min(5, "Le sujet doit contenir au moins 5 caractères"),
    message: z.string().min(10, "Le message doit contenir au moins 10 caractères")
  })
});

export type contactSchema = z.infer<typeof contactSchema>['body'];