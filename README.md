# Worldnet Computers — Website

Website for Worldnet Computers, Bagru, Jaipur, Rajasthan. It has four pages (Home, About, Services, Contact) and is built with React and Vite. It runs entirely in the browser: there is no backend, database, login or contact form.

Each page is pre-rendered when you build, so its own `<title>`, meta description, canonical link and content are in the HTML that search engines receive.

---

## Run it on your computer

You need Node.js 18 or newer (20 recommended).

```bash
npm install
npm run dev        # development server with live reload → http://localhost:5173
npm run build      # production build into /dist
npm run preview    # serves /dist the same way Render does → http://localhost:4173
```

---

## Where to change things

**Everything editable is in one file: `src/site.config.js`.**

| What | Where in `site.config.js` |
|---|---|
| Final domain (for canonical links, sitemap.xml, robots.txt) | `siteUrl` |
| Address, phone, WhatsApp, Google Maps link, hours | `business` |
| Logo | `logo` |
| Banner images, text, buttons, crop positions | `banners` (exactly 3) |
| Slider autoplay on/off and speed | `bannerAutoplay` |
| Home introduction | `home` |
| About text and shop photo | `about` |
| Service cards | `services` |
| Page titles and meta descriptions | `pages` |

### Replacing photos and the logo
1. Copy your files into `public/images/`, for example `logo.png`, `banner-1.jpg`, `shop.jpg` or `service-1.jpg`.
2. In `site.config.js`, set `src` to `"/images/your-file.jpg"`. Set `alt` to a short description, and set `width`/`height` to the image's real pixel size.
3. Recommended sizes:
   - Banners: 1920 × 800
   - Shop photo: 1200 × 900
   - Service photos: 800 × 600
   - Keep each file under about 300 KB (JPG or WebP).

### Keeping the shop sign visible (crop)
Each image has a `position` value with separate `desktop` and `mobile` settings, written as `"X% Y%"`:
- `"50% 50%"` keeps the centre of the photo in view.
- `"50% 0%"` keeps the top in view.
- `"20% 30%"` keeps the upper left in view.

Phones crop the banner taller and narrower than desktops do, so set `mobile` separately if needed.

### Business details
- Copy the name, address, phone and hours **exactly** as they appear on your Google Business Profile, so the website and Google always match.
- Any field left as `""` shows a clearly marked "to be confirmed" placeholder.
- The Call, WhatsApp and Google Maps Directions buttons stay inactive until their fields are filled in:
  - Call uses `phoneLink`.
  - WhatsApp uses `whatsappNumber`.
  - Directions uses `mapsQuery` by default. Paste the Google Business Profile Share link into `mapsUrl` to override the directions link. The Contact map uses `mapsQuery`.

### Services
Edit, add or remove entries in `services`. To hide a card's photo area, set `image: null`.

---

## Before launch: set your domain

In `src/site.config.js`, replace

```js
siteUrl: "https://REPLACE-WITH-YOUR-DOMAIN.com",
```

with your real domain, for example `"https://www.yourdomain.in"` (no trailing slash). The build then writes the correct domain into:
- every page's canonical link
- `sitemap.xml`
- `robots.txt`

While the placeholder is still there, the build prints a warning.

---

## Deploy on Render (Static Site)

1. Push this folder to a GitHub or GitLab repository.
2. In Render, choose **New → Static Site** and select the repository.
3. Use these settings:
   - **Build Command:** `npm ci && npm run build`
   - **Publish Directory:** `dist`
4. Under **Redirects/Rewrites**, add these three rules (Action: **Rewrite**):

   | Source | Destination |
   |---|---|
   | `/about` | `/about/index.html` |
   | `/services` | `/services/index.html` |
   | `/contact` | `/contact/index.html` |

   These rules make every page open and refresh directly by URL. Alternatively, deploy with the included `render.yaml` Blueprint, which already contains these rules.
5. Add your domain under **Settings → Custom Domains** and add the DNS records Render shows. Render issues and renews the HTTPS certificate automatically.
6. After the domain works, submit `https://yourdomain/sitemap.xml` in Google Search Console.

---

## Scroll animations

- `src/components/Reveal.jsx`
  - `variant="mask"`: a photo or card rises from behind its wrapper's bottom edge.
  - `variant="fade"`: text fades in and moves up slightly.
  - `order`: sets which items reveal first when several enter the screen together.
- `src/revealObserver.js` holds the one shared IntersectionObserver.
  - Items replay when they leave the viewport and return. They enter from the edge they came from.
  - Items entering together are staggered by 90 ms (`STAGGER_MS`).
- `src/components/Backdrop.jsx` and `src/hooks/useParallax.js` provide the decorative background layer.
  - Parallax runs only at 1024 px and wider.
  - The strength is set by `data-parallax="0.12"`.
- Movement amounts are in `src/styles.css`, as `--rv-rise` and `--rv-fade`; phones use smaller values.
- With reduced motion turned on, everything shows immediately with no parallax.
- If JavaScript is off or fails to load, all content stays visible.
- The animations wrap the image area, so they work the same for placeholders and your real photos.

### Social and WhatsApp links

Set the official Instagram and Facebook Page URLs using
`business.instagramUrl` and `business.facebookUrl` in `src/site.config.js`.
Empty URLs stay hidden. Confirm that the configured `business.whatsappNumber`
is registered on WhatsApp before publishing. Both chat buttons use this
number and the configured welcome message.
# worldnet-computers
