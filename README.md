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
- `/catalogue` — view or download the client-supplied five-page brochure
- `/products/corrugation-gum-powder` — Corrugation Gum Powder detail
- `/products/pasting-gum-powder` — Pasting Gum Powder detail
- `/products/dextrin-gum-powder` — Dextrin Gum Powder detail
- `/products/auto-plant-gum-powder` — Auto Plant Gum Powder detail
- `/products/dextgin` — legacy alias for Dextrin Gum Powder
- `/applications` — buyer application guide
- `/about` — company and location
- `/why-choose-us` — verified reasons and buyer FAQ
- `/contact` — phone, email, address, and Maps
- `/request-a-quote` — enquiry builder with product preselection, copy, and email draft

## Confirmed details used

- Mobile: `+91 73597 03513`, `+91 99246 64635`, `+91 95121 67102`
- Email: `infosmbenterprise@gmail.com`
- Address: `Plot No. B/42–43, Someshwar Industrial Park, At Post: Tundali, Taluka & District: Mehsana, Gujarat`
- Products in the supplied brochure: Corrugation Gum Powder, Pasting Gum Powder, Dextrin Gum Powder, Auto Plant Gum Powder
- Packing shown in the brochure: `25 kg`, `30 kg`, `50 kg`, or as required

## Handover checks for SMB

- Confirm grades, pack sizes, certifications, stock, pricing, sample availability, and delivery terms before publishing.
- Add real SMB manufacturing or team photography if supplied later. Current image assets are labelled illustrative.
- The enquiry is a browser-side demo: it does not submit to a backend. It builds a reviewed `mailto:` draft and supports clipboard copy.

The brochure did not show an email address; the existing website email is retained until SMB supplies a replacement or confirms it.

The brochure is published at `public/catalogue/smb-enterprise-brochure.pdf` and is available at `/catalogue`. It is embedded for browser viewing and also has a direct download fallback.

The demo is intentionally noindexed and `robots.txt` disallows crawling.
