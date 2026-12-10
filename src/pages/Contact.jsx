import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

/* ---------- Inline SVG ikonkalar ---------- */
const IconMapPin = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const IconPhone = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);

const IconMail = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </svg>
);

const IconClock = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

const IconCheck = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const IconSend = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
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

/* ---------- Telefon formatlash ---------- */
function formatPhone(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 9);
  const parts = [
    digits.slice(0, 2),
    digits.slice(2, 5),
    digits.slice(5, 7),
    digits.slice(7, 9),
  ].filter(Boolean);
  return parts.join(' ');
}

/* ---------- Validatsiya ---------- */
function validate({ name, phone, message }, t) {
  const errors = {};

  if (!name.trim() || name.trim().length < 2) {
    errors.name = t('form_err_name', "Ismingizni kiriting (kamida 2 harf)");
  }

  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length !== 9) {
    errors.phone = t('form_err_phone', "Telefon raqam to'liq emas");
  }

  if (!message.trim() || message.trim().length < 10) {
    errors.message = t('form_err_message', "Xabar kamida 10 belgi bo'lishi kerak");
  }

  return errors;
}

/* ============================================================
   Asosiy Contact komponenti
   ============================================================ */
export default function Contact() {
  const { t } = useLanguage();

  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  /* ---------- Input o'zgarishi ---------- */
  const handleChange = (field) => (e) => {
    const value = field === 'phone' ? formatPhone(e.target.value) : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  /* ---------- Yuborish ---------- */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const nextErrors = validate(form, t);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);

    // Demo: backend o'rniga 900ms kechikish
    await new Promise((r) => setTimeout(r, 900));

    setSubmitting(false);
    setSuccess(true);
    setForm({ name: '', phone: '', message: '' });

    // 5 soniyadan keyin muvaffaqiyat xabari yopiladi
    setTimeout(() => setSuccess(false), 5000);
  };

  /* ---------- Info kartalar ---------- */
  const INFO_CARDS = [
    {
      icon: <IconMapPin />,
      labelKey: 'contact_address_label',
      valueKey: 'contact_address',
    },
    {
      icon: <IconPhone />,
      labelKey: 'contact_phone_label',
      value: '+998 90 123 45 67',
      href: 'tel:+998901234567',
    },
    {
      icon: <IconMail />,
      labelKey: 'contact_email_label',
      value: 'info@zirostom.uz',
      href: 'mailto:info@zirostom.uz',
    },
    {
      icon: <IconClock />,
      labelKey: 'contact_hours_label',
      valueKey: 'contact_hours',
    },
  ];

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
          <h1>{t('contact_title')}</h1>
          <p>{t('contact_subtitle')}</p>
        </motion.div>
      </section>

      {/* ============================================================
          2. GRID: info + forma
          ============================================================ */}
      <section className="section" style={{ paddingTop: '1.5rem' }}>
        <div className="container">
          <div className="contact-grid">
            {/* ---------- Chap: info kartalar ---------- */}
            <motion.div
              className="contact-info"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{
                visible: { transition: { staggerChildren: 0.08 } },
              }}
            >
              {INFO_CARDS.map((card, i) => {
                const content = (
                  <>
                    <div className="contact-card__icon" aria-hidden="true">
                      {card.icon}
                    </div>
                    <div>
                      <div className="contact-card__label">{t(card.labelKey)}</div>
                      <div className="contact-card__value">
                        {card.valueKey ? t(card.valueKey) : card.value}
                      </div>
                    </div>
                  </>
                );

                return (
                  <motion.div
                    key={card.labelKey}
                    className="card contact-card"
                    variants={{
                      hidden: { opacity: 0, x: -20 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: {
                          delay: i * 0.08,
                          duration: 0.5,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      },
                    }}
                  >
                    {card.href ? (
                      <a
                        href={card.href}
                        style={{
                          display: 'flex',
                          gap: '1rem',
                          alignItems: 'flex-start',
                          width: '100%',
                        }}
                      >
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </motion.div>
                );
              })}
            </motion.div>

            {/* ---------- O'ng: forma ---------- */}
            <motion.div
              className="contact-form"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3>{t('contact_form_title')}</h3>

              {/* Muvaffaqiyat xabari */}
              <AnimatePresence>
                {success && (
                  <motion.div
                    className="form-success"
                    initial={{ opacity: 0, y: -10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.96 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}
                  >
                    <IconCheck />
                    <span>{t('contact_form_success')}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} noValidate>
                {/* Ism */}
                <div className="form-field">
                  <label htmlFor="contact-name">{t('contact_form_name')}</label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Alisher Navoiy"
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && (
                    <small style={{ color: 'var(--c-danger)', fontSize: '0.82rem' }}>
                      {errors.name}
                    </small>
                  )}
                </div>

                {/* Telefon */}
                <div className="form-field">
                  <label htmlFor="contact-phone">{t('contact_form_phone')}</label>
                  <div style={{ position: 'relative' }}>
                    <span
                      style={{
                        position: 'absolute',
                        left: '1rem',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        fontWeight: 600,
                        color: 'var(--c-muted)',
                        pointerEvents: 'none',
                      }}
                    >
                      +998
                    </span>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange('phone')}
                      placeholder="90 123 45 67"
                      autoComplete="tel"
                      inputMode="numeric"
                      style={{ paddingLeft: '4.2rem' }}
                      aria-invalid={!!errors.phone}
                    />
                  </div>
                  {errors.phone && (
                    <small style={{ color: 'var(--c-danger)', fontSize: '0.82rem' }}>
                      {errors.phone}
                    </small>
                  )}
                </div>

                {/* Xabar */}
                <div className="form-field">
                  <label htmlFor="contact-message">{t('contact_form_message')}</label>
                  <textarea
                    id="contact-message"
                    value={form.message}
                    onChange={handleChange('message')}
                    rows={5}
                    placeholder={`${t('contact_form_message')}...`}
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && (
                    <small style={{ color: 'var(--c-danger)', fontSize: '0.82rem' }}>
                      {errors.message}
                    </small>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn--primary btn--block"
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <span className="spinner" />
                      {t('common_loading')}
                    </>
                  ) : (
                    <>
                      <IconSend />
                      {t('contact_form_send')}
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================
          3. XARITA (placeholder)
          ============================================================ */}
      <section className="section section--soft" style={{ paddingTop: 0 }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2
              className="section__title"
              style={{ marginBottom: '1.5rem', textAlign: 'center' }}
            >
              {t('contact_map_title')}
            </h2>

            <div
              style={{
                position: 'relative',
                borderRadius: 'var(--r-xl)',
                overflow: 'hidden',
                aspectRatio: '16 / 7',
                background:
                  'linear-gradient(135deg, var(--c-primary-soft), var(--c-bg-3))',
                display: 'grid',
                placeItems: 'center',
                boxShadow: 'var(--sh-lg)',
                border: '1px solid var(--c-line)',
              }}
            >
              {/* Grid naqsh */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage:
                    'linear-gradient(var(--c-line) 1px, transparent 1px), linear-gradient(90deg, var(--c-line) 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                  opacity: 0.6,
                }}
                aria-hidden="true"
              />

              <div style={{ position: 'relative', textAlign: 'center', padding: '1.5rem' }}>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    margin: '0 auto 1rem',
                    display: 'grid',
                    placeItems: 'center',
                    borderRadius: '50%',
                    background: 'var(--c-primary)',
                    color: '#fff',
                    boxShadow: 'var(--sh-brand)',
                    animation: 'pulse 2.4s ease-in-out infinite',
                  }}
                >
                  <IconMapPin />
                </div>
                <p style={{ fontWeight: 600, color: 'var(--c-ink)' }}>
                  {t('contact_address')}
                </p>
                <p style={{ fontSize: '0.88rem', marginTop: '0.35rem' }}>
                  Google Maps / Yandex Maps embed
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}