import { useState } from 'react';
import { motion } from 'framer-motion';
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

/* ============================================================
   Demo ma'lumotlar — backend qo'shilganda almashtiriladi
   ============================================================ */
const MONTHS_UZ = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn', 'Iyl', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];
const MONTHS_RU = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];

/* Mijozlar oqimi (oylik) — 12 oy */
const PATIENTS_DATA = [82, 95, 110, 128, 140, 156, 168, 175, 162, 188, 205, 224];

/* Daromad (oylik, mln so'm) — 12 oy */
const REVENUE_DATA = [22.4, 25.8, 31.2, 34.5, 38.6, 41.2, 44.8, 47.5, 43.2, 51.8, 56.4, 62.1];

/* Eng ko'p sotilgan xizmatlar (top 5) */
const TOP_SERVICES = [
  { id: 'cleaning', titleKey: 'service_cleaning_title', percent: 34, count: 425 },
  { id: 'whitening', titleKey: 'service_whitening_title', percent: 26, count: 324 },
  { id: 'implant', titleKey: 'service_implant_title', percent: 18, count: 224 },
  { id: 'crown', titleKey: 'service_crown_title', percent: 12, count: 149 },
  { id: 'child', titleKey: 'service_child_title', percent: 10, count: 126 },
];

/* Umumiy ko'rsatkichlar */
const SUMMARY = [
  {
    key: 'stat_patients',
    value: '1 248',
    label: "Jami ro'yxatdan o'tgan",
    icon: <IconUsers />,
    iconClass: 'primary',
  },
  {
    key: 'dashboard_card_appointments',
    value: '324',
    label: "Bu oy qabullar",
    icon: <IconCalendar />,
    iconClass: 'accent',
  },
  {
    key: 'dashboard_card_revenue',
    value: '62.1 mln',
    label: "Dekabr daromadi",
    icon: <IconMoney />,
    iconClass: 'success',
  },
];

/* ---------- Animatsiya variantlari ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ============================================================
   Bar Chart komponenti (qayta ishlatiladi)
   ============================================================ */
function BarChart({ data, labels, unit = '', delay = 0 }) {
  const max = Math.max(...data);
  const [hovered, setHovered] = useState(null);

  return (
    <div className="chart-bars">
      {data.map((value, i) => {
        const heightPct = (value / max) * 100;
        return (
          <div
            key={i}
            className="chart-bar"
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{ position: 'relative', cursor: 'pointer' }}
          >
            {/* Tooltip */}
            {hovered === i && (
              <motion.div
                initial={{ opacity: 0, y: 4, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.15 }}
                style={{
                  position: 'absolute',
                  bottom: `calc(${heightPct}% + 28px)`,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'var(--c-ink)',
                  color: '#fff',
                  padding: '0.35rem 0.7rem',
                  borderRadius: 'var(--r-sm)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  zIndex: 5,
                  pointerEvents: 'none',
                  boxShadow: 'var(--sh-md)',
                }}
              >
                {value}{unit}
              </motion.div>
            )}

            <div
              className="chart-bar__value"
              style={{ opacity: hovered === i ? 1 : 0.5 }}
            >
              {value}
              {unit}
            </div>

            <div
              className="chart-bar__fill"
              style={{
                height: `${heightPct}%`,
                animationDelay: `${delay + i * 0.04}s`,
                opacity: hovered === null || hovered === i ? 1 : 0.55,
                transition: 'opacity 0.2s ease',
              }}
            />

            <div className="chart-bar__label">{labels[i]}</div>
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================
   Sahifa
   ============================================================ */
export default function Statistics() {
  const { t, lang } = useLanguage();

  const months = lang === 'ru' ? MONTHS_RU : MONTHS_UZ;

  return (
    <>
      {/* ---------- Page head ---------- */}
      <motion.div
        className="admin-page-head"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1>{t('statistics_title')}</h1>
        <p>{t('statistics_subtitle')}</p>
      </motion.div>

      {/* ---------- Summary kartalar ---------- */}
      <motion.div
        className="admin-stats-grid"
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.08 } },
        }}
      >
        {SUMMARY.map((item) => (
          <motion.div
            key={item.key}
            className="admin-stat-card"
            variants={fadeUp}
          >
            <div className="admin-stat-card__top">
              <span className="admin-stat-card__label">{t(item.key)}</span>
              <div className={`admin-stat-card__icon admin-stat-card__icon--${item.iconClass}`}>
                {item.icon}
              </div>
            </div>
            <div className="admin-stat-card__value">{item.value}</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--c-muted)' }}>
              {item.label}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* ---------- Mijozlar oqimi chart ---------- */}
      <motion.div
        className="admin-panel"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
      >
        <div className="admin-panel__head">
          <h2 className="admin-panel__title">{t('statistics_chart_patients')}</h2>
          <span className="badge badge--success">↑ +24.6%</span>
        </div>
        <BarChart data={PATIENTS_DATA} labels={months} unit="" delay={0} />
      </motion.div>

      {/* ---------- Daromad chart ---------- */}
      <motion.div
        className="admin-panel"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
      >
        <div className="admin-panel__head">
          <h2 className="admin-panel__title">{t('statistics_chart_revenue')}</h2>
          <span className="badge badge--success">↑ +12.3%</span>
        </div>
        <BarChart data={REVENUE_DATA} labels={months} unit=" mln" delay={0.1} />
      </motion.div>

      {/* ---------- Eng ko'p sotilgan xizmatlar ---------- */}
      <motion.div
        className="admin-panel"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
      >
        <div className="admin-panel__head">
          <h2 className="admin-panel__title">{t('statistics_top_services')}</h2>
        </div>

        <div className="progress-list">
          {TOP_SERVICES.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: i * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="progress-row__head">
                <span>{t(service.titleKey)}</span>
                <span style={{ color: 'var(--c-muted)', fontWeight: 500 }}>
                  {service.count} · <strong style={{ color: 'var(--c-ink)' }}>{service.percent}%</strong>
                </span>
              </div>
              <div className="progress-row__track">
                <div
                  className="progress-row__bar"
                  style={{
                    width: `${service.percent * 2.5}%`,
                    maxWidth: '100%',
                    animationDelay: `${i * 0.08}s`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </>
  );
}