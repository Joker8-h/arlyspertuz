import { z } from 'zod';

export const githubUserSchema = z.object({
  login: z.string(),
  name: z.string().nullable().optional(),
  avatar_url: z.string().url(),
  html_url: z.string().url(),
  public_repos: z.number(),
  followers: z.number(),
  following: z.number(),
  created_at: z.string(),
});

export const githubRepoSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  html_url: z.string().url(),
  homepage: z.string().nullable().optional(),
  language: z.string().nullable(),
  stargazers_count: z.number(),
  forks_count: z.number(),
  fork: z.boolean(),
  updated_at: z.string(),
  topics: z.array(z.string()).optional(),
});

export const githubReposListSchema = z.array(githubRepoSchema);

export type GithubUser = z.infer<typeof githubUserSchema>;
export type GithubRepo = z.infer<typeof githubRepoSchema>;

export const contactBriefSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Ingresa tu nombre (mínimo 2 caracteres).')
    .max(80, 'El nombre no debe exceder 80 caracteres.'),
  email: z
    .string()
    .trim()
    .email('Ingresa un correo electrónico válido.'),
  scope: z.enum([
    'arquitectura-saas',
    'automatizacion-ia',
    'vision-artificial',
    'consultoria-fullstack',
  ]),
  timeline: z.enum(['inmediato', '2-4-semanas', 'largo-plazo']),
  message: z
    .string()
    .trim()
    .min(15, 'Describe brevemente el sistema o reto técnico (mínimo 15 caracteres).')
    .max(1200, 'El mensaje no debe superar 1200 caracteres.'),
});

export type ContactBriefInput = z.infer<typeof contactBriefSchema>;
