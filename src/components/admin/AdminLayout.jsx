import { useEffect, useMemo, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import AdminSidebar from './AdminSidebar';
import { useLanguage } from '../../context/LanguageContext';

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

/* ---------- Route → sahifa kaliti ---------- */
const ROUTE_TITLES = {
  '/admin/dashboard': 'admin_nav_dashboard',
  '/admin/statistics': 'admin_nav_statistics',
  '/admin/users': 'admin_nav_users',
  '/admin/settings': 'admin_nav_settings',
};

export default function AdminLayout() {
  const { t } = useLanguage();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  /* ---------- Joriy sahifa sarlavhasi ---------- */
  const pageTitle = useMemo(() => {
    const key = ROUTE_TITLES[location.pathname];
    return key ? t(key) : t('admin_nav_dashboard');
  }, [location.pathname, t]);

  /* ---------- Route o'zgarsa mobil menyuni yopish ---------- */
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  /* ---------- Sidebar ochiq — body scroll lock ---------- */
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  /* ---------- Escape bilan yopish ---------- */
  useEffect(() => {
    if (!sidebarOpen) return;
    const onKey = (e) => e.key === 'Escape' && setSidebarOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sidebarOpen]);

  return (
    <div className="admin-shell">
      {/* ---------- Sidebar ---------- */}
      <AdminSidebar
        isOpen={sidebarOpen}
        onNavigate={() => setSidebarOpen(false)}
      />

      {/* ---------- Mobil overlay ---------- */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            className="admin-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* ---------- Asosiy qism ---------- */}
      <div className="admin-main">
        {/* Topbar */}
        <header className="admin-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {/* Burger — mobil */}
            <button
              type="button"
              className="admin-burger"
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label={sidebarOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={sidebarOpen}
            >
              {sidebarOpen ? <IconClose /> : <IconMenu />}
            </button>

            <h1 className="admin-topbar__title">{pageTitle}</h1>
          </div>

          <div className="admin-topbar__actions">
            <span className="admin-topbar__date">
              {new Date().toLocaleDateString(
                location.pathname.includes('ru') ? 'ru-RU' : 'uz-UZ',
                { year: 'numeric', month: 'long', day: 'numeric' }
              )}
            </span>
          </div>
        </header>

        {/* Content — sahifa animatsiyasi */}
        <main className="admin-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}