import { z } from 'zod';

export const contactSchema = z.object({
  body: z.object({
    name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
    email: z.email("L'adresse email doit être valide"),
    telephone: z.string().refine((value: string) => /^[+]{1}(?:[0-9-()/.]\s?){6,15}[0-9]{1}$/.test(value), {message: "Le numéro de téléphone doit être valide"}),
    subject: z.string().min(5, "Le sujet doit contenir au moins 5 caractères"),
    agreePolicy: z.boolean().refine((value) => value === true, {message: "Vous devez accepter la politique de confidentialité"}),
    message: z.string().min(10, "Le message doit contenir au moins 10 caractères")
  })
});

export type contactSchema = z.infer<typeof contactSchema>['body'];