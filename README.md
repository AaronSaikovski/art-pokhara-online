# Art Pokhara Online | आर्ट पोखरा अनलाइन

A bilingual art marketplace prototype built with React and Vite. It runs entirely in the browser.

## Run locally

Use Node.js 24 LTS and npm. From the repository root:

```sh
npm ci
npm run dev
```

Open http://localhost:8080 or the URL printed by Vite.

## Production build

Run `npm run build` and serve `dist/` on a static host. For a local preview, run `npm run preview`.

## GitHub Pages

In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. Push to `main` to publish, or select **Actions → Deploy to GitHub Pages → Run workflow** on `main`.

`.github/workflows/pages.yml` builds with Node.js 24 and publishes only `dist/`. Keep Vite's relative `base: './'` so assets load under `/art-pokhara-online/`.

## Optional Docker deployment

From the folder:

```sh
docker build -t art-pokhara-online .
docker run --rm -p 8080:80 art-pokhara-online
```

Open http://localhost:8080.

## Features

- English and Nepali interface, with a saved language preference.
- The header theme menu defaults to **System**, which follows device changes live. Choose **Light** or **Dark** for a fixed theme. Your selection is saved across visits.
- Contact form preview only. The Send message button is disabled.
- Artwork and artist browsing, search, categories, price ranges and sorting.
- Email enquiries about a painting or a custom portrait or landscape from a photo. Links open the visitor’s email app. Use sample details only.
- Artwork detail dialogs, favourites and a shopping bag.
- A demonstration checkout. Bag and favourite selections are saved in browser local storage when available.

## Customise

- **src/Page.jsx**: branding, navigation, hero and footer. **src/App.jsx** sets the browser title and description from the selected language.
- **src/style.css**: colours, layouts, typography and responsive rules.
- **src/translations.js**: interface text in `[English, Nepali]` pairs.
- **src/Enquiry.jsx**: replace the test email and WhatsApp number before launch and update the demo notice in **src/translations.js**.
- **src/art.js**: artwork names, artists, media, dimensions, descriptions, categories and NPR price ranges (`low` through 15,000, `mid` 15,001–25,000, `high` above 25,000). Keep exact prices offline.
- **public/assets/**: six AI-generated sample paintings. Publish only watermarked previews up to 288 px per side as `art-ID.jpg`. The larger `banner.jpg` uses artwork 1’s title and description. Use an image approved for public display. Keep originals out of the repository: visitors can still save or screenshot anything displayed.

Each painting is treated as a unique item (one per cart). All prices, artists and artworks are illustrative samples, not real listings.

## Commercial launch

This is a frontend prototype, not a production e-commerce system. It does not take payments, transmit orders or store checkout personal information. A production version requires server-side inventory, artist and administrator access, verified payment integration, order processing, shipping, tax and appropriate privacy and return policies.
