# Big Picture Events website

React site for Big Picture Events: the Calgary homepage, the Las Vegas homepage and the blog, each in two colour directions (dark luxury red and black and gold).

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

## Colour direction

The default is set in `src/config.js` (`'red'` or `'gold'`). On the Las Vegas pages, red is burgundy and ivory and gold is champagne and ivory, as the Las Vegas intake form asked. For review, add `?theme=gold` or `?theme=red` to the address, for example `index.html?theme=gold#/las-vegas`.

## Put it on GitHub Pages

1. Create a repository and push this folder to its `main` branch.
2. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

The build uses relative paths, so it also works from a subfolder or any static host. `npm run build` writes the site to `dist/`.

## Project layout

- `src/App.jsx`: routing and theme choice
- `src/pages/`: one component per page and colour
- `src/styles/`: each page's CSS, injected while that page is shown
- `public/assets/`: photos, logos and fonts (League Gothic and Hanken Grotesk, both SIL Open Font License)

## Accessibility

Checked against WCAG 2.1 AA with axe-core on all 22 page versions (no violations), plus a contrast scan of every text element, keyboard testing and widths from 320 to 1920 px.

- Skip to content link, one main landmark, logical heading order
- Visible focus rings on every interactive element; the Experiences dropdown opens on keyboard focus
- One accessibility button in the bottom-left corner pauses all motion on the page (WCAG 2.2.2). The choice is remembered while the visitor browses, and all motion stops for visitors who turn on reduced motion
- The switch between Calgary and Las Vegas plays a short branded transition in the next city's colours. It is skipped when motion is paused or reduced
- The footer carries the full site links, both locations, service areas, contact details and social links for search engines
- Labelled form fields with required fields marked; descriptive alt text; 44 px minimum touch targets

Re-test after connecting CheckCherry, since embedded forms bring their own markup.

## Still to connect before launch

These need information or accounts from Big Picture Events:

- **CheckCherry:** the quote forms are stand-ins. Replace them with the CheckCherry embed, with Calgary and Las Vegas pointing to their own accounts, and track submissions as conversions.
- **Additional services form:** connect it to the business email (for example with Formspree, EmailJS or a small serverless function).
- **Pricing:** no package prices were provided. Las Vegas shows a placeholder in its packages and pricing section.
- **Las Vegas email:** the Las Vegas pages show the Calgary email; add a Las Vegas address if there is one. The Las Vegas phone (323-485-3707) is in place.
- **Las Vegas media:** the client logos, hero crowd and event photos are from Calgary events.
- **Video:** the "See it in action" sections are ready for a 360 booth reel; add the video file.
- **Social:** Instagram (@bigpictureeventsinc), Facebook and LinkedIn are linked in the footer and in the business schema. The Instagram grid shows sample photos; swap it for a live feed embed if wanted. No Pinterest account was found, so the Pinterest tab is a static board with no follow button; add one if an account exists. Confirm whether Las Vegas has its own Instagram.
- **Blog:** each post opens a short draft article written only from details in the intake form and content notes. Review and expand them, or connect a CMS.
- **Analytics and Search Console:** add the Google Analytics tag to `index.html` and verify the domain.
- **SEO hosting:** page titles, descriptions and local business schema are included. For best rankings, host with server-side routes (for example on Netlify or Vercel, swapping hash routes for real paths) and add a sitemap.
