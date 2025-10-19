// src/content.config.ts
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Import the type for the schema helpers
import type { SchemaContext } from "astro:content";

// Blog Collection Definition
const blogCollection = defineCollection({
  // Load Markdown and MDX files in the `src/content/blog/` directory.
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  // Type-check frontmatter using a schema
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      // Transform string to Date object
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      heroImage: image().optional(),
    }),
});

// Define the project schema in a separate variable
const projectSchema = ({ image }: { image: SchemaContext["image"] }) =>
  z.object({
    title: z.string(),
    description: z.string(),
    image: image().optional(),
    liveUrl: z.string().url().optional(),
    githubUrl: z.string().url().optional(),
    tech: z.array(z.string()),
  });

// Project Collection Definition
const projectCollection = defineCollection({
  // Load Markdown and MDX files in the `src/content/projects/` directory.
  loader: glob({ base: "./src/content/projects", pattern: "**/*.{md,mdx}" }),
  schema: projectSchema,
});

export type Project = z.infer<ReturnType<typeof projectSchema>>;

export const collections = {
  blog: blogCollection,
  projects: projectCollection,
};
