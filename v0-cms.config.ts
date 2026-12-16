import { z } from 'zod'
import { defaultSchema, defineCollection, defineConfig } from 'v0-cms/config'

export default defineConfig({
  collections: {
    eventGalleries: defineCollection({
      label: 'Event Galleries',
      body: false,
      schema: defaultSchema.extend({
        location: z.string().min(1),
        images: z.array(
          z.object({
            url: z.string().url(),
            alt: z.string().min(1),
          }),
        ).min(1),
      }),
    }),
  },
})
