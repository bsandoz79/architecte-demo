import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Projets fictifs : un fichier Markdown par projet dans src/content/projets. */
const projets = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projets' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      accroche: z.string().max(140),
      categorie: z.enum(['Résidentiel', 'Culture', 'Tertiaire', 'Logement', 'Patrimoine', 'Équipement public']),
      lieu: z.string(),
      annee: z.number().int(),
      statut: z.enum(['Livré', 'En chantier', 'Concours']),
      surface: z.string(),
      maitreOuvrage: z.string(),
      ordre: z.number().int(),
      vedette: z.boolean().default(false),
      couverture: image(),
      couvertureAlt: z.string(),
      galerie: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    }),
});

export const collections = { projets };
