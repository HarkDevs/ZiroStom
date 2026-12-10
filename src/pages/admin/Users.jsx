import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

/* ---------- Inline SVG ikonkalar ---------- */
const IconSearch = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

const IconX = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

const IconEmpty = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

/* ============================================================
   Demo ma'lumotlar — mijozlar
   ============================================================ */
const USERS = [
  { id: 1, name: 'Ali Valiyev', phone: '+998 90 111 22 33', visits: 8, last: '2025-12-10', status: 'active', color: '#0ea5a4' },
  { id: 2, name: 'Malika Yusupova', phone: '+998 91 222 33 44', visits: 12, last: '2025-12-09', status: 'active', color: '#3b82f6' },
  { id: 3, name: 'Sardor Karimov', phone: '+998 93 333 44 55', visits: 3, last: '2025-12-08', status: 'active', color: '#f59e0b' },
  { id: 4, name: 'Nilufar Rahimova', phone: '+998 94 444 55 66', visits: 5, last: '2025-11-28', status: 'inactive', color: '#10b981' },
  { id: 5, name: 'Bobur Toshmatov', phone: '+998 97 555 66 77', visits: 1, last: '2025-12-05', status: 'active', color: '#8b5cf6' },
  { id: 6, name: 'Dilnoza Ahmedova', phone: '+998 99 666 77 88', visits: 15, last: '2025-12-10', status: 'active', color: '#ef4444' },
  { id: 7, name: 'Jasur Ergashev', phone: '+998 90 777 88 99', visits: 2, last: '2025-10-15', status: 'inactive', color: '#0ea5a4' },
  { id: 8, name: 'Zulfiya Nazarova', phone: '+998 88 888 99 00', visits: 7, last: '2025-12-03', status: 'active', color: '#3b82f6' },
  { id: 9, name: 'Rustam Qodirov', phone: '+998 71 123 45 67', visits: 4, last: '2025-11-20', status: 'inactive', color: '#f59e0b' },
  { id: 10, name: 'Gulnora Sobirova', phone: '+998 93 456 78 90', visits: 10, last: '2025-12-10', status: 'active', color: '#10b981' },
];

/* Status filter tugmalari */
const FILTERS = [
  { id: 'all', key: 'common_all' },
  { id: 'active', key: 'users_status_active' },
  { id: 'inactive', key: 'users_status_inactive' },
];

