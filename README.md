# UFFF — public product website

Live: **https://aozkul.github.io/UFFF/**. Turkish at the root; English at `/en/`; German at `/de/`. Each language has marketing, support and privacy pages.

## Product artwork

Each home page uses eight App Store images with the app icon character. The active files live in `public/assets/1-2-1/`. The three costume cards link to larger images. Use the same character for the header, share image and site icon. Describe the product without a release countdown or hard-coded store version. Never add personal photos, recordings or device backups to this repository.

## Edit and validate

Node.js 22+; no install or dependencies required.

```sh
node scripts/build.mjs
node scripts/check.mjs
node scripts/serve.mjs
```

Local preview: `http://127.0.0.1:8767/UFFF/`.

- `scripts/copy.json`: all TR/EN/DE content, support answers and policy sections.
- `scripts/build.mjs`: static page templates, canonical/alternate links and social metadata.
- `public/assets/style.css`: responsive dark, lime and lavender design.
- `public/assets/1-2-1/` contains the localized screenshots, social artwork and icon.

Commit the generated HTML after rebuilding. Push to `main` triggers **Publish UFFF website**; it validates and deploys **only `public/`** to GitHub Pages. Keep Pages source set to GitHub Actions. Verify the resulting Actions run and the live site after every publish.

## Product and privacy facts

The app shows the remaining free uses. Voice videos and mini movies share an allowance. A single non-consumable purchase unlocks unlimited creations and Forever outfits. Saved creations remain usable. Apple provides local pricing. Canceled and failed attempts do not consume credits.

Photo and voice processing run on the iPhone. The optional keyboard copies selected GIFs for the user to paste; it does not send messages automatically or collect typing. Its local shelf holds 24 GIFs. Receiving apps can compress media.

The website contains no runtime JavaScript, cookies, analytics, remote fonts or tracking. GitHub Pages hosting and support-email processing are described separately on the privacy page. All image assets are served from this site. Local-language navigation works without JavaScript.

## App Store URLs

| Language | Marketing | Support | Privacy |
|---|---|---|---|
| Türkçe | https://aozkul.github.io/UFFF/ | https://aozkul.github.io/UFFF/support/ | https://aozkul.github.io/UFFF/privacy/ |
| English | https://aozkul.github.io/UFFF/en/ | https://aozkul.github.io/UFFF/en/support/ | https://aozkul.github.io/UFFF/en/privacy/ |
| Deutsch | https://aozkul.github.io/UFFF/de/ | https://aozkul.github.io/UFFF/de/support/ | https://aozkul.github.io/UFFF/de/privacy/ |

Contact: ali.ozkul@icloud.com. App Store ID: 6810970852 (store listing name: UFFFF; brand: UFFF).
