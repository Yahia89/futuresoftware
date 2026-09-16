# Future Software

The public Future Software LLC website: Next.js App Router, React, Tailwind CSS, and a progressively enhanced vgpu hero. Canonical domain: `https://www.futuresoftware.ai`.

## Run locally

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. For production verification, stop the development server first, then run:

```sh
npm run typecheck
npm run build
npm run start -- --hostname 127.0.0.1 --port 3000
```

Read the installed guides in `node_modules/next/dist/docs/` before changing Next.js APIs. The project does not currently configure a lint command.

## Content and optional configuration

- `src/content/company.ts`: confirmed company facts, navigation, and canonical origin.
- `src/content/site-pages.ts`: page metadata, sitemap, and llms.txt inventory.
- `CONTACT_EMAIL`: optional public destination for a visitor-reviewed email draft. Delivery is intentionally unconfigured. This does not enable automatic email sending.
- `GOOGLE_SITE_VERIFICATION`: optional Search Console URL-prefix verification token. DNS verification for a Domain property happens at the provider.

Set optional values in `.env.local` or the deployment environment and rebuild; the pages are statically generated. Never add private credentials to public company content.

## Assets and verification

```sh
node scripts/generate-brand-assets.mjs
node scripts/render-field.mjs
```

The second command requires a working native WebGPU adapter. Both write reproducible public assets and ignored visual-review evidence under `.audit/refine/`.

Browser audits use separate tooling so audit dependencies stay out of the website:

```sh
npm install --prefix /tmp/futuresoftware-refine-tools agent-browser@0.27.0 lighthouse@13.4.1 axe-core@4.13.0 puppeteer-core@25.11.0
node scripts/audit-site.mjs final-local http://127.0.0.1:3000
node scripts/audit-interactions.mjs final http://127.0.0.1:3000
node scripts/audit-focus.mjs final http://127.0.0.1:3000
node scripts/audit-controls.mjs final http://127.0.0.1:3000
node scripts/audit-enhancement.mjs final http://127.0.0.1:3000
python3 scripts/audit-seo.py http://127.0.0.1:3000
node scripts/audit-lighthouse.mjs final http://127.0.0.1:3000 3
node scripts/summarize-audits.mjs final
node scripts/build-audit-gallery.mjs
```

Scripts default to Google Chrome on macOS. Set `AUDIT_CHROME_PATH` and `AUDIT_TOOLS_ROOT` for another installation. Run Lighthouse against a production server with other browser/GPU audits stopped. Reports and screenshots are written to the ignored `.audit/refine/` directory.

The [refinement results](docs/refinement-results.md) document the changes, measured results, evidence paths, and remaining deployment/contact/Search Console configuration. [Shader details](docs/refinement-shader.md) and [SEO details](docs/seo-refinement.md) explain the implementation and its validation limits.
