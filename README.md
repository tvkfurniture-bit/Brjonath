# Bhojon — Swade Gondhe Atulonio (`www.brojonath.in`)

Production-ready, bilingual (Bangla + English), static single-page website for **Bhojon** at **Brojonath Grand Sons — Salkia, Howrah**.

## Architecture
- **Zero paid dependencies:** Pure HTML5, CSS3, and Vanilla JavaScript.
- **Single-file business configuration:** Edit `assets/js/business-config.js` to update descriptions, contact info, opening hours, email, Google Maps link, verified testimonials, or GA4 ID.
- **Static contact form notice:** Because Firebase Spark static hosting has no backend server, the enquiry form validates user inputs locally and opens a pre-filled WhatsApp message (`+916291917347`), or a `mailto:` link once an email address is configured.

## Editing Content
1. Open `assets/js/business-config.js`.
2. Update `settings.emailAddress`, `settings.businessHours`, `settings.googleMapsUrl`, `settings.logoUrl`, `settings.googleAnalyticsId`, and `settings.searchConsoleVerification`.
3. Add verified customer reviews under `testimonials` and set `sections.testimonials = true`.
4. Add real product photography into `assets/images/` (WebP recommended) when ready.
