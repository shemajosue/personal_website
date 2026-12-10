# SHEMA Josue — personal profile website

A one-page, phone-first profile site (shared via QR code at the IAHR Congress, Kigali).
Plain HTML/CSS/JS — no build step. Hosted on Cloudflare Pages.

Live URL: **https://personal-website-72a.pages.dev/**

## Files
| Path | What it is |
|---|---|
| `index.html` | All page content (bio, project, documents, links) |
| `css/style.css` | Theme (colours at the top in `:root`) |
| `js/main.js` | Copy-email button, document checks |
| `404.html` | Page shown for a missing page or document |
| `_headers`, `robots.txt`, `sitemap.xml` | Cloudflare headers and search-engine files |
| `assets/img/` | Photo, favicon |
| `assets/shema-josue.vcf` | "Save contact" card (with photo) |
| `assets/qr/qr-slide-card.png` | Ready-made 16:9 slide with the QR code (short link) |
| `assets/qr/qr-pages-dev.png` (+ `-white`, `.svg`, `qr-slide-card-pages-dev.png`) | QR codes that open https://personal-website-72a.pages.dev/ |
| `assets/qr/qr-for-slides.png` | QR code alone (black on white) — opens https://shorturl.at/bMrZN |
| `assets/qr/qr-for-slides-white.png` | QR code for dark slide backgrounds |
| `assets/docs/` | Put your PDFs here |
| `tools/make_assets.py` | Regenerates QR codes + vCard (`pip install segno`, then `python3 tools/make_assets.py .`). Change `QR_URL` there to point the QR elsewhere. |

## Adding the project report, CV and certificates
Upload the files with exactly these names (GitHub → *Add file → Upload files*):

- `assets/docs/nyakarera-mugali-project-report.pdf`
- `assets/docs/shema-josue-cv.pdf`
- `assets/docs/certificates/rywp-fellowship-certificate.pdf`

Until a file is uploaded, its button automatically shows **"Available on request — email me"**,
so the site never has a broken link. To add more certificates, copy one `<a class="doc">` block
in the *Documents* section of `index.html`.

## IWA ConnectPlus link
`https://www.iwaconnectplus.org/my-profile` only opens the profile of *whoever is logged in*,
so visitors would not see yours. Find your public profile URL (open your profile while logged out,
or from the member directory), then replace the `href` of the element with `id="iwa-link"` in `index.html`.

## Publishing
Cloudflare Pages redeploys automatically after each push to the branch it is connected to.
If you ever change the address, update it in `index.html` (canonical, `og:` tags and the JSON-LD block),
`robots.txt`, `sitemap.xml` and `URL` in `tools/make_assets.py`, then rerun that script.
