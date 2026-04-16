# GitHub Non-Draft PR Filter

This browser extension automatically adds `draft:false` to GitHub repository pull request list pages on `github.com`, so draft PRs are excluded by default.

## Behavior

- Runs only on repository pull request pages like `https://github.com/<owner>/<repo>/pulls`
- Adds `draft:false` when the page does not already specify a draft filter
- Leaves URLs with explicit `draft:true` unchanged
- Ignores other GitHub pages

Example:

`/pulls?q=is%3Apr+is%3Aopen` becomes `/pulls?q=is%3Apr+is%3Aopen+draft%3Afalse`

## Local development

Run the tests:

```sh
npm test
```

## Install in Firefox

1. Open `about:debugging#/runtime/this-firefox`
2. Click `Load Temporary Add-on...`
3. Select `manifest.json` from this directory

## Install in Chrome

1. Open `chrome://extensions`
2. Enable `Developer mode`
3. Click `Load unpacked`
4. Select this directory

## Files

- `manifest.json`: shared Manifest V3 extension definition
- `src/normalize.js`: URL/path matching and query normalization logic
- `src/content.js`: GitHub page hook that applies the normalization on load and navigation
- `tests/normalize.test.js`: URL normalization test coverage
