# Wanderlogue

A travel journal frontend built with React, TypeScript, Tailwind CSS and Vite.

## Local development

Use Node.js 24 and npm. Run `npm ci` and then `npm run dev`. The development server uses port 8080.

## Vercel

Import the directory containing `package.json` and `vercel.json` as the project root. Use the project name `wanderlogue` or your preferred domain name.

Vercel runs `npm ci` and `npm run build` and serves `dist`. The included [Vite routing configuration](https://vercel.com/docs/frameworks/frontend/vite) lets React Router handle direct links and refreshes. Only the versioned files under `/assets/` use the one-year cache policy.

No environment variables are required for the build. Set `VITE_CONTACT_EMAIL` to your public inbox before publishing if you want to replace `hello@wanderlogue.com`. The contact form opens a draft in the visitor’s email app. The address is visible in the frontend.

## What the frontend stores

- One profile, its journal drafts and saved bookmarks are stored in the current browser. Anyone with access to that browser can reopen the profile. Clearing site data removes the drafts.
- Public journals, travelers and destinations come from `src/data`. Social activity uses sample data. There is no server for account authentication, publishing, file uploads or synchronization.
- The local admin preview at `/admin` is only available during development. It is excluded from the production bundle.

## Checks

Run `npm run lint`, `npm run typecheck` and `npm test`. Use `npm run build` followed by `npm run preview` to check the compiled site, including a refresh on `/journal/1`.

## Assets

The homepage serves the lake photo and the Lato and Playfair Display fonts locally. Other travel photos load from Unsplash. The [Petra photograph](https://unsplash.com/photos/beige-house-Pm1hCH1X2r0) is by Julien Menichini.
