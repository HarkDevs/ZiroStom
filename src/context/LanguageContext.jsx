import { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';

/* ============================================================
   Tarjimalar lug'ati (UZ / RU)
   Yangi matn qo'shish uchun faqat shu obyektga kalit qo'shing.
   ============================================================ */
const translations = {
  uz: {
    // --- Header / Nav ---
    nav_home: 'Bosh sahifa',
    nav_search: 'Qidiruv',
    nav_about: 'Biz haqimizda',
    nav_contact: 'Aloqa',
    nav_admin: 'Admin',

    // --- Common ---
    common_loading: 'Yuklanmoqda...',
    common_search: 'Qidirish...',
    common_save: 'Saqlash',
    common_cancel: 'Bekor qilish',
    common_delete: "O'chirish",
    common_edit: 'Tahrirlash',
    common_add: "Qo'shish",
    common_back: 'Orqaga',
    common_all: 'Barchasi',
    common_yes: 'Ha',
    common_no: "Yo'q",
    common_years_exp: 'yil tajriba',

    // --- Hero / Main ---
    hero_title: 'ZiroStom — Sog‘lom tabassum markazi',
    hero_subtitle:
      "Zamonaviy stomatologiya xizmatlari. Tajribali shifokorlar, eng so'nggi texnologiyalar va sizning qulayligingiz uchun yaratilgan muhit.",
    hero_cta_book: 'Qabulga yozilish',
    hero_cta_learn: 'Batafsil',
    hero_badge: '10+ yillik tajriba',

    // --- Services ---
    services_title: 'Bizning xizmatlar',
    services_subtitle: "Sizning tabassumingiz uchun to'liq spektrdagi stomatologiya xizmatlari",
    service_cleaning_title: 'Tish tozalash',
    service_cleaning_desc: "Professional gigiyena va tish toshlarini olib tashlash",
    service_whitening_title: 'Tish oqartirish',
    service_whitening_desc: 'Xavfsiz va samarali usulda tishlaringizni oqartiramiz',
    service_implant_title: 'Implantatsiya',
    service_implant_desc: "Yo'qolgan tishlarni zamonaviy implantlar bilan tiklash",
    service_braces_title: 'Breketlar',
    service_braces_desc: 'Tishlarni to‘g‘rilash uchun zamonaviy breket tizimlari',
    service_crown_title: 'Koronkalar',
    service_crown_desc: 'Buzilgan tishlar uchun estetik va mustahkam koronkalar',
    service_child_title: 'Bolalar stomatologiyasi',
    service_child_desc: "Bolalar uchun qulay va og'riqsiz davolash",

    // --- Doctors ---
    doctors_title: 'Bizning shifokorlar',
    doctors_subtitle: "Tajribali va malakali mutaxassislar jamoasi",
    doctor_role_therapist: 'Terapevt-stomatolog',
    doctor_role_surgeon: 'Jarroh-stomatolog',
    doctor_role_orthodontist: 'Ortodont',
    doctor_role_pediatrician: 'Bolalar stomatologi',

    // --- Why us ---
    why_title: 'Nega aynan ZiroStom?',
    why_1_title: 'Zamonaviy uskunalar',
    why_1_desc: "Eng so'nggi rusumdagi stomatologiya uskunalari",
    why_2_title: 'Tajribali jamoa',
    why_2_desc: "Har biri 5+ yillik tajribaga ega mutaxassislar",
    why_3_title: 'Og‘riqsiz davolash',
    why_3_desc: "Zamonaviy anesteziya bilan qulay muolaja",
    why_4_title: 'Kafolat',
    why_4_desc: "Barcha xizmatlarga rasmiy kafolat beriladi",

    // --- Stats (home) ---
    stat_patients: 'Mamnun mijozlar',
    stat_doctors: 'Shifokorlar',
    stat_years: 'Yillik tajriba',
    stat_services: 'Xizmatlar',

    // --- CTA ---
    cta_title: 'Tabassumingizni bizga ishoning',
    cta_subtitle: "Bugun qabulga yoziling va birinchi qadamni qo'ying",
    cta_button: 'Hoziroq yozilish',

    // --- Search page ---
    search_title: 'Qidiruv',
    search_placeholder: 'Xizmat yoki shifokor nomini kiriting...',
    search_no_results: "Hech narsa topilmadi",
    search_results_count: 'ta natija topildi',
    search_filter_services: 'Xizmatlar',
    search_filter_doctors: 'Shifokorlar',
    search_filter_all: 'Hammasi',

    // --- About page ---
    about_title: 'Biz haqimizda',
    about_lead:
      "ZiroStom — bu shunchaki klinika emas, bu sizning tabassumingiz uchun mas'uliyatli hamkor.",
    about_story_title: 'Bizning tariximiz',
    about_story_text:
      "2014-yildan buyon ZiroStom mijozlariga sifatli stomatologiya xizmatlarini taqdim etib kelmoqda. Biz kichik kabinetdan boshlab, bugungi kunda zamonaviy jihozlangan yirik markazga aylandik. Bizning maqsadimiz — har bir bemorga individual yondashuv va og'riqsiz davolashni ta'minlash.",
    about_values_title: 'Qadriyatlarimiz',
    about_value_1: 'Halollik',
    about_value_1_desc: "Bemorga faqat kerakli xizmatni taklif qilamiz",
    about_value_2: 'Sifat',
    about_value_2_desc: "Har bir muolaja eng yuqori standartlar asosida",
    about_value_3: 'G‘amxo‘rlik',
    about_value_3_desc: "Bemor qulayligi — bizning birinchi o'ringi",
    about_team_title: 'Bizning jamoa',

    // --- Contact page ---
    contact_title: 'Aloqa',
    contact_subtitle: "Savollaringiz bormi? Biz bilan bog'laning",
    contact_address_label: 'Manzil',
    contact_address: "Toshkent sh., Chilonzor tumani, Bunyodkor ko'chasi 12",
    contact_phone_label: 'Telefon',
    contact_email_label: 'Email',
    contact_hours_label: 'Ish vaqti',
    contact_hours: 'Dushanba – Shanba: 09:00 – 19:00',
    contact_form_title: 'Xabar yuborish',
    contact_form_name: 'Ismingiz',
    contact_form_phone: 'Telefon raqamingiz',
    contact_form_message: 'Xabaringiz',
    contact_form_send: 'Yuborish',
    contact_form_success: "Xabaringiz yuborildi! Tez orada bog'lanamiz.",
    form_err_name: "Ismingizni kiriting (kamida 2 harf)",
    form_err_phone: "Telefon raqam to'liq emas",
    form_err_message: "Xabar kamida 10 belgi bo'lishi kerak",
    contact_map_title: 'Bizning joylashuv',

    // --- Footer ---
    footer_about: "ZiroStom — sog'lom tabassum sari ishonchli qadam.",
    footer_quick_links: 'Tezkor havolalar',
    footer_services: 'Xizmatlar',
    footer_contact: 'Aloqa',
    footer_rights: 'Barcha huquqlar himoyalangan.',
    footer_made_with: 'Mehr bilan yaratildi',

    // --- Admin login ---
    admin_login_title: 'Admin panel',
    admin_login_subtitle: 'Davom etish uchun tizimga kiring',
    admin_login_username: 'Login',
    admin_login_password: 'Parol',
    admin_login_button: 'Kirish',
    admin_login_error: "Login yoki parol noto'g'ri",
    admin_login_back: 'Saytga qaytish',

    // --- Admin common ---
    admin_logout: 'Chiqish',
    admin_welcome: 'Xush kelibsiz',
    admin_today: 'Bugun',

    // --- Admin sidebar ---
    admin_nav_dashboard: 'Umumiy boshqaruv',
    admin_nav_statistics: 'Statistika',
    admin_nav_users: 'Mijozlar',
    admin_nav_settings: 'Sozlamalar',

    // --- Admin dashboard ---
    dashboard_title: 'Umumiy boshqaruv',
    dashboard_subtitle: 'Klinika holati haqida umumiy ma’lumot',
    dashboard_card_patients: 'Jami mijozlar',
    dashboard_card_appointments: 'Bugungi qabullar',
    dashboard_card_revenue: 'Oylik daromad',
    dashboard_card_rating: "O'rtacha reyting",
    dashboard_recent_title: "So'nggi qabullar",
    dashboard_recent_patient: 'Bemor',
    dashboard_recent_service: 'Xizmat',
    dashboard_recent_date: 'Sana',
    dashboard_recent_status: 'Holat',
    dashboard_status_confirmed: 'Tasdiqlangan',
    dashboard_status_pending: 'Kutilmoqda',
    dashboard_status_done: 'Bajarilgan',

    // --- Admin statistics ---
    statistics_title: 'Statistika',
    statistics_subtitle: "Vaqt bo'yicha ko'rsatkichlar tahlili",
    statistics_chart_patients: 'Mijozlar oqimi (oylik)',
    statistics_chart_revenue: 'Daromad (oylik, mln so‘m)',
    statistics_chart_services: 'Xizmatlar ulushi',
    statistics_top_services: 'Eng ko‘p sotilgan xizmatlar',

    // --- Admin users ---
    users_title: 'Mijozlar',
    users_subtitle: 'Barcha ro‘yxatdan o‘tgan bemorlar',
    users_search_placeholder: 'Ism yoki telefon orqali qidirish...',
    users_col_name: 'Ism',
    users_col_phone: 'Telefon',
    users_col_visits: 'Tashriflar',
    users_col_last: 'Oxirgi tashrif',
    users_col_status: 'Holat',
    users_status_active: 'Faol',
    users_status_inactive: 'Nofaol',

    // --- Admin settings ---
    settings_title: 'Sozlamalar',
    settings_subtitle: 'Klinika va tizim parametrlari',
    settings_clinic_name: 'Klinika nomi',
    settings_phone: 'Telefon',
    settings_email: 'Email',
    settings_address: 'Manzil',
    settings_language: 'Tizim tili',
    settings_notifications: 'Bildirishnomalar',
    settings_notif_email: 'Email bildirishnomalar',
    settings_notif_sms: 'SMS bildirishnomalar',
    settings_saved: 'Sozlamalar saqlandi',
  },

  ru: {
    // --- Header / Nav ---
    nav_home: 'Главная',
    nav_search: 'Поиск',
    nav_about: 'О нас',
    nav_contact: 'Контакты',
    nav_admin: 'Админ',

    // --- Common ---
    common_loading: 'Загрузка...',
    common_search: 'Поиск...',
    common_save: 'Сохранить',
    common_cancel: 'Отмена',
    common_delete: 'Удалить',
    common_edit: 'Редактировать',
    common_add: 'Добавить',
    common_back: 'Назад',
    common_all: 'Все',
    common_yes: 'Да',
    common_no: 'Нет',
    common_years_exp: 'лет опыта',

    // --- Hero / Main ---
    hero_title: 'ZiroStom — Центр здоровой улыбки',
    hero_subtitle:
      'Современные стоматологические услуги. Опытные врачи, новейшие технологии и комфортная атмосфера, созданная для вас.',
    hero_cta_book: 'Записаться на приём',
    hero_cta_learn: 'Подробнее',
    hero_badge: 'Более 10 лет опыта',

    // --- Services ---
    services_title: 'Наши услуги',
    services_subtitle: 'Полный спектр стоматологических услуг для вашей улыбки',
    service_cleaning_title: 'Чистка зубов',
    service_cleaning_desc: 'Профессиональная гигиена и удаление зубного камня',
    service_whitening_title: 'Отбеливание зубов',
    service_whitening_desc: 'Безопасное и эффективное отбеливание зубов',
    service_implant_title: 'Имплантация',
    service_implant_desc: 'Восстановление утраченных зубов современными имплантами',
    service_braces_title: 'Брекеты',
    service_braces_desc: 'Современные брекет-системы для выравнивания зубов',
    service_crown_title: 'Коронки',
    service_crown_desc: 'Эстетичные и прочные коронки для повреждённых зубов',
    service_child_title: 'Детская стоматология',
    service_child_desc: 'Комфортное и безболезненное лечение для детей',

    // --- Doctors ---
    doctors_title: 'Наши врачи',
    doctors_subtitle: 'Команда опытных и квалифицированных специалистов',
    doctor_role_therapist: 'Стоматолог-терапевт',
    doctor_role_surgeon: 'Стоматолог-хирург',
    doctor_role_orthodontist: 'Ортодонт',
    doctor_role_pediatrician: 'Детский стоматолог',

    // --- Why us ---
    why_title: 'Почему именно ZiroStom?',
    why_1_title: 'Современное оборудование',
    why_1_desc: 'Стоматологическое оборудование последнего поколения',
    why_2_title: 'Опытная команда',
    why_2_desc: 'Специалисты с опытом более 5 лет',
    why_3_title: 'Безболезненное лечение',
    why_3_desc: 'Комфортная процедура с современной анестезией',
    why_4_title: 'Гарантия',
    why_4_desc: 'Официальная гарантия на все услуги',

    // --- Stats (home) ---
    stat_patients: 'Довольных клиентов',
    stat_doctors: 'Врачей',
    stat_years: 'Лет опыта',
    stat_services: 'Услуг',

    // --- CTA ---
    cta_title: 'Доверьте нам вашу улыбку',
    cta_subtitle: 'Запишитесь на приём сегодня и сделайте первый шаг',
    cta_button: 'Записаться сейчас',

    // --- Search page ---
    search_title: 'Поиск',
    search_placeholder: 'Введите название услуги или имя врача...',
    search_no_results: 'Ничего не найдено',
    search_results_count: 'результатов найдено',
    search_filter_services: 'Услуги',
    search_filter_doctors: 'Врачи',
    search_filter_all: 'Всё',

    // --- About page ---
    about_title: 'О нас',
    about_lead:
      'ZiroStom — это не просто клиника, это ответственный партнёр для вашей улыбки.',
    about_story_title: 'Наша история',
    about_story_text:
      'С 2014 года ZiroStom предоставляет качественные стоматологические услуги своим клиентам. Начав с небольшого кабинета, сегодня мы стали крупным современно оборудованным центром. Наша цель — индивидуальный подход и безболезненное лечение для каждого пациента.',
    about_values_title: 'Наши ценности',
    about_value_1: 'Честность',
    about_value_1_desc: 'Предлагаем пациенту только необходимые услуги',
    about_value_2: 'Качество',
    about_value_2_desc: 'Каждая процедура — по высшим стандартам',
    about_value_3: 'Забота',
    about_value_3_desc: 'Комфорт пациента — наш главный приоритет',
    about_team_title: 'Наша команда',

    // --- Contact page ---
    contact_title: 'Контакты',
    contact_subtitle: 'Есть вопросы? Свяжитесь с нами',
    contact_address_label: 'Адрес',
    contact_address: 'г. Ташкент, Чиланзарский район, ул. Бунёдкор 12',
    contact_phone_label: 'Телефон',
    contact_email_label: 'Email',
    contact_hours_label: 'Часы работы',
    contact_hours: 'Понедельник – Суббота: 09:00 – 19:00',
    contact_form_title: 'Отправить сообщение',
    contact_form_name: 'Ваше имя',
    contact_form_phone: 'Ваш телефон',
    contact_form_message: 'Ваше сообщение',
    contact_form_send: 'Отправить',
    contact_form_success: 'Сообщение отправлено! Мы скоро свяжемся с вами.',
    form_err_name: 'Введите ваше имя (минимум 2 буквы)',
    form_err_phone: 'Номер телефона неполный',
    form_err_message: 'Сообщение должно быть не менее 10 символов',
    contact_map_title: 'Наше расположение',

    // --- Footer ---
    footer_about: 'ZiroStom — надёжный шаг к здоровой улыбке.',
    footer_quick_links: 'Быстрые ссылки',
    footer_services: 'Услуги',
    footer_contact: 'Контакты',
    footer_rights: 'Все права защищены.',
    footer_made_with: 'Сделано с любовью',

    // --- Admin login ---
    admin_login_title: 'Админ панель',
    admin_login_subtitle: 'Войдите в систему, чтобы продолжить',
    admin_login_username: 'Логин',
    admin_login_password: 'Пароль',
    admin_login_button: 'Войти',
    admin_login_error: 'Неверный логин или пароль',
    admin_login_back: 'Вернуться на сайт',

    // --- Admin common ---
    admin_logout: 'Выйти',
    admin_welcome: 'Добро пожаловать',
    admin_today: 'Сегодня',

    // --- Admin sidebar ---
    admin_nav_dashboard: 'Общее управление',
    admin_nav_statistics: 'Статистика',
    admin_nav_users: 'Клиенты',
    admin_nav_settings: 'Настройки',

    // --- Admin dashboard ---
    dashboard_title: 'Общее управление',
    dashboard_subtitle: 'Общая информация о состоянии клиники',
    dashboard_card_patients: 'Всего клиентов',
    dashboard_card_appointments: 'Приёмов сегодня',
    dashboard_card_revenue: 'Доход за месяц',
    dashboard_card_rating: 'Средний рейтинг',
    dashboard_recent_title: 'Последние приёмы',
    dashboard_recent_patient: 'Пациент',
    dashboard_recent_service: 'Услуга',
    dashboard_recent_date: 'Дата',
    dashboard_recent_status: 'Статус',
    dashboard_status_confirmed: 'Подтверждено',
    dashboard_status_pending: 'Ожидает',
    dashboard_status_done: 'Выполнено',

    // --- Admin statistics ---
    statistics_title: 'Статистика',
    statistics_subtitle: 'Анализ показателей во времени',
    statistics_chart_patients: 'Поток клиентов (по месяцам)',
    statistics_chart_revenue: 'Доход (по месяцам, млн сум)',
    statistics_chart_services: 'Доля услуг',
    statistics_top_services: 'Самые популярные услуги',

    // --- Admin users ---
    users_title: 'Клиенты',
    users_subtitle: 'Все зарегистрированные пациенты',
    users_search_placeholder: 'Поиск по имени или телефону...',
    users_col_name: 'Имя',
    users_col_phone: 'Телефон',
    users_col_visits: 'Визиты',
    users_col_last: 'Последний визит',
    users_col_status: 'Статус',
    users_status_active: 'Активный',
    users_status_inactive: 'Неактивный',

    // --- Admin settings ---
    settings_title: 'Настройки',
    settings_subtitle: 'Параметры клиники и системы',
    settings_clinic_name: 'Название клиники',
    settings_phone: 'Телефон',
    settings_email: 'Email',
    settings_address: 'Адрес',
    settings_language: 'Язык системы',
    settings_notifications: 'Уведомления',
    settings_notif_email: 'Email-уведомления',
    settings_notif_sms: 'SMS-уведомления',
    settings_saved: 'Настройки сохранены',
  },
};

/* ============================================================
   Context
   ============================================================ */
const LanguageContext = createContext(null);

const STORAGE_KEY = 'zirostom_lang';
const DEFAULT_LANG = 'uz';
const SUPPORTED = ['uz', 'ru'];

export function LanguageProvider({ children }) {
  // Boshlang'ich til: localStorage → brauzer tili → default
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.includes(saved)) return saved;

      const browser = navigator.language?.slice(0, 2).toLowerCase();
      if (SUPPORTED.includes(browser)) return browser;
    } catch {
      /* localStorage yo'q bo'lsa jim o'tamiz */
    }
    return DEFAULT_LANG;
  });

  // Til o'zgarganda: localStorage + <html lang="...">
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next) => {
    if (SUPPORTED.includes(next)) setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'uz' ? 'ru' : 'uz'));
  }, []);

  /**
   * t(key, fallback?)
   * - Kalit topilsa, joriy tildagi matn qaytadi
   * - Topilmasa: UZ varianti → fallback → kalitning o'zi
   */
  const t = useCallback(
    (key, fallback) => {
      const dict = translations[lang] || translations[DEFAULT_LANG];
      if (dict[key] !== undefined) return dict[key];
      const uzDict = translations[DEFAULT_LANG];
      if (uzDict[key] !== undefined) return uzDict[key];
      return fallback ?? key;
    },
    [lang]
  );

  const value = useMemo(
    () => ({ lang, setLang, toggleLang, t, supported: SUPPORTED }),
    [lang, setLang, toggleLang, t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/* ============================================================
   Custom hook
   ============================================================ */
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside <LanguageProvider>');
  }
  return ctx;
}

export default LanguageContext;