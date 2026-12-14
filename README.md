# Acs Solar & Energy Systems — Website

A responsive, static marketing website for **Acs Solar & Energy Systems**.

## Stack

- Semantic HTML
- CSS (no framework or build step)
- Vanilla JavaScript
- Project photography served from the supplied Cloudinary URLs
- Vercel static hosting from the repository root

## SEO included

- Branded title and meta description
- Canonical production URL
- Open Graph and Twitter share metadata
- Organization and WebSite JSON-LD structured data
- Root-level `robots.txt` and XML sitemap
- Descriptive image alt text and South African English document language

## Local preview

Open `index.html` in a browser, or run a simple static server from the repository root:

```bash
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

## Before publishing

1. Add the company's WhatsApp number or enquiry email in the two configuration constants at the top of `script.js`:
   - `CONTACT_WHATSAPP`: digits only, including country code.
   - `CONTACT_EMAIL`: the address that should receive quote enquiries.
2. The first banner cycles through five supplied project photographs with slow crossfades and alternating zoom-in / zoom-out motion. It respects reduced-motion preferences.
3. Confirm the company's service areas and add them to the website copy and structured data when verified.
4. Confirm the exact products and services offered.
5. Confirm the supplied Cloudinary photographs are approved for public website use.
6. Verify the site in Google Search Console and submit `https://ac-solar-energy-systems.vercel.app/sitemap.xml`.

The enquiry form uses WhatsApp when a number is configured, email when an address is configured, and the device share sheet / copy fallback when neither is configured. No enquiries are stored on a server.

## Deploy

Import `Mabu007/acsolarenergysystem` into Vercel and keep the project root as the repository root. No build command or output directory is required for this static site.
