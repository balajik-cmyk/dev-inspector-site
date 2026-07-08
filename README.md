# dev-inspector-site

Marketing/docs site for [`@balajik-cmyk/dev-inspector`](https://github.com/balajik-cmyk/dev-inspector).

Live at: https://balajik-cmyk.github.io/dev-inspector-site/

## Development

```bash
cd site
npm install
npm run dev
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy-site.yml`, which builds
`site/` and publishes it to the `gh-pages` branch (served by GitHub Pages).

See `REQUIREMENTS.md` for design guidelines and the requirements log.
