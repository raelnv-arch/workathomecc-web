'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

const LINKS = [
  { href: '/#about', label: 'About' },
  { href: '/#focus', label: 'Focus' },
  { href: '/#services', label: 'Services' },
  { href: '/technology', label: 'Technology' },
  { href: '/#team', label: 'Team' },
  { href: '/opportunities', label: 'Opportunities' },
];

/* The site menu for separate pages. The home and Opportunities pages still
   carry their own copy of this markup: change all three together. */
export default function SiteNav({ current }: { current: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = LINKS.map(({ href, label }) => (
    <a key={href} href={href} onClick={() => setMenuOpen(false)}
      className={href === current ? 'active' : undefined} aria-current={href === current ? 'page' : undefined}>{label}</a>
  ));

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`} aria-label="Main">
      <div className="wrap nav-in">
        <a className="nav-logo" href="/" aria-label="Work at Home Call Center — home">
          <img src="/logo.png" alt="Work@Home Call Center" />
        </a>
        <div className="nav-links">
          {links}
          <a href="/#contact" className="btn btn-signal">Partner With Us</a>
        </div>
        <button type="button" className="nav-burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
          </svg>
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.div className="menu" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
            <div className="menu-in">
              {links}
              <a href="/#contact" onClick={() => setMenuOpen(false)} className="btn btn-signal">Partner With Us</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
