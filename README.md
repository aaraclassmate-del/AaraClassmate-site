# Aara Classmate website

Static one page site for [aaraclassmate.in](https://aaraclassmate.in). Plain HTML, CSS and JavaScript, so there is no build step.

## Run locally

```
python -m http.server 5173
```

Then open http://localhost:5173.

## Deploy

Vercel deploys the `main` branch automatically. Set up the project with **Framework preset: Other**, leave the build command empty, and set the output directory to the repo root. `404.html` is used for missing pages.

## Placeholders still to fill

Search the code for `{{` to find them:

- `{{moq}}` and `{{payment_terms}}` in the FAQ (`index.html`)
- `{{testimonial_1..3}}`, `{{name}}` and `{{role}}` in the testimonials
- `{{photo: ...}}` boxes in Our story (replace with photos of the Sivakasi unit)
- Google Maps links in the contact section currently search by address. Replace them with the exact share links.

## Structure

- `index.html` contains the page, SEO tags, and LocalBusiness and FAQ schema
- `css/style.css` holds the design tokens (type styles, spacing, radius, motion)
- `js/main.js` runs the menu, scroll reveals, motto animation and quote form
- `assets/img/` holds the logo, favicons, share image and photos of past covers
