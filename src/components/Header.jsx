import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

/* ---------- Inline SVG ikonkalar ---------- */
const IconMenu = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const IconClose = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

const IconShield = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z" />
  </svg>
);

/* ---------- Nav konfiguratsiyasi ---------- */
const NAV_ITEMS = [
  { to: '/', key: 'nav_home', end: true },
  { to: '/search', key: 'nav_search' },
  { to: '/about', key: 'nav_about' },
  { to: '/contact', key: 'nav_contact' },
];

/* ---------- Mobil menyu animatsiyasi ---------- */
const menuVariants = {
  hidden: { opacity: 0, y: -12, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.28,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    y: -12,
    scale: 0.98,
    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.25 } },
};

export default function Header() {
  const { t, lang, setLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  /* ---------- Scroll effekti ---------- */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ---------- Route o'zgarsa menyuni yopish ---------- */
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  /* ---------- Mobil menyu ochiq — scroll lock ---------- */
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  /* ---------- Escape bilan yopish ---------- */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <div className="site-header__inner">
          {/* Brand */}
          <Link to="/" className="brand" aria-label="ZiroStom home">
            <span className="brand__mark">Z</span>
            <span className="brand__text">
              Ziro<span>Stom</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `nav__link ${isActive ? 'nav__link--active' : ''}`
                }
              >
                {t(item.key)}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="nav__actions">
            {/* Til almashtirish */}
            <div
              className="lang-toggle"
              role="group"
              aria-label="Language switcher"
            >
              <span
                className="lang-toggle__thumb"
                data-pos={lang}
                aria-hidden="true"
              />
              <button
                type="button"
                className={lang === 'uz' ? 'is-active' : ''}
                onClick={() => setLang('uz')}
                aria-pressed={lang === 'uz'}
              >
                UZ
              </button>
              <button
                type="button"
                className={lang === 'ru' ? 'is-active' : ''}
                onClick={() => setLang('ru')}
                aria-pressed={lang === 'ru'}
              >
                RU
              </button>
            </div>

            {/* Admin */}
            <Link to="/admin/login" className="btn btn--soft btn--sm" title={t('nav_admin')}>
              <IconShield />
              <span className="nav__admin-label">{t('nav_admin')}</span>
            </Link>

            {/* Burger (mobil) */}
            <button
              type="button"
              className="burger"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <IconClose /> : <IconMenu />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobil menyu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-menu"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            aria-label="Mobile navigation"
          >
            {NAV_ITEMS.map((item) => (
              <motion.div key={item.to} variants={itemVariants}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `nav__link ${isActive ? 'nav__link--active' : ''}`
                  }
                  style={{ display: 'block' }}
                >
                  {t(item.key)}
                </NavLink>
              </motion.div>
            ))}

            <motion.div variants={itemVariants}>
              <Link
                to="/admin/login"
                className="btn btn--primary btn--block"
                style={{ marginTop: '0.75rem' }}
              >
                <IconShield />
                {t('nav_admin')}
              </Link>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}