/* Avatar boshlang'ich harflar */
function getInitials(name) {
  return name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

/* Sanani formatlash: 2025-12-10 → 10.12.2025 */
function formatDate(iso) {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}

export default function Users() {
  const { t } = useLanguage();

  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const inputRef = useRef(null);

  /* ---------- Debounce ---------- */
  useEffect(() => {
    const id = setTimeout(() => setDebouncedQuery(query.trim().toLowerCase()), 250);
    return () => clearTimeout(id);
  }, [query]);

  /* ---------- Filtrlangan mijozlar ---------- */
  const filtered = useMemo(() => {
    return USERS.filter((user) => {
      const matchesStatus = filter === 'all' || user.status === filter;
      const matchesQuery =
        !debouncedQuery ||
        user.name.toLowerCase().includes(debouncedQuery) ||
        user.phone.replace(/\s/g, '').includes(debouncedQuery.replace(/\s/g, ''));
      return matchesStatus && matchesQuery;
    });
  }, [debouncedQuery, filter]);

  const handleClear = () => {
    setQuery('');
    setDebouncedQuery('');
    inputRef.current?.focus();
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
        <h1>{t('users_title')}</h1>
        <p>{t('users_subtitle')}</p>
      </motion.div>

      {/* ---------- Panel: qidiruv + filter ---------- */}
      <motion.div
        className="admin-panel"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="admin-panel__head">
          {/* Qidiruv input */}
          <div style={{ position: 'relative', flex: 1, maxWidth: 360 }}>
            <span
              style={{
                position: 'absolute',
                left: '0.9rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--c-muted)',
                pointerEvents: 'none',
              }}
            >
              <IconSearch />
            </span>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('users_search_placeholder')}
              aria-label={t('users_search_placeholder')}
              style={{
                width: '100%',
                padding: '0.7rem 2.4rem 0.7rem 2.6rem',
                borderRadius: 'var(--r-md)',
                border: '2px solid var(--c-line)',
                background: '#fff',
                fontSize: '0.92rem',
                outline: 'none',
                transition: 'border-color 180ms, box-shadow 180ms',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'var(--c-primary)';
                e.target.style.boxShadow = '0 0 0 4px var(--c-primary-soft)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'var(--c-line)';
                e.target.style.boxShadow = 'none';
              }}
            />
            <AnimatePresence>
              {query && (
                <motion.button
                  type="button"
                  onClick={handleClear}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.15 }}
                  aria-label="Clear search"
                  style={{
                    position: 'absolute',
                    right: '0.6rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: 28,
                    height: 28,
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
          </div>

          {/* Status filter */}
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`search-tab ${filter === item.id ? 'is-active' : ''}`}
                aria-pressed={filter === item.id}
                style={{ fontSize: '0.85rem', padding: '0.5rem 1rem' }}
              >
                {t(item.key)}
              </button>
            ))}
          </div>
        </div>

        {/* ---------- Jadval ---------- */}
        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div
              key={`table-${filter}-${debouncedQuery}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="admin-table-wrap"
            >
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>{t('users_col_name')}</th>
                    <th>{t('users_col_phone')}</th>
                    <th>{t('users_col_visits')}</th>
                    <th>{t('users_col_last')}</th>
                    <th>{t('users_col_status')}</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((user, i) => (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: i * 0.03,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                          <div
                            style={{
                              width: 34,
                              height: 34,
                              borderRadius: '50%',
                              background: `linear-gradient(135deg, ${user.color}33, ${user.color}77)`,
                              color: user.color,
                              display: 'grid',
                              placeItems: 'center',
                              fontWeight: 700,
                              fontSize: '0.78rem',
                              flexShrink: 0,
                            }}
                            aria-hidden="true"
                          >
                            {getInitials(user.name)}
                          </div>
                          <span style={{ fontWeight: 600 }}>{user.name}</span>
                        </div>
                      </td>
                      <td style={{ color: 'var(--c-muted)' }}>{user.phone}</td>
                      <td>
                        <span style={{ fontWeight: 700 }}>{user.visits}</span>
                      </td>
                      <td style={{ color: 'var(--c-muted)' }}>{formatDate(user.last)}</td>
                      <td>
                        <span
                          className={`badge ${
                            user.status === 'active' ? 'badge--success' : 'badge--muted'
                          }`}
                        >
                          {user.status === 'active'
                            ? t('users_status_active')
                            : t('users_status_inactive')}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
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
              <h3 style={{ marginBottom: '0.4rem', color: 'var(--c-ink)' }}>
                {t('search_no_results')}
              </h3>
              <p style={{ fontSize: '0.9rem' }}>
                {debouncedQuery
                  ? `"${debouncedQuery}" — ${t('search_no_results').toLowerCase()}`
                  : t('users_search_placeholder')}
              </p>
              {(query || filter !== 'all') && (
                <button
                  type="button"
                  className="btn btn--soft"
                  style={{ marginTop: '1rem' }}
                  onClick={() => {
                    handleClear();
                    setFilter('all');
                  }}
                >
                  {t('common_cancel')}
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ---------- Natija soni ---------- */}
        {filtered.length > 0 && (
          <div
            style={{
              marginTop: '1rem',
              fontSize: '0.85rem',
              color: 'var(--c-muted)',
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <span>
              <strong style={{ color: 'var(--c-ink)' }}>{filtered.length}</strong> /{' '}
              {USERS.length}
            </span>
            <span>{t('users_subtitle')}</span>
          </div>
        )}
      </motion.div>
    </>
  );
}