# IOA Corporation Website

Corporate website for Integrated Operations Advisory Inc., built with Next.js, React, TypeScript and Tailwind CSS. The homepage introduces workflow automation, custom internal tools and systems integration. It shows a purchase approval example, explains the initial workflow review and offers direct email contact.

## Run locally

Use Node.js 22.13 or newer.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Verify changes

```bash
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:browser
```

Asset tests validate the social preview dimensions and bundled font. Browser checks start the production server on `127.0.0.1:3100`, verify navigation at 1440, 1024, 820, 768, 390 and 320 pixels, exercise the three expandable service descriptions, example workflow and company links and absence of unpublished case studies, check the diagnostic and contact path, exercise copying the email address and its unavailable-clipboard fallback, verify motion controls, and check social metadata and local font delivery. They do not send email. Screenshots and server output are saved in `work/browser-checks/`; the server stops when the checks finish.

GitHub Actions runs lint, type checking, asset tests, a package audit, the production build and Chromium browser checks on pull requests and pushes to `main`. The workflow needs no credentials beyond read access to the repository. Configure required checks in repository settings if merge enforcement is desired.

## Contact

The confirmed public contact address is `contact@ioacorporation.com`. It is defined once in `lib/company.ts` and reused by the visible contact links and organization metadata.

Contact uses a standard email link with a subject and an optional copy-address button. It opens the visitor's email app; the visitor writes, reviews and sends their own introduction. There is no website submission form, message storage or delivery claim. If copying is unavailable, the address remains selectable and the email link remains usable.

## Initial engagement and credibility

The operational diagnostic describes the proposed scope, client involvement, deliverables and subsequent implementation decision. Timing and fees are agreed before work begins; the site does not promise fixed duration or quantified results.

The purchase approval workflow illustrates a potential design. It describes no client or measured results. The Company section retains the authorized profiles of Logan Pinney and Veronica Fine.

`components/EnterpriseSystems.tsx` renders services from `lib/enterprise-systems.ts`. It supports publication-approved case studies, with none supplied. See [publication rules](docs/credibility-content.md) and [project state](docs/project-state.md).

## Deploy with Vercel

Select the Next.js framework preset and leave **Output Directory** blank. Vercel uses `npm ci` and `npm run build` to create `.next`. Pushes to the connected production branch trigger deployments.

Set `IOA_STATIC_EXPORT=1` only for a private Sites preview; this produces `out/`. Production builds retain the standard Next.js output. Do not set this variable on the normal Vercel deployment.

## Fonts and social previews

Geist's Latin variable font is bundled in `public/fonts/` with its SIL Open Font License. `next/font/local` serves it without a build-time request to Google Fonts. The font was preserved from the site's existing Next.js font assets.

Both social-image tags use the 1200 × 630 PNG at `/og-ioa.png`, exported from the SVG source with the adjacent favicon and workplace illustration in Chromium. Canonical metadata, organization metadata, sitemap and robots rules use `https://ioacorporation.com`. Validate live sharing previews after deployment; local checks verify the tags, file and response type.
