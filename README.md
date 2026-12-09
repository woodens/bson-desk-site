# BSON Desk Site

English and Simplified Chinese product site and user documentation for [BSON Desk](https://github.com/woodens/bson-desk), built with VitePress.

## Local development

Use Node.js 22 and npm:

```sh
npm ci
npm run dev
```

Open `http://localhost:5173/bson-desk-site/` for English or append `zh/` for Simplified Chinese.

## Production build

```sh
npm run build
npm test
npm run preview
```

The preview URL is `http://localhost:4173/bson-desk-site/`. The production output is in `docs/.vitepress/dist/`.

## GitHub Pages

Select **GitHub Actions** under **Settings → Pages → Build and deployment → Source**. The [Pages workflow](.github/workflows/pages.yml) checks pull requests and deploys successful `main` builds to the `/bson-desk-site/` project path. It can also be run manually from `main`.

Before adding installer links, verify published assets with `gh release list -R woodens/bson-desk` and `gh release view TAG -R woodens/bson-desk --json isDraft,isPrerelease,assets`. Update both download pages and the platform cards when available. The homepages use `docs/public/images/workbench.png`; use sample data for any replacement and update the screenshot dimensions in the component and build check together.

## License

Apache-2.0
