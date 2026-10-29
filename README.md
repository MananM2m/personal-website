# Personal Website

A chess-inspired personal portfolio built with React and Vite.

## Run locally

```sh
npm install
npm run dev
```

## Personalize

Update `YOUR NAME`, `YOUR CITY`, and `hello@example.com` in `src/App.jsx`. Replace the sample project titles, descriptions, categories, and image URLs with your own work. Update the page title and description in `index.html` and the social profile links in the footer.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and publishes the site when changes are pushed to `main`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The first deployment usually takes a minute or two to appear at `https://<your-github-username>.github.io/personal-website/`.# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
