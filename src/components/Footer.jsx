import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { services } from '../data/services';

/* ---------- Inline SVG ikonkalar ---------- */
const IconPhone = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);

const IconMail = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </svg>
);

const IconMapPin = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const IconClock = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

/* ---------- Framer Motion variants ---------- */
const colVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const QUICK_LINKS = [
  { to: '/', key: 'nav_home' },
  { to: '/search', key: 'nav_search' },
  { to: '/about', key: 'nav_about' },
  { to: '/contact', key: 'nav_contact' },
];

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  // Footer'da faqat birinchi 4 ta xizmat ko'rsatamiz (joy tejash)
  const footerServices = services.slice(0, 4);

  return (
    <motion.footer
      className="site-footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="site-footer__grid">
        {/* ---------- 1. Brend ---------- */}
        <motion.div
          className="footer-col footer-about"
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={colVariants}
        >
          <Link to="/" className="brand" style={{ color: '#fff' }}>
            <span className="brand__mark">Z</span>
            <span className="brand__text" style={{ color: '#fff' }}>
              Ziro<span style={{ color: 'var(--c-primary-light)' }}>Stom</span>
            </span>
          </Link>
          <p>{t('footer_about')}</p>
        </motion.div>

        {/* ---------- 2. Tezkor havolalar ---------- */}
        <motion.div
          className="footer-col"
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={colVariants}
        >
          <h4 className="footer-col__title">{t('footer_quick_links')}</h4>
          {QUICK_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="footer-link">
              {t(link.key)}
            </Link>
          ))}
        </motion.div>

        {/* ---------- 3. Xizmatlar ---------- */}
        <motion.div
          className="footer-col"
          custom={2}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={colVariants}
        >
          <h4 className="footer-col__title">{t('footer_services')}</h4>
          {footerServices.map((service) => (
            <Link
              key={service.id}
              to="/search"
              className="footer-link"
            >
              {t(service.titleKey)}
            </Link>
          ))}
        </motion.div>

        {/* ---------- 4. Aloqa ---------- */}
        <motion.div
          className="footer-col"
          custom={3}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={colVariants}
        >
          <h4 className="footer-col__title">{t('footer_contact')}</h4>

          <div className="footer-contact-item">
            <IconMapPin />
            <span>{t('contact_address')}</span>
          </div>

          <a
            href="tel:+998901234567"
            className="footer-contact-item"
            style={{ color: 'inherit' }}
          >
            <IconPhone />
            <span>+998 90 123 45 67</span>
          </a>

          <a
            href="mailto:info@zirostom.uz"
            className="footer-contact-item"
            style={{ color: 'inherit' }}
          >
            <IconMail />
            <span>info@zirostom.uz</span>
          </a>

          <div className="footer-contact-item">
            <IconClock />
            <span>{t('contact_hours')}</span>
          </div>
        </motion.div>
      </div>

      {/* ---------- Pastki chiziq ---------- */}
      <div className="footer-bottom">
        <div className="container" style={{ padding: 0 }}>
          © {year} ZiroStom. {t('footer_rights')}{' '}
          <span style={{ margin: '0 0.35rem' }}>·</span>
          {t('footer_made_with')} <span className="heart">♥</span>
        </div>
      </div>
    </motion.footer>
  );
}