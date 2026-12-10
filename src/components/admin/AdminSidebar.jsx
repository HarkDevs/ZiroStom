import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

/* ---------- Inline SVG ikonkalar ---------- */
const IconDashboard = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="9" rx="1" />
    <rect x="14" y="3" width="7" height="5" rx="1" />
    <rect x="14" y="12" width="7" height="9" rx="1" />
    <rect x="3" y="16" width="7" height="5" rx="1" />
  </svg>
);

const IconChart = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3v18h18" />
    <path d="M18 17V9M13 17V5M8 17v-3" />
  </svg>
);

const IconUsers = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const IconSettings = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
  </svg>
);

const IconLogout = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <path d="m16 17 5-5-5-5M21 12H9" />
  </svg>
);

/* ---------- Nav konfiguratsiyasi ---------- */
const NAV_ITEMS = [
  { to: '/admin/dashboard', key: 'admin_nav_dashboard', icon: <IconDashboard /> },
  { to: '/admin/statistics', key: 'admin_nav_statistics', icon: <IconChart /> },
  { to: '/admin/users', key: 'admin_nav_users', icon: <IconUsers /> },
  { to: '/admin/settings', key: 'admin_nav_settings', icon: <IconSettings /> },
];

export default function AdminSidebar({ isOpen = false, onNavigate }) {
  const { t } = useLanguage();
  const { user, logout } = useAuth();

  const initial = (user?.username || 'A').charAt(0).toUpperCase();

  return (
    <aside className={`admin-sidebar ${isOpen ? 'is-open' : ''}`}>
      {/* Brand */}
      <div className="admin-sidebar__brand">
        <span className="brand__mark" style={{ width: 34, height: 34, fontSize: '0.95rem' }}>
          Z
        </span>
        <span>
          Ziro<span style={{ color: 'var(--c-primary-light)' }}>Stom</span>
        </span>
      </div>

      {/* Nav */}
      <nav className="admin-sidebar__nav" aria-label="Admin navigation">
        {NAV_ITEMS.map((item, i) => (
          <motion.div
            key={item.to}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: i * 0.06,
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <NavLink
              to={item.to}
              onClick={onNavigate}
              className={({ isActive }) =>
                `admin-nav-link ${isActive ? 'is-active' : ''}`
              }
            >
              <span aria-hidden="true" style={{ display: 'flex' }}>
                {item.icon}
              </span>
              <span>{t(item.key)}</span>
            </NavLink>
          </motion.div>
        ))}
      </nav>

      {/* Footer: user + logout */}
      <div className="admin-sidebar__footer">
        <div className="admin-user">
          <div className="admin-user__avatar" aria-hidden="true">
            {initial}
          </div>
          <div className="admin-user__info">
            <div className="admin-user__name">{user?.username || 'Admin'}</div>
            <div className="admin-user__role">Administrator</div>
          </div>
        </div>

        <button
          type="button"
          className="admin-logout-btn"
          onClick={logout}
          aria-label={t('admin_logout')}
        >
          <IconLogout />
          <span>{t('admin_logout')}</span>
        </button>
      </div>
    </aside>
  );
}