# SMB Enterprise website demo

Private, noindex Next.js App Router website for SMB Enterprise, a B2B manufacturer in Tundali, Mehsana, Gujarat.

## Run locally

Use Node.js 20.9 or newer:

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm start
```

## Routes

- `/` — Home
- `/products` — catalogue
- `/products/corrugation-gum-powder` — Corrugation Gum Powder detail
- `/products/pasting-gum-powder` — Pasting Gum Powder detail
- `/products/dextgin` — Dextgin detail
- `/applications` — buyer application guide
- `/about` — company and location
- `/why-choose-us` — verified reasons and buyer FAQ
- `/contact` — phone, email, address, and Maps
- `/request-a-quote` — enquiry builder with product preselection, copy, and email draft

## Confirmed details used

- Sales: `+91 63539 78654`
- Office: `+91 85115 03417`
- Email: `infosmbenterprise@gmail.com`
- Address: `Plot No. B/42–43, Someshwar Industrial Park, Tundali, Mehsana, Gujarat`
- Products printed on the supplied card: Corrugation Gum Powder, Pasting Gum Powder, Dextgin

## Handover checks for SMB

- Confirm that the product name `Dextgin` is spelled correctly and confirm its intended application.
- Confirm grades, pack sizes, certifications, stock, pricing, sample availability, and delivery terms before publishing.
- Add real SMB manufacturing or team photography if supplied later. Current image assets are labelled illustrative.
- The enquiry is a browser-side demo: it does not submit to a backend. It builds a reviewed `mailto:` draft and supports clipboard copy.

The demo is intentionally noindexed and `robots.txt` disallows crawling.
