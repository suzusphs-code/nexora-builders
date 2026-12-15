import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import site from './site.js';
import Section from './components/Section.jsx';

function Page({ page }) {
  useEffect(() => {
    document.title = page.path === '/' ? `${site.name} — ${site.tagline}` : `${page.title} — ${site.name}`;
    window.scrollTo(0, 0);
  }, [page]);
  return (
    <main id="main">
      {page.sections.map((s, i) => (
        <Section key={i} data={s} />
      ))}
    </main>
  );
}

function BrandWord() {
  const b = site.brandParts;
  if (!b) return <>{site.name}</>;
  return (
    <span className="brand__word">{b[0]}<b>{b[1]}</b>{b[2]}<i className="dot" aria-hidden="true" /></span>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className="site">
      <div className="container bar">
        <Link to="/" className="brand" aria-label={site.name}><BrandWord />{site.brandSub && <small>{site.brandSub}</small>}</Link>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="primary-nav" className={open ? 'open' : ''} aria-label="Primary">
          <ul>
            {site.pages.filter((p) => p.nav).map((p) => (
              <li key={p.path}>
                <NavLink to={p.path} end={p.path === '/'} className={p.cta ? 'nav-cta' : undefined}>
                  {p.nav}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  const c = site.contact;
  return (
    <footer className="site">
      <div className="container footgrid">
        <div>
          <p className="brand"><BrandWord /></p>
          <p className="muted">{site.footerNote}</p>
        </div>
        <div>
          <p className="foot-h">{c.address ? 'Visit' : 'Availability'}</p>
          {c.address && <p>{c.address}</p>}
          <p className="muted">{c.hours}</p>
        </div>
        <div>
          <p className="foot-h">Contact</p>
          <p><a href={`mailto:${c.email}`}>{c.email}</a></p>
          <p><a href={`tel:${c.phone.replace(/[^+\d]/g, '')}`}>{c.phone}</a></p>
        </div>
      </div>
      <div className="container demo-note">{site.demoNote}</div>
    </footer>
  );
}

export function AppRoutes() {
  const home = site.pages.find((p) => p.path === '/');
  return (
    <Routes>
      {site.pages.map((p) => (
        <Route key={p.path} path={p.path} element={<Page page={p} />} />
      ))}
      <Route path="*" element={<Page page={{ ...home, path: '/' }} />} />
    </Routes>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <AppRoutes />
      <Footer />
    </>
  );
}
