import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { services } from '../data/services';
import { doctors } from '../data/doctors';
import ServiceCard from '../components/ServiceCard';
import DoctorCard from '../components/DoctorCard';

/* ---------- Inline SVG ikonkalar ---------- */
const IconArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const IconCalendar = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);

const IconStar = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M12 2l2.9 6.3 6.9.7-5.1 4.7 1.4 6.8L12 17.2 5.9 20.5l1.4-6.8L2.2 9l6.9-.7L12 2z" />
  </svg>
);

/* ---------- Umumiy animatsiya variantlari ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

/* ---------- "Why us" ma'lumotlari ---------- */
const WHY_ITEMS = [
  { titleKey: 'why_1_title', descKey: 'why_1_desc' },
  { titleKey: 'why_2_title', descKey: 'why_2_desc' },
  { titleKey: 'why_3_title', descKey: 'why_3_desc' },
  { titleKey: 'why_4_title', descKey: 'why_4_desc' },
];

/* ---------- Stats ma'lumotlari ---------- */
const STATS = [
  { value: '15 000+', key: 'stat_patients' },
  { value: '12', key: 'stat_doctors' },
  { value: '10+', key: 'stat_years' },
  { value: '20+', key: 'stat_services' },
];

export default function Main() {
  const { t } = useLanguage();

  return (
    <>
      {/* ============================================================
          1. HERO
          ============================================================ */}
      <section className="hero">
        <div className="hero__inner">
          <motion.div
            className="hero__content"
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            <motion.span className="eyebrow" variants={fadeUp}>
              {t('hero_badge')}
            </motion.span>
            <motion.h1 className="hero__title" variants={fadeUp}>
              {t('hero_title')}
            </motion.h1>
            <motion.p className="hero__subtitle" variants={fadeUp}>
              {t('hero_subtitle')}
            </motion.p>
            <motion.div className="hero__actions" variants={fadeUp}>
              <Link to="/contact" className="btn btn--primary btn--lg">
                <IconCalendar />
                {t('hero_cta_book')}
              </Link>
              <Link to="/about" className="btn btn--ghost btn--lg">
                {t('hero_cta_learn')}
                <IconArrowRight />
              </Link>
            </motion.div>
          </motion.div>

          {/* Visual placeholder */}
          <motion.div
            className="hero__visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero__badge">
              <div className="hero__badge-icon">
                <IconStar />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--c-ink)' }}>
                  4.9 / 5.0
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--c-muted)' }}>
                  1 200+ {t('stat_patients').toLowerCase()}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================
          2. SERVICES
          ============================================================ */}
      <section className="section section--soft" id="services">
        <div className="container">
          <motion.div
            className="section__head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
          >
            <span className="eyebrow">{t('services_title')}</span>
            <h2 className="section__title">{t('services_title')}</h2>
            <p className="section__subtitle">{t('services_subtitle')}</p>
          </motion.div>

          <div className="services-grid">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          3. WHY US
          ============================================================ */}
      <section className="section">
        <div className="container">
          <motion.div
            className="section__head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
          >
            <span className="eyebrow">ZiroStom</span>
            <h2 className="section__title">{t('why_title')}</h2>
          </motion.div>

          <div className="why-grid">
            {WHY_ITEMS.map((item, i) => (
              <motion.div
                key={item.titleKey}
                className="card why-card"
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      delay: i * 0.08,
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
              >
                <span className="why-card__num">0{i + 1}</span>
                <h3 className="why-card__title">{t(item.titleKey)}</h3>
                <p>{t(item.descKey)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          4. STATS BAND
          ============================================================ */}
      <section className="stats-band">
        <div className="stats-band__grid">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.key}
              className="stat"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                delay: i * 0.1,
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="stat__value">{stat.value}</div>
              <div className="stat__label">{t(stat.key)}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============================================================
          5. DOCTORS
          ============================================================ */}
      <section className="section section--soft">
        <div className="container">
          <motion.div
            className="section__head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
          >
            <span className="eyebrow">{t('doctors_title')}</span>
            <h2 className="section__title">{t('doctors_title')}</h2>
            <p className="section__subtitle">{t('doctors_subtitle')}</p>
          </motion.div>

          <div className="doctors-grid">
            {doctors.map((doctor, i) => (
              <DoctorCard key={doctor.id} doctor={doctor} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          6. CTA BAND
          ============================================================ */}
      <section className="cta-band">
        <div className="container">
          <motion.div
            className="cta-band__inner"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="cta-band__title">{t('cta_title')}</h2>
            <p className="cta-band__subtitle">{t('cta_subtitle')}</p>
            <Link to="/contact" className="btn btn--accent btn--lg">
              <IconCalendar />
              {t('cta_button')}
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}