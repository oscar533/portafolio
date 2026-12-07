/**
 * Content Collections de Astro (Content Layer API).
 * Cada archivo `.md` en `src/content/proyectos/` es validado automáticamente
 * contra este esquema Zod al compilar. Si falta un campo obligatorio, Astro avisa.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    titulo: z.string(),
    subtitulo: z.string(),
    resumen: z.string(),
    categoria: z.enum(['SaaS Empresarial', 'Automatización & IA', 'Salud & Clínicas']),
    estado: z.enum(['En producción', 'Demo disponible', 'En desarrollo']),
    anio: z.string(),
    orden: z.number().default(10),
    destacado: z.boolean().default(false),
    accentColor: z.string().default('#5030E5'),
    stack: z.array(z.string()),
    repoUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
    metricas: z
      .array(
        z.object({
          label: z.string(),
          valor: z.string(),
        }),
      )
      .default([]),
  }),
});

export const collections = { proyectos };
