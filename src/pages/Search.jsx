import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { services } from '../data/services';
import { doctors } from '../data/doctors';
import ServiceCard from '../components/ServiceCard';
import DoctorCard from '../components/DoctorCard';

/* ---------- Inline SVG ikonkalar ---------- */
const IconSearch = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

const IconX = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

const IconEmpty = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.3-4.3M8 11h6" />
  </svg>
);

/* ---------- Filter tablari ---------- */
const TABS = [
  { id: 'all', key: 'search_filter_all' },
  { id: 'services', key: 'search_filter_services' },
  { id: 'doctors', key: 'search_filter_doctors' },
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

export default function Search() {
  const { t, lang } = useLanguage();

  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [tab, setTab] = useState('all');
  const inputRef = useRef(null);

  /* ---------- Debounce (250ms) ---------- */
  useEffect(() => {
    const id = setTimeout(() => setDebouncedQuery(query.trim().toLowerCase()), 250);
    return () => clearTimeout(id);
  }, [query]);

  /* ---------- Sahifa ochilganda inputga fokus ---------- */
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  /* ---------- Filtrlangan natijalar ---------- */
  const filteredServices = useMemo(() => {
    if (!debouncedQuery) return services;
    return services.filter((s) => {
      const title = t(s.titleKey).toLowerCase();
      const desc = t(s.descKey).toLowerCase();
      return title.includes(debouncedQuery) || desc.includes(debouncedQuery);
    });
  }, [debouncedQuery, t, lang]); // lang dependency — til o'zgarsa qayta filtrlanadi

  const filteredDoctors = useMemo(() => {
    if (!debouncedQuery) return doctors;
    return doctors.filter((d) => {
      const name = d.name.toLowerCase();
      const role = t(d.roleKey).toLowerCase();
      return name.includes(debouncedQuery) || role.includes(debouncedQuery);
    });
  }, [debouncedQuery, t, lang]);

  /* ---------- Ko'rsatiladigan natijalar (tabga qarab) ---------- */
  const showServices = tab === 'all' || tab === 'services';
  const showDoctors = tab === 'all' || tab === 'doctors';

  const servicesToShow = showServices ? filteredServices : [];
  const doctorsToShow = showDoctors ? filteredDoctors : [];

  const totalResults = servicesToShow.length + doctorsToShow.length;

  /* ---------- Clear ---------- */
  const handleClear = () => {
    setQuery('');
    setDebouncedQuery('');
    inputRef.current?.focus();
  };

  return (
    <div className="section">
      <div className="container">
        {/* ---------- Sarlavha ---------- */}
        <motion.div
          className="page-hero"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          style={{ paddingBottom: 0 }}
        >
          <h1>{t('search_title')}</h1>
          <p style={{ marginTop: '0.75rem' }}>{t('search_placeholder')}</p>
        </motion.div>

        {/* ---------- Qidiruv input ---------- */}
        <motion.div
          className="search-bar"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="search-bar__icon">
            <IconSearch />
          </span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search_placeholder')}
            aria-label={t('search_placeholder')}
            autoComplete="off"
          />
          <AnimatePresence>
            {query && (
              <motion.button
                type="button"
                onClick={handleClear}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.18 }}
                aria-label="Clear search"
                style={{
                  position: 'absolute',
                  right: '0.75rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: 'var(--c-bg-3)',
                  display: 'grid',
                  placeItems: 'center',
                  color: 'var(--c-muted)',
                }}
              >
                <IconX />
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ---------- Tab filtri ---------- */}
        <motion.div
          className="search-tabs"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`search-tab ${tab === item.id ? 'is-active' : ''}`}
              onClick={() => setTab(item.id)}
              aria-pressed={tab === item.id}
            >
              {t(item.key)}
            </button>
          ))}
        </motion.div>

        {/* ---------- Natija soni ---------- */}
        <AnimatePresence mode="wait">
          {debouncedQuery && (
            <motion.p
              key={`count-${totalResults}`}
              className="search-results-count"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
            >
              <strong>{totalResults}</strong> {t('search_results_count')}
            </motion.p>
          )}
        </AnimatePresence>

        {/* ---------- Natijalar ---------- */}
        <AnimatePresence mode="wait">
          {totalResults > 0 ? (
            <motion.div
              key={`results-${tab}-${debouncedQuery}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* Xizmatlar */}
              {servicesToShow.length > 0 && (
                <>
                  {tab === 'all' && (
                    <h3
                      className="search-section-title"
                      style={{
                        margin: '1.5rem 0 1rem',
                        fontSize: '1.1rem',
                        fontWeight: 700,
                      }}
                    >
                      {t('search_filter_services')}
                    </h3>
                  )}
                  <div className="services-grid" style={{ marginBottom: '2rem' }}>
                    {servicesToShow.map((s, i) => (
                      <ServiceCard key={s.id} service={s} index={i} />
                    ))}
                  </div>
                </>
              )}

              {/* Shifokorlar */}
              {doctorsToShow.length > 0 && (
                <>
                  {tab === 'all' && (
                    <h3
                      className="search-section-title"
                      style={{
                        margin: '1.5rem 0 1rem',
                        fontSize: '1.1rem',
                        fontWeight: 700,
                      }}
                    >
                      {t('search_filter_doctors')}
                    </h3>
                  )}
                  <div className="doctors-grid">
                    {doctorsToShow.map((d, i) => (
                      <DoctorCard key={d.id} doctor={d} index={i} />
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          ) : (
            /* ---------- Empty state ---------- */
            <motion.div
              key="empty"
              className="empty-state"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="empty-state__icon">
                <IconEmpty />
              </div>
              <h3 style={{ marginBottom: '0.5rem', color: 'var(--c-ink)' }}>
                {t('search_no_results')}
              </h3>
              <p style={{ fontSize: '0.94rem' }}>
                {debouncedQuery
                  ? `"${debouncedQuery}" — ${t('search_no_results').toLowerCase()}`
                  : t('search_placeholder')}
              </p>
              {debouncedQuery && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="btn btn--soft"
                  style={{ marginTop: '1rem' }}
                >
                  {t('common_cancel')}
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}