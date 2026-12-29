import React, { useEffect, useState } from 'react';
import { DEFAULT_THEME } from './config.js';
import CalgaryRed from './pages/CalgaryRed.jsx';
import CalgaryGold from './pages/CalgaryGold.jsx';
import LasVegasRed from './pages/LasVegasRed.jsx';
import LasVegasGold from './pages/LasVegasGold.jsx';
import BlogRed from './pages/BlogRed.jsx';
import BlogGold from './pages/BlogGold.jsx';

const PAGES = {
  '/': { red: CalgaryRed, gold: CalgaryGold, title: 'Photo booth rentals in Calgary' },
  '/las-vegas': { red: LasVegasRed, gold: LasVegasGold, title: 'Photo booth rentals in Las Vegas' },
  '/blog': { red: BlogRed, gold: BlogGold, title: 'Blog' },
};

// Routes live after "#/" (for example #/las-vegas) so the site works on GitHub Pages
// without server rewrites. Plain anchors such as #quote keep the current page.
function routeFromHash(current) {
  const h = window.location.hash;
  if (h === '' || h === '#') return '/';
  if (h.startsWith('#/')) {
    const path = h.slice(1).split('?')[0];
    return PAGES[path] ? path : '/';
  }
  return current;
}

function themeFromUrl() {
  const t = new URLSearchParams(window.location.search).get('theme');
  return t === 'gold' || t === 'red' ? t : DEFAULT_THEME;
}

export default function App() {
  const [route, setRoute] = useState(() => routeFromHash('/'));
  const theme = themeFromUrl();

  useEffect(() => {
    const onHash = () => setRoute((r) => routeFromHash(r));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.title = 'Big Picture Events | ' + PAGES[route].title;
  }, [route]);

  const Page = PAGES[route][theme];
  return <Page key={route + theme} />;
}
