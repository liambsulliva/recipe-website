import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const recipes = (folder: string) =>
  defineCollection({
    loader: glob({ pattern: "**/*.md", base: `./src/content/${folder}` }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      img: z.string(),
    }),
  });

export const collections = {
  carbs: recipes("carbs"),
  fats: recipes("fats"),
  proteins: recipes("proteins"),
};
