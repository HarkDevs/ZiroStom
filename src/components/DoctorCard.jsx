import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.07,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function DoctorCard({ doctor, index = 0 }) {
  const { t } = useLanguage();

  return (
    <motion.article
      className="card doctor-card"
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={cardVariants}
      whileHover={{ y: -6 }}
    >
      <div
        className="doctor-card__avatar"
        style={{
          background: `linear-gradient(135deg, ${doctor.color}22, ${doctor.color}55)`,
          color: doctor.color,
        }}
        aria-hidden="true"
      >
        {doctor.initials}
      </div>
      <h3 className="doctor-card__name">{doctor.name}</h3>
      <p className="doctor-card__role">{t(doctor.roleKey)}</p>
      <p className="doctor-card__exp">
        {doctor.experience} {t('common_years_exp', 'yil tajriba')} · ⭐ {doctor.rating}
      </p>
    </motion.article>
  );
}