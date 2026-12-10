import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

/* ---------- Inline SVG ikonkalar ---------- */
const IconUsers = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const IconCalendar = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);

const IconMoney = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="6" width="20" height="12" rx="2" />
    <circle cx="12" cy="12" r="2" />
    <path d="M6 12h.01M18 12h.01" />
  </svg>
);

const IconStar = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2l2.9 6.3 6.9.7-5.1 4.7 1.4 6.8L12 17.2 5.9 20.5l1.4-6.8L2.2 9l6.9-.7L12 2z" />
  </svg>
);

const IconTrendUp = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m22 7-8.5 8.5-5-5L2 17" />
    <path d="M16 7h6v6" />
  </svg>
);

const IconTrendDown = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m22 17-8.5-8.5-5 5L2 7" />
    <path d="M16 17h6v-6" />
  </svg>
);

const IconArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

/* ============================================================
   Demo ma'lumotlar — keyinchalik API bilan almashtiriladi
   ============================================================ */
const STATS_DATA = [
  {
    key: 'dashboard_card_patients',
    value: '1 248',
    delta: '+12.5%',
    up: true,
    icon: <IconUsers />,
    iconClass: 'primary',
  },
  {
    key: 'dashboard_card_appointments',
    value: '18',
    delta: '+3',
    up: true,
    icon: <IconCalendar />,
    iconClass: 'accent',
  },
  {
    key: 'dashboard_card_revenue',
    value: '48.6 mln',
    delta: '+8.2%',
    up: true,
    icon: <IconMoney />,
    iconClass: 'success',
  },
  {
    key: 'dashboard_card_rating',
    value: '4.9 / 5',
    delta: '-0.1',
    up: false,
    icon: <IconStar />,
    iconClass: 'info',
  },
];

const RECENT_APPOINTMENTS = [
  { id: 1, patient: 'Ali Valiyev', service: 'Tish oqartirish', date: '14:30', status: 'confirmed' },
  { id: 2, patient: 'Malika Yusupova', service: 'Tish tozalash', date: '15:00', status: 'done' },
  { id: 3, patient: 'Sardor Karimov', service: 'Implantatsiya', date: '15:45', status: 'pending' },
  { id: 4, patient: 'Nilufar Rahimova', service: 'Koronka', date: '16:30', status: 'confirmed' },
  { id: 5, patient: 'Bobur Toshmatov', service: 'Breketlar', date: '17:15', status: 'pending' },
];

/* Status → badge class + tarjima kaliti */
const STATUS_MAP = {
  confirmed: { class: 'badge--info', key: 'dashboard_status_confirmed' },
  pending: { class: 'badge--warning', key: 'dashboard_status_pending' },
  done: { class: 'badge--success', key: 'dashboard_status_done' },
};

/* ---------- Animatsiya variantlari ---------- */
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Dashboard() {
  const { t } = useLanguage();
  const { user } = useAuth();

  const today = new Date().toLocaleDateString('uz-UZ', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <>
      {/* ============================================================
          Page head
          ============================================================ */}
      <motion.div
        className="admin-page-head"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1>
          {t('admin_welcome')}, {user?.username || 'Admin'} 👋
        </h1>
        <p>
          {t('dashboard_subtitle')} · <strong>{today}</strong>
        </p>
      </motion.div>

      {/* ============================================================
          Stat kartalar
          ============================================================ */}
      <motion.div
        className="admin-stats-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {STATS_DATA.map((stat) => (
          <motion.div
            key={stat.key}
            className="admin-stat-card"
            variants={cardVariants}
          >
            <div className="admin-stat-card__top">
              <span className="admin-stat-card__label">{t(stat.key)}</span>
              <div className={`admin-stat-card__icon admin-stat-card__icon--${stat.iconClass}`}>
                {stat.icon}
              </div>
            </div>
            <div className="admin-stat-card__value">{stat.value}</div>
            <div
              className={`admin-stat-card__delta ${
                stat.up ? 'admin-stat-card__delta--up' : 'admin-stat-card__delta--down'
              }`}
              style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}
            >
              {stat.up ? <IconTrendUp /> : <IconTrendDown />}
              <span>{stat.delta}</span>
              <span style={{ color: 'var(--c-muted)', fontWeight: 500, marginLeft: '0.25rem' }}>
                vs last month
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* ============================================================
          So'nggi qabullar jadvali
          ============================================================ */}
      <motion.div
        className="admin-panel"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="admin-panel__head">
          <h2 className="admin-panel__title">{t('dashboard_recent_title')}</h2>
          <Link
            to="/admin/users"
            className="btn btn--soft btn--sm"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
          >
            {t('admin_nav_users')}
            <IconArrowRight />
          </Link>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>{t('dashboard_recent_patient')}</th>
                <th>{t('dashboard_recent_service')}</th>
                <th>{t('dashboard_recent_date')}</th>
                <th>{t('dashboard_recent_status')}</th>
              </tr>
            </thead>
            <tbody>
              {RECENT_APPOINTMENTS.map((row, i) => {
                const status = STATUS_MAP[row.status];
                return (
                  <motion.tr
                    key={row.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: 0.4 + i * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <td style={{ fontWeight: 600 }}>{row.patient}</td>
                    <td>{row.service}</td>
                    <td style={{ color: 'var(--c-muted)' }}>{row.date}</td>
                    <td>
                      <span className={`badge ${status.class}`}>{t(status.key)}</span>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </>
  );
}
