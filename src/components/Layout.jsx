import { useEffect, useRef, useState } from 'react';
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom';
import site from '../site.config.js';
import { isSet, normalizePath, contactLinks } from '../utils.js';
import Logo from './Logo.jsx';
import { IconMenu, IconClose, IconWhatsApp } from './Icons.jsx';
import SocialLinks from './SocialLinks.jsx';
import { useParallax } from '../hooks/useParallax.js';

const navItems = Object.entries(site.pages).map(([path, p]) => ({ path, label: p.nav }));

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) return;
  el.setAttribute(attr, value);
}

export default function Layout() {
  const { pathname } = useLocation();
  const path = normalizePath(pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const firstRender = useRef(true);
  const menuBtn = useRef(null);
  useParallax(path);

  // Per-page title + description on client-side navigation
  // (the built HTML of each page already contains them).
  useEffect(() => {
    const meta = site.pages[path];
    if (meta) {
      document.title = meta.title;
      setMeta('meta[name="description"]', 'content', meta.description);
      setMeta('link[rel="canonical"]', 'href', `${site.siteUrl}${path === '/' ? '/' : path}`);
    }
    setMenuOpen(false);
    if (firstRender.current) { firstRender.current = false; return; }
    window.scrollTo(0, 0);
    document.getElementById('page-title')?.focus({ preventScroll: true });
  }, [path]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') { setMenuOpen(false); menuBtn.current?.focus(); } };
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => { document.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize); };
  }, [menuOpen]);

  const b = site.business;
  const links = contactLinks();
  const year = new Date().getFullYear();

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>

      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header__inner">
          <Link to="/" className="header__brand" aria-label={`${b.name} – Home`}>
            <Logo />
          </Link>

          <button
            ref={menuBtn}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <IconClose /> : <IconMenu />}
            <span className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          </button>

          <nav id="primary-nav" className={`primary-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main">
            <ul>
              {navItems.map((item) => (
                <li key={item.path}>
                  <NavLink to={item.path} end={item.path === '/'} onClick={() => setMenuOpen(false)}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <div key={path} className="route-content">
          <Outlet />
        </div>
      </main>

      {links.whatsapp && (
        <a className="whatsapp-float" href={links.whatsapp} target="_blank" rel="noopener noreferrer"
          aria-label="Chat with Worldnet Computers on WhatsApp (opens in a new tab)">
          <IconWhatsApp />
          <span>Chat on WhatsApp</span>
        </a>
      )}

      <footer className="site-footer">
        <div className="container footer__inner">
          <div className="footer__brand">
            <Logo variant="footer" />
            <p className="footer__text">
              Local computer business in {b.locality}.
            </p>
          </div>

          <nav className="footer__nav" aria-label="Footer">
            <h2 className="footer__heading">Pages</h2>
            <ul>
              {navItems.map((item) => (
                <li key={item.path}><Link to={item.path}>{item.label}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="footer__contact">
            <h2 className="footer__heading">Contact</h2>
            <address>
              {isSet(b.address) ? (
                <span className="pre-line">{b.address}</span>
              ) : (
                <span className="tbc">Address to be confirmed</span>
              )}
              <br />
              {links.call ? (
                <a href={links.call}>{b.phoneDisplay || b.phoneLink}</a>
              ) : (
                <span className="tbc">Phone to be confirmed</span>
              )}
              {b.email && <a href={`mailto:${b.email}`}>{b.email}</a>}
            </address>
            <SocialLinks />
          </div>
        </div>
        <div className="footer__bottom">
          <div className="container">© {year} {b.name}, {b.shortLocality}</div>
        </div>
      </footer>
    </>
  );
}
