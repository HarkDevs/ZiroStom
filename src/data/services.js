/* ============================================================
   Xizmatlar ma'lumotlari
   - titleKey / descKey — LanguageContext tarjima kalitlari
   - icon — Lucide-style inline SVG kaliti (ServiceCard'da ishlatiladi)
   - price — statistika va admin uchun (so'm)
   - popular — Search'da "mashhur" belgisi uchun
   ============================================================ */

export const services = [
  {
    id: 'cleaning',
    slug: 'tish-tozalash',
    titleKey: 'service_cleaning_title',
    descKey: 'service_cleaning_desc',
    icon: 'sparkles',
    price: 250000,
    duration: 45, // daqiqa
    popular: true,
  },
  {
    id: 'whitening',
    slug: 'tish-oqartirish',
    titleKey: 'service_whitening_title',
    descKey: 'service_whitening_desc',
    icon: 'sun',
    price: 800000,
    duration: 60,
    popular: true,
  },
  {
    id: 'implant',
    slug: 'implantatsiya',
    titleKey: 'service_implant_title',
    descKey: 'service_implant_desc',
    icon: 'anchor',
    price: 4500000,
    duration: 120,
    popular: false,
  },
  {
    id: 'braces',
    slug: 'breketlar',
    titleKey: 'service_braces_title',
    descKey: 'service_braces_desc',
    icon: 'align-center',
    price: 6500000,
    duration: 90,
    popular: false,
  },
  {
    id: 'crown',
    slug: 'koronkalar',
    titleKey: 'service_crown_title',
    descKey: 'service_crown_desc',
    icon: 'shield',
    price: 1200000,
    duration: 75,
    popular: false,
  },
  {
    id: 'child',
    slug: 'bolalar-stomatologiyasi',
    titleKey: 'service_child_title',
    descKey: 'service_child_desc',
    icon: 'heart',
    price: 200000,
    duration: 30,
    popular: true,
  },
];

/* Yordamchi: id bo'yicha topish */
export function getServiceById(id) {
  return services.find((s) => s.id === id) || null;
}

/* Yordamchi: slug bo'yicha topish */
export function getServiceBySlug(slug) {
  return services.find((s) => s.slug === slug) || null;
}

export default services;