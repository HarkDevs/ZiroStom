import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { doctors } from '../data/doctors';
import DoctorCard from '../components/DoctorCard';

/* ---------- Inline SVG ikonkalar ---------- */
const IconShield = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z" />
  </svg>
);

const IconStar = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2l2.9 6.3 6.9.7-5.1 4.7 1.4 6.8L12 17.2 5.9 20.5l1.4-6.8L2.2 9l6.9-.7L12 2z" />
  </svg>
);

const IconHeart = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

const IconArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

/* ---------- Animatsiya variantlari ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ---------- Qadriyatlar ma'lumotlari ---------- */
const VALUES = [
  {
    icon: <IconShield />,
    titleKey: 'about_value_1',
    descKey: 'about_value_1_desc',
  },
  {
    icon: <IconStar />,
    titleKey: 'about_value_2',
    descKey: 'about_value_2_desc',
  },
  {
    icon: <IconHeart />,
    titleKey: 'about_value_3',
    descKey: 'about_value_3_desc',
  },
];

/* ---------- Timeline (bosqichlar) ---------- */
const TIMELINE = [
  { year: '2014', uz: 'Kichik klinika ochildi', ru: 'Открылась небольшая клиника' },
  { year: '2017', uz: 'Yangi uskunalar va implantatsiya', ru: 'Новое оборудование и имплантация' },
  { year: '2020', uz: '10 000+ mamnun mijoz', ru: '10 000+ довольных клиентов' },
  { year: '2023', uz: 'Zamonaviy markazga aylandik', ru: 'Стали современным центром' },
];

export default function About() {
  const { t, lang } = useLanguage();

  return (
    <>
      {/* ============================================================
          1. PAGE HERO
          ============================================================ */}
      <section className="page-hero">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="container"
        >
          <span className="eyebrow">ZiroStom</span>
          <h1>{t('about_title')}</h1>
          <p>{t('about_lead')}</p>
        </motion.div>
      </section>

      {/* ============================================================
          2. STORY (tarix)
          ============================================================ */}
      <section className="section">
        <div className="container">
          <div className="about-story">
            {/* Matn */}
            <motion.div
              className="about-story__text"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
            >
              <span className="eyebrow">{t('about_story_title')}</span>
              <h2>{t('about_story_title')}</h2>
              <p style={{ marginTop: '1rem' }}>{t('about_story_text')}</p>
            </motion.div>

            {/* Vizual */}
            <motion.div
              className="about-story__visual"
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* ============================================================
          3. VALUES (qadriyatlar)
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
            <span className="eyebrow">{t('about_values_title')}</span>
            <h2 className="section__title">{t('about_values_title')}</h2>
          </motion.div>

          <motion.div
            className="values-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {VALUES.map((value, i) => (
              <motion.div
                key={value.titleKey}
                className="card value-card"
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      delay: i * 0.1,
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
              >
                <div className="value-card__icon">{value.icon}</div>
                <h3 style={{ marginBottom: '0.5rem' }}>{t(value.titleKey)}</h3>
                <p style={{ fontSize: '0.94rem' }}>{t(value.descKey)}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================================
          4. TIMELINE (bosqichlar)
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
            <span className="eyebrow">Timeline</span>
            <h2 className="section__title">
              {lang === 'uz' ? "Yo'limiz bosqichlari" : 'Этапы нашего пути'}
            </h2>
          </motion.div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1.5rem',
              position: 'relative',
            }}
          >
            {TIMELINE.map((item, i) => (
              <motion.div
                key={item.year}
                className="card"
                style={{ padding: '1.5rem', position: 'relative' }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div
                  style={{
                    fontSize: '2rem',
                    fontWeight: 900,
                    letterSpacing: '-0.04em',
                    background:
                      'linear-gradient(135deg, var(--c-primary), var(--c-primary-light))',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '0.75rem',
                  }}
                >
                  {item.year}
                </div>
                <p style={{ fontSize: '0.95rem', color: 'var(--c-ink-2)' }}>
                  {lang === 'uz' ? item.uz : item.ru}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          5. TEAM (jamoa)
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
            <span className="eyebrow">{t('about_team_title')}</span>
            <h2 className="section__title">{t('about_team_title')}</h2>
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
          6. CTA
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
              {t('cta_button')}
              <IconArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}