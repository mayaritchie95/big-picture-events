# Big Picture Events website

React site for Big Picture Events, with a Calgary site in dark luxury red and a Las Vegas site in champagne and ivory.

Built with React 18 and Vite.

## Run it locally

```bash
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

## Pages

| Address | Page |
| --- | --- |
| `#/` | Calgary homepage |
| `#/experiences` | Calgary photo booth packages, booth comparison, branding options |
| `#/event-types` | Calgary event types |
| `#/additional-services` | DJ, photography, videography, Luxe Event Rentals and the services contact form |
| `#/backdrops` | Backdrops (also in the Experiences dropdown) |
| `#/about` | About |
| `#/blog` | FAQ and blog, with the full FAQ |
| `#/las-vegas` | Las Vegas homepage |
| `#/las-vegas/experiences` | Las Vegas experiences, packages and pricing |
| `#/las-vegas/event-types` | Las Vegas event types |
| `#/las-vegas/blog` | Las Vegas FAQ and blog |

Routes use `#/` so the site works on GitHub Pages without server setup. `#/experiences#choose` opens a page at a section. Links such as `#quote` still jump within the current page.

## Colours

Calgary uses dark luxury red and Las Vegas uses champagne and ivory, both from the same brand system. The switch between the two cities plays a short transition in the next city's colours.

## Settings

`src/config.js` holds the settings you can change without touching page code:

- `GA_MEASUREMENT_ID`: your Google Analytics 4 ID. Form submissions are tracked as `generate_lead` events.
- `FORMS.checkcherry.calgary` and `FORMS.checkcherry.lasVegas`: the CheckCherry inquiry form link for each location. Once a link is set, that city's quote forms show the real CheckCherry form.
- `FORMS.servicesEndpoint`: optional. Without it, the Calgary additional services form opens the visitor's email app addressed to info@bigpictureeventsrentals.com with their answers filled in. Add a form service endpoint (for example Formspree) to send it straight to the inbox.

The Google Search Console verification tag goes in `index.html`, where a comment marks the spot.

## Put it on GitHub Pages

1. Create a repository and push this folder to its `main` branch.
2. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

The build uses relative paths, so it also works from a subfolder or any static host. `npm run build` writes the site to `dist/`.

## Project layout

- `src/App.jsx`: routing, page titles and descriptions
- `src/config.js`: analytics and form settings
- `src/pages/`: one component per page
- `src/styles/`: each page's CSS, injected while that page is shown
- `public/assets/`: photos, logos and fonts (League Gothic and Hanken Grotesk, both SIL Open Font License)

## Accessibility

Checked against WCAG 2.1 AA with axe-core on all 11 pages (no violations), plus a contrast scan of every text element, keyboard testing and widths from 320 to 1920 px.

- Skip to content link, one main landmark, logical heading order
- Visible focus rings on every interactive element; the Experiences dropdown opens on keyboard focus
- One accessibility button in the bottom-left corner pauses all motion on the page (WCAG 2.2.2). The choice is remembered while the visitor browses, and all motion stops for visitors who turn on reduced motion
- The switch between Calgary and Las Vegas plays a short branded transition in the next city's colours. It is skipped when motion is paused or reduced
- The footer carries the full site links, both locations, service areas, contact details and social links for search engines
- Labelled form fields with required fields marked; descriptive alt text; 44 px minimum touch targets

Re-test after connecting CheckCherry, since embedded forms bring their own markup.

## Still to connect before launch

These need information or accounts from Big Picture Events:

- **CheckCherry:** add each location's inquiry form link in `src/config.js`, then re-test accessibility on the embedded form.
- **Additional services form:** works now through the visitor's email app. For direct delivery to the inbox, add a form service endpoint in `src/config.js`.
- **Google Analytics and Search Console:** add the measurement ID in `src/config.js` and the verification tag in `index.html`.
- **Easy content management:** the intake asks for the team to update photos, text and services themselves. This build is code-based, so edits currently need a developer or a GitHub edit. Connecting a headless CMS (for example Decap CMS, TinaCMS or Sanity) is the next step to meet that request.
- **Google reviews:** the reviews shown are the ones provided, with the current rating and review counts. A live Google reviews feed needs a Google Places API key or a reviews widget account.
- **Pricing:** no package prices were provided. Las Vegas shows a placeholder in its packages and pricing section.
- **Las Vegas email:** none was provided, so the Las Vegas pages show the phone number only.
- **Video:** the "See it in action" sections are ready for a 360 booth reel; add the video file.
- **Social:** Instagram, Facebook and LinkedIn are linked in the footer and the business schema. Confirm whether Las Vegas has its own Instagram, and whether there is a Pinterest account.
- **Blog:** each post opens a short draft article written only from details in the intake form and content notes. Review and expand them.
- **Domain:** point bigpictureevents.com at the host and redirect bigpictureeventrentals.com to it.
- **Ownership:** keep the GitHub repository, hosting, domain and analytics accounts under Big Picture Events' own logins.
- **SEO hosting:** page titles, descriptions, alt text and local business schema are included. For best rankings, host with server-side routes (for example on Netlify or Vercel, swapping hash routes for real paths) and add a sitemap.
