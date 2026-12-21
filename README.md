# silsilalabs.com

The Silsila Labs studio site: plain HTML and CSS, served by Vercel with no build step.

## Design tokens

`tokens.css` and the shared logos in `assets/logos/` come straight from the published
[`@silsilalabs/ui`](https://www.npmjs.com/package/@silsilalabs/ui) package. Don't edit them by
hand. To pick up a new release:

```sh
scripts/sync-ui.sh          # latest beta
scripts/sync-ui.sh 1.0.0    # or a specific version
```

`style.css` builds the site on the package's `--sl-*` roles. The page theme lives on `<html>` as
`data-theme` (`light`, `dark` or `black`, the same names the library uses) and `data-scheme`
(`light` or `dark`), set before first paint by `theme.js`.
