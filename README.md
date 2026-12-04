# Tover Property

Shared, dependency-free static website generator for construction and building-maintenance businesses. Separate brand configurations and deployments for Servis Kamienica and Aldek Budowlane.

## Run

```sh
npm run build
npm test
npm run preview
```

Open http://127.0.0.1:4173/servis-kamienica/ or http://127.0.0.1:4173/aldek-budowlane/.

## Configuration and deployment

`src/brands.mjs` stores branding, service catalogue, contact details and domains. `src/style.css` and `src/build.mjs` are shared. Proposed services are excluded until approved. Verify qualifications, insurance, permits and safety before release. Aldek links to its own KsięgaI profile pending confirmed contact details. The Servis quotation form opens the user's email client, not a backend.

For Cloudflare Pages, create two projects from this repository; build command `npm run build`, output directory `dist/servis-kamienica` or `dist/aldek-budowlane`. Set each brand's confirmed hostname in `domain` before production to enable canonical URLs, indexing and sitemap.xml. Domainless builds are deliberately noindex. Keep company identity, contacts and leads separate. No site or domain is deployed by this commit.

Future work: genuine project photos, quote submission with uploads, verified legal identity, KsięgaI integration, privacy-aware analytics and separate Google Business Profiles.
