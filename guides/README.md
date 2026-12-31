# LocalLift Studio English Guides (`/guides/`)

English-only guide hub and search-intake articles for the Gumroad digital templates
(Solo Contractor Ops Dashboard, Home Renovation Budget & Timeline Tracker, 2-pack bundle).
Separate from the Korean `/deals/` menu — English masthead and footer live inside these pages.

## Pages

| URL | File | Target search intent |
|---|---|---|
| `/guides/` | `index.html` | hub: solo contractor / home renovation spreadsheet templates |
| `/guides/solo-contractor-spreadsheet/` | `solo-contractor-spreadsheet/index.html` | handyman job tracker spreadsheet, solo contractor invoice template, excel vs jobber / housecall pro |
| `/guides/home-renovation-budget-checklist/` | `home-renovation-budget-checklist/index.html` | home renovation budget spreadsheet, remodel cost tracker excel, 14 phase renovation checklist |

## UTM convention

All Gumroad links carry UTM parameters so the Gumroad analytics can separate guide traffic from Pinterest:

- Article 1 (contractor): `?utm_source=guide&utm_medium=seo&utm_campaign=contractor`
- Article 2 (renovation): `?utm_source=guide&utm_medium=seo&utm_campaign=renovation`
- Hub: `?utm_source=guides_hub&utm_medium=hub&utm_campaign=contractor|renovation|bundle`

Each article links item A/B and the bundle at the top, middle and bottom of the body (plus masthead and footer CTA).

## Assets

`assets/solo/`, `assets/renovation/`, `assets/bundle/` hold optimized JPEG copies (1600 px wide, q84) of the
actual v3 workbook/PDF preview renders in `projects/digital-templates/` (no external hotlinking).
Shared CSS: `assets/guides.css`.

## Prices & facts (checked 2026-12-21)

- Launch prices through 2027-01-31 23:59 KST (all three codes LAUNCH4 / LAUNCH5 / LAUNCH3 now end 2027-01-31T14:59:00Z — live Gumroad discount data, 2027-01-01): A $12.99 (list $16.99), B $9.99 (list $12.99), bundle $19.99 (list $24.99).
- Gumroad: `https://locallift8.gumroad.com/l/solo-contractor-ops-dashboard`, `.../home-renovation-budget-tracker`, `.../contractor-renovation-bundle`.
- When the launch ends (2027-01-31 23:59 KST), update the price text/pills and the JSON-LD answers in both articles and the hub, plus the launch-price pills in /global-links/ and the tools pages (contractor-estimate-calculator, mileage-1099-checklist).
