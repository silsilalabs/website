# silsilalabs.com

The Silsila Labs studio site: plain HTML and CSS, served by Vercel with no build step.

## Design system

The site is drawn with [`@silsilalabs/ui`](https://www.npmjs.com/package/@silsilalabs/ui).
`ui/styles.css` (tokens, reset and every component's styles, in cascade layers) and the shared
logos in `assets/logos/` come straight from the published package. Don't edit them by hand. To
pick up a new release:

```sh
scripts/sync-ui.sh          # latest beta
scripts/sync-ui.sh 1.0.0    # or a specific version
```

`ui/VERSION` records which release is in the repo.

The library's React components can't run on a page with no build step, so the HTML uses the
same markup and `sl-*` classes those components render (`sl-button`, `sl-badge`, `sl-card`,
`sl-app-icon`, `sl-logo`, `sl-segmented`, `sl-stat`, `sl-progress`, `sl-list`, `sl-choice`,
`sl-inline-message`, `sl-amount`, `sl-link`). When a component's markup changes in a new release,
match it here.

`style.css` adds only the page layout and the marketing sections. Its element defaults sit in
the `site.base` layer, below the library, so they never override a component; everything else is
unlayered and wins over the library without `!important`.

The page theme lives on `<html>` as `data-theme` (`light`, `dark` or `black`) and `data-scheme`
(`light` or `dark`), set before first paint by `theme.js`. Because the library keys each brand's
dark colours on an element with both `data-brand` and `data-theme`, `theme.js` and `main.js` copy
the page theme onto every `[data-brand]` element.
