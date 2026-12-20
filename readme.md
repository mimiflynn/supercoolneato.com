# Supercoolneato.com

A blog about some of my favorite things, built with [Astro](https://astro.build).

## Writing

Each article is a folder in `contents/articles/` holding an `index.md`, plus
any images it uses (link them relatively, e.g. `![Alt](images/photo.jpg)`).
The folder name becomes the URL: `contents/articles/my-post/` is served at
`/articles/my-post/`.

Frontmatter:

```yaml
---
title: My Post
date: 2026-12-20 19:46   # read as UTC; time is optional
summary: One line, used for social cards
---
```

`contents/about.md` is the blurb shown in every page's footer. Files in
`public/` are copied to the site as they are.

## Commands

```bash
npm install
npm start          # dev server at http://localhost:4321
npm run build      # build the site into dist/
npm run preview    # serve the built site
```

## Deploying

Pushing to `master` runs `.github/workflows/` to build the site and publish
`dist/` to GitHub Pages.
