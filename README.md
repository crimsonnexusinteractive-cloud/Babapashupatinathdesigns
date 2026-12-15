# Baba Pashupatinath Builders and Designs — Website (v2)

Plain HTML, CSS and JavaScript. No build step, no frameworks, nothing to install.
Open `index.html` in a browser to preview it.

## Folder map

```
index.html              page structure (sections)
css/style.css           all styling; brand colors are in the "BRAND COLORS" block at the top
js/data.js              ALL business content: contact, hero video, photos, services, steps, socials
js/i18n.js              button / heading text in English and Nepali
js/main.js              page logic (you normally never edit this)
assets/                 logo-placeholder.svg
assets/placeholders/    drawn placeholder pictures (residence, interior, commercial, site)
_headers                security headers for Cloudflare Pages
```

## Everyday edits

| I want to...                     | Edit this |
|----------------------------------|-----------|
| Change colors                    | `css/style.css`, block "1. BRAND COLORS & FONTS" (top of file) |
| Change phone / email / address   | `js/data.js` → `contact` |
| Add the hero video               | `js/data.js` → `media.heroVideo` (see below) |
| Add project photos               | `js/data.js` → `featuredProject.photos` and `gallery` |
| Add a service                    | `js/data.js` → copy a block inside `services` |
| Remove anything                  | Delete its block in `js/data.js` (or the whole `<section>` in `index.html`) |
| Turn on a social icon            | `js/data.js` → `social` → paste the full link (`https://...`) |
| Add client reviews               | `js/data.js` → `testimonials` (section appears only when it has entries) |
| Add client logos                 | `js/data.js` → `clients` (section appears only when it has entries) |
| Change a heading or button text  | `js/i18n.js` (English and Nepali lines) |
| Change quote form choices        | `js/data.js` → `quote` |

Every text in `data.js` is written as `{ en: "English", ne: "नेपाली" }`. If a Nepali line is missing, English is shown.

## Replacing the placeholders

### Hero video (the full-screen video at the top)
1. Save your video as `assets/hero.mp4` (MP4, H.264, 1080p or lower, 10–20 seconds, **under about 8 MB**, sound not needed).
2. Save a still photo from it as `assets/hero.jpg`.
3. In `js/data.js`:
   ```js
   media: { heroVideo: "assets/hero.mp4", heroPoster: "assets/hero.jpg" }
   ```
The video plays muted and looped. The photo shows while it loads, and for visitors who have "reduce motion" turned on. Leave both `""` and the hero is just the dark background.

### Photos
Put images in `assets/projects/` (JPG, about 1200 px wide, under 300 KB each) and point to them:
```js
{ src: "assets/projects/jorpati-house-1.jpg", alt: { en: "Front view", ne: "अगाडिको दृश्य" } }
```
Delete `placeholder: true` from a photo once it is real; this removes the "Sample" badge.
- `featuredProject.photos` = the big photo switcher (any number; one photo hides the arrows).
- `gallery` = the grid of photos (tap to enlarge; any number).

### Logo
Save your logo as `assets/logo.png` (square, transparent background is ideal), then in `index.html` change both `assets/logo-placeholder.svg` lines (header and footer) to `assets/logo.png`. The logo appears only in the header and footer.

### Free stock photos and videos (for placeholders)
Check each file's license before using it on a business site. Good sources: Pexels, Pixabay, Mixkit (videos) and Unsplash (photos). Search "construction site", "tower crane", "modern house", "interior design". Keep stock footage for temporary use and replace it with the company's own work.

## Language

The EN / नेपाली toggle remembers the visitor's choice. **Please have a native speaker proofread the Nepali text before launch**; it is a first draft.

## WhatsApp quote form

The form builds a message and opens `wa.me/9779818060081` with it filled in, so the visitor sends it from their own WhatsApp and the owner is pinged directly. Nothing is stored or sent through any server. To change the number, edit `phoneDigits` in `js/data.js` (digits only, with country code).

## Publishing (free, Cloudflare Pages)

1. Put this folder in a GitHub repository, or choose **Upload assets** (direct upload) in Cloudflare Pages.
2. Cloudflare dashboard → Workers & Pages → Create → Pages. Build command: none. Output directory: `/`.
3. Add the custom domain `babapashupatinathbuilders.com.np` once the registry approves it.

## Admin panel (planned, second step)

Do not publish a bare `/admin` page. When we add one, protect it with **Cloudflare Access** (free): only the owner's and your email addresses receive a one-time login code, and everyone else is blocked before reaching the page. Until then, content is edited in `js/data.js`.

## Content notes for the owner to approve

- Company descriptions, the project description and the four "How we work" steps are draft wording.
- No PAN or registration numbers are shown on the site (privacy).
- Everything marked "Sample" is a placeholder and should be replaced or removed before launch.
- Only add testimonials from real clients, with their permission.
