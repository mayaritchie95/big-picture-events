import React, { Suspense, lazy, useEffect, useState } from 'react';
import { DEFAULT_THEME } from './config.js';

const L = (name) => lazy(() => import(`./pages/${name}.jsx`));

// Each route has a red and a gold version. For Las Vegas, "red" is burgundy and ivory
// and "gold" is champagne and ivory, per the Las Vegas intake form.
const PAGES = {
  '/': { page: 'Calgary', title: 'Photo booth rentals in Calgary', desc: 'Premium, fully customizable photo booth, glam booth and 360 video booth experiences for corporate events, brand activations and weddings in Calgary and the Rockies.' },
  '/experiences': { page: 'CalgaryExp', title: 'Photo booth experiences and packages in Calgary', desc: 'Digital and printing photo booths, DigiBooth, 360 Video Booth, Glam Booth and AI Photo Booth packages in Calgary, with a guide to choosing your booth.' },
  '/event-types': { page: 'CalgaryEvents', title: 'Corporate, wedding and party photo booths in Calgary', desc: 'Photo booth experiences for corporate events, brand activations, weddings and celebrations across Calgary and surrounding areas.' },
  '/additional-services': { page: 'CalgaryServices', title: 'DJ, photography, videography and Luxe Event Rentals in Calgary', desc: 'Calgary DJ services, event photography, event videography and luxury event rentals, including audio guestbooks, lounge sets, neon signs and custom backdrops.' },
  '/backdrops': { page: 'CalgaryBackdrops', title: 'Photo booth backdrops in Calgary', desc: 'Premium fabric and sequin photo booth backdrops, plus custom and branded backdrops for events in Calgary.' },
  '/about': { page: 'CalgaryAbout', title: 'About Big Picture Events, Calgary', desc: "Since 2018, Calgary's trusted choice for photobooth experiences and luxury event rentals." },
  '/blog': { page: 'CalgaryBlog', title: 'FAQ and blog', desc: 'Answers to common photo booth questions and ideas for your next event in Calgary.' },
  '/las-vegas': { page: 'LasVegas', title: 'Photo booth rental in Las Vegas', desc: 'Locally owned and veteran-owned photo booth rentals in Las Vegas: digital, instant print, glam and 360 video booths for conventions, trade shows, corporate events and weddings.' },
  '/las-vegas/experiences': { page: 'LasVegasExp', title: 'Photo booth experiences in Las Vegas', desc: 'Digital photo booths, instant print photo booths, Glam Booths, 360 Video Booths and custom-branded experiences in Las Vegas.' },
  '/las-vegas/event-types': { page: 'LasVegasEvents', title: 'Convention, trade show and wedding photo booths in Las Vegas', desc: 'Photo booth experiences for corporate events, conventions, trade shows, brand activations, weddings and private celebrations in Las Vegas.' },
  '/las-vegas/blog': { page: 'LasVegasBlog', title: 'Las Vegas FAQ and blog', desc: 'Answers to common questions and ideas for photo booths at your Las Vegas event.' },
};
const COMPONENTS = {};
for (const k of Object.keys(PAGES)) {
  const n = PAGES[k].page;
  COMPONENTS[n + 'Red'] = L(n + 'Red');
  COMPONENTS[n + 'Gold'] = L(n + 'Gold');
}

// Routes live after "#/" (for example #/las-vegas/experiences) so the site works on GitHub Pages
// without server rewrites. "#/experiences#choose" opens a page and scrolls to a section.
// Plain anchors such as #quote keep the current page.
function parse(current) {
  const h = window.location.hash;
  if (h === '' || h === '#') return { path: '/', anchor: '' };
  if (h.startsWith('#/')) {
    const rest = h.slice(1);
    const i = rest.indexOf('#');
    const path = (i === -1 ? rest : rest.slice(0, i)).split('?')[0].replace(/\/$/, '') || '/';
    return { path: PAGES[path] ? path : '/', anchor: i === -1 ? '' : rest.slice(i + 1) };
  }
  return { path: current, anchor: null };
}

function themeFromUrl() {
  const t = new URLSearchParams(window.location.search).get('theme');
  return t === 'gold' || t === 'red' ? t : DEFAULT_THEME;
}

function setMeta(name, content) {
  let m = document.querySelector(`meta[name="${name}"]`);
  if (!m) { m = document.createElement('meta'); m.setAttribute('name', name); document.head.appendChild(m); }
  m.setAttribute('content', content);
}

export default function App() {
  const [route, setRoute] = useState(() => parse('/'));
  const theme = themeFromUrl();

  useEffect(() => {
    const onHash = () => setRoute((r) => {
      const n = parse(r.path);
      return n.anchor === null ? r : n;
    });
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const p = PAGES[route.path];
    document.title = 'Big Picture Events | ' + p.title;
    setMeta('description', p.desc);
    if (route.anchor) {
      const t = setTimeout(() => {
        const el = document.getElementById(route.anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [route]);

  const Page = COMPONENTS[PAGES[route.path].page + (theme === 'gold' ? 'Gold' : 'Red')];
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', background: '#160306' }} />}>
      <Page key={route.path + theme} />
    </Suspense>
  );
}
