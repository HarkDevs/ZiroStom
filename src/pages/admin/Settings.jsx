import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

/* ---------- Inline SVG ikonkalar ---------- */
const IconSave = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z" />
    <path d="M17 21v-8H7v8M7 3v5h8" />
  </svg>
);

const IconCheck = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

/* ---------- Animatsiya variantlari ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ============================================================
   Boshlang'ich sozlamalar (localStorage'dan tiklanadi)
   ============================================================ */
const STORAGE_KEY = 'zirostom_settings';

const DEFAULT_SETTINGS = {
  clinicName: 'ZiroStom',
  phone: '+998 90 123 45 67',
  email: 'info@zirostom.uz',
  address: "Toshkent sh., Chilonzor tumani, Bunyodkor ko'chasi 12",
  notifEmail: true,
  notifSms: false,
};

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

/* ---------- Toggle Switch komponenti ---------- */
function Toggle({ checked, onChange, label }) {
  return (
    <div className="toggle-switch">
      <span className="toggle-switch__label">{label}</span>
      <button
        type="button"
        className={`toggle-switch__track ${checked ? 'is-on' : ''}`}
        onClick={() => onChange(!checked)}
        role="switch"
        aria-checked={checked}
        aria-label={label}
      >
        <span className="toggle-switch__thumb" />
      </button>
    </div>
  );
}

/* ============================================================
   Asosiy Settings komponenti
   ============================================================ */
export default function Settings() {
  const { t, lang, setLang } = useLanguage();

  const [settings, setSettings] = useState(loadSettings);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  /* ---------- Muvaffaqiyat xabari 3s keyin yopiladi ---------- */
  useEffect(() => {
    if (!saved) return;
    const id = setTimeout(() => setSaved(false), 3000);
    return () => clearTimeout(id);
  }, [saved]);

  /* ---------- Field o'zgarishi ---------- */
  const updateField = (field) => (e) => {
    setSettings((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const updateToggle = (field) => (value) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
  };

  /* ---------- Saqlash ---------- */
  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 500));

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      /* ignore */
    }

    setSaving(false);
    setSaved(true);
  };

  return (
    <>
      {/* ---------- Page head ---------- */}
      <motion.div
        className="admin-page-head"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1>{t('settings_title')}</h1>
        <p>{t('settings_subtitle')}</p>
      </motion.div>

      {/* ---------- Muvaffaqiyat xabari ---------- */}
      <AnimatePresence>
        {saved && (
          <motion.div
            className="form-success"
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}
          >
            <IconCheck />
            <span>{t('settings_saved')}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============================================================
          Klinika ma'lumotlari
          ============================================================ */}
      <motion.div
        className="admin-panel"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <div className="admin-panel__head">
          <h2 className="admin-panel__title">{t('settings_title')}</h2>
        </div>

        <div className="settings-grid">
          {/* Klinika nomi */}
          <div className="form-field">
            <label htmlFor="clinic-name">{t('settings_clinic_name')}</label>
            <input
              id="clinic-name"
              type="text"
              value={settings.clinicName}
              onChange={updateField('clinicName')}
              placeholder="ZiroStom"
            />
          </div>

          {/* Telefon + Email (2 ustun) */}
          <div className="settings-row">
            <div className="form-field">
              <label htmlFor="clinic-phone">{t('settings_phone')}</label>
              <input
                id="clinic-phone"
                type="tel"
                value={settings.phone}
                onChange={updateField('phone')}
                placeholder="+998 90 123 45 67"
              />
            </div>
            <div className="form-field">
              <label htmlFor="clinic-email">{t('settings_email')}</label>
              <input
                id="clinic-email"
                type="email"
                value={settings.email}
                onChange={updateField('email')}
                placeholder="info@zirostom.uz"
              />
            </div>
          </div>

          {/* Manzil */}
          <div className="form-field">
            <label htmlFor="clinic-address">{t('settings_address')}</label>
            <textarea
              id="clinic-address"
              value={settings.address}
              onChange={updateField('address')}
              rows={2}
              style={{ minHeight: 70 }}
            />
          </div>
        </div>
      </motion.div>

      {/* ============================================================
          Til sozlamalari
          ============================================================ */}
      <motion.div
        className="admin-panel"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{ delay: 0.08 }}
      >
        <div className="admin-panel__head">
          <h2 className="admin-panel__title">{t('settings_language')}</h2>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '0.75rem',
            flexWrap: 'wrap',
          }}
        >
          {[
            { code: 'uz', label: "O'zbekcha", flag: '🇺🇿' },
            { code: 'ru', label: 'Русский', flag: '🇷🇺' },
          ].map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => setLang(item.code)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.85rem 1.4rem',
                borderRadius: 'var(--r-md)',
                border:
                  lang === item.code
                    ? '2px solid var(--c-primary)'
                    : '2px solid var(--c-line)',
                background:
                  lang === item.code ? 'var(--c-primary-soft)' : '#fff',
                fontWeight: 600,
                fontSize: '0.94rem',
                color:
                  lang === item.code ? 'var(--c-primary-dark)' : 'var(--c-ink-2)',
                transition: 'all 200ms ease',
                cursor: 'pointer',
              }}
              aria-pressed={lang === item.code}
            >
              <span style={{ fontSize: '1.3rem' }}>{item.flag}</span>
              <span>{item.label}</span>
              {lang === item.code && (
                <span style={{ marginLeft: '0.25rem', color: 'var(--c-primary)' }}>
                  <IconCheck />
                </span>
              )}
            </button>
          ))}
        </div>
        <p style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: 'var(--c-muted)' }}>
          {lang === 'uz'
            ? "Til o'zgarishi sayt bo'ylab darhol qo'llaniladi."
            : 'Изменение языка применяется по всему сайту мгновенно.'}
        </p>
      </motion.div>

      {/* ============================================================
          Bildirishnomalar
          ============================================================ */}
      <motion.div
        className="admin-panel"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{ delay: 0.16 }}
      >
        <div className="admin-panel__head">
          <h2 className="admin-panel__title">{t('settings_notifications')}</h2>
        </div>

        <Toggle
          checked={settings.notifEmail}
          onChange={updateToggle('notifEmail')}
          label={t('settings_notif_email')}
        />
        <Toggle
          checked={settings.notifSms}
          onChange={updateToggle('notifSms')}
          label={t('settings_notif_sms')}
        />
      </motion.div>

      {/* ============================================================
          Saqlash tugmasi
          ============================================================ */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{ delay: 0.24 }}
        style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}
      >
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => setSettings(loadSettings())}
          disabled={saving}
        >
          {t('common_cancel')}
        </button>
        <button
          type="button"
          className="btn btn--primary"
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? (
            <>
              <span className="spinner" />
              {t('common_loading')}
            </>
          ) : (
            <>
              <IconSave />
              {t('common_save')}
            </>
          )}
        </button>
      </motion.div>
    </>
  );
}