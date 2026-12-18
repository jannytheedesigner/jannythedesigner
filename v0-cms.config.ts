import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    portfolio: defineCollection({
      label: 'Portfolio projects',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string(),
        projects: z.array(z.object({
          slug: z.string(), name: z.string(), category: z.string(), description: fields.textarea(),
          discipline: z.enum(['Designer', 'Developer', 'Strategist', 'Creative']),
          year: z.string(), visual: z.string(), featured: z.boolean(),
          challenge: fields.textarea().default('Project challenge details to be added.'), approach: fields.textarea().default('Project approach and solution details to be added.'), role: z.string().default('Role details to be added'), tools: z.string().default('Tools and technologies to be added'),
        })),
      }),
    }),
  },
})
