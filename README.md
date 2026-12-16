## 👋 Introduction

Welcome to the new and revamped recipe website project! This was one of the first basic HTML sites I made while I was learning the basics, and thought it deserved a bit of a front-end facelift. Hope you enjoy!

## 💻 Demo

Check out the [Demo](https://recipes.liambsullivan.com), hosted on Vercel.

## 💪 Features:
    
- ✅ Minimal styling
- ✅ Mobile responsive
- ✅ Dark mode
- ✅ Static Page Generation

## 🛣️ Roadmap

- ❌ Migrate to JAMStack (NodeJS)
- ❌ Change landing page image on dark mode button click
- ❌ Internationalization (i18n)
- ❌ Implement user authentication
- ❌ Add search functionality
- ❌ Create a favorites feature
- ❌ Add social media icons to footer
- ❌ Improve performance and optimize loading times
- ❌ Add "See All"/Infinite Scroll
- ❌ Improve accessibility and ensure WCAG compliance
- ❌ Add a print-friendly version of recipes

## ⚙️ Stack

- [**ASTRO** + **Typescript**](https://astro.build/) - An all-in-one web framework designed for speed, especially for static websites with "islands" of interactivity.
- [**Tailwind CSS**](https://tailwindcss.com/) - A utility-first CSS framework for including CSS in HTML classes.
- [**React**](https://react.dev) - A JavaScript library for building user interfaces.
- [**Iconify**](https://iconify.design) - A Library of SVG Icons.

## 📄 Adding a recipe

Add a `.md` file to `src/content/carbs`, `src/content/fats` or `src/content/proteins`. The folder sets the section the recipe appears in, and the filename becomes the page's URL.

## Required properties:

- `title`
- `description`
- `img`: the URL of the banner image

Put all three in the frontmatter of the `.md` file. The build fails if one is missing.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

- `npm install`: Installs the dependencies. The project targets Node 24.
- `npm run dev`: Starts the development server and watches for changes.
- `npm run build`: Type-checks the project and builds it for production.
- `npm run preview`: Previews the production build locally.
