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
| `#/las-vegas` | Las Vegas homepage |
| `#/blog` | Blog |

Routes use `#/` so the site works on GitHub Pages without server setup. Links such as `#quote` still jump within the current page.

## Colour direction

The default is set in `src/config.js` (`'red'` or `'gold'`). For review, add `?theme=gold` or `?theme=red` to the address, for example `index.html?theme=gold#/las-vegas`.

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

## Still to connect before launch

- **CheckCherry:** the quote form at the bottom of each page is a stand-in. Replace it with the CheckCherry embed, with Calgary and Las Vegas pointing to their own accounts.
- **Las Vegas contact:** the phone shows `[LAS VEGAS PHONE]` and the email is Calgary's.
- **Social links:** the Instagram and Pinterest buttons and the footer Instagram link point to `#follow`/`#top`. Add the real profile URLs, or swap the grids for live feed embeds.
- **Mobile menu:** the menu button is styled but does not open a menu yet.
- **Blog:** the posts are suggested titles linked to `#top`. Connect them to real articles or a CMS.
- **Las Vegas content:** the client logos and the hero crowd photo are from Calgary events.
- **SEO:** add per-page meta descriptions, local business schema, a sitemap and analytics, as listed in the intake form.
