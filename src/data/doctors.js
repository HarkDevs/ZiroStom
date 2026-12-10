/* ============================================================
   Shifokorlar ma'lumotlari
   - name — har ikki tilda bir xil (ismlar tarjima qilinmaydi)
   - roleKey — mutaxassislik tarjima kaliti (LanguageContext'ga qo'shamiz)
   - initials — avatar uchun (rasm bo'lmaganda)
   - experience — yillik tajriba
   ============================================================ */

export const doctors = [
  {
    id: 'dr-karimova',
    name: 'Dr. Nilufar Karimova',
    roleKey: 'doctor_role_therapist',
    initials: 'NK',
    experience: 12,
    rating: 4.9,
    color: '#0ea5a4',
  },
  {
    id: 'dr-toshev',
    name: 'Dr. Sardor Toshev',
    roleKey: 'doctor_role_surgeon',
    initials: 'ST',
    experience: 9,
    rating: 4.8,
    color: '#3b82f6',
  },
  {
    id: 'dr-yusupova',
    name: 'Dr. Madina Yusupova',
    roleKey: 'doctor_role_orthodontist',
    initials: 'MY',
    experience: 7,
    rating: 5.0,
    color: '#f59e0b',
  },
  {
    id: 'dr-aliyev',
    name: 'Dr. Bekzod Aliyev',
    roleKey: 'doctor_role_pediatrician',
    initials: 'BA',
    experience: 15,
    rating: 4.9,
    color: '#10b981',
  },
];

/* Yordamchi */
export function getDoctorById(id) {
  return doctors.find((d) => d.id === id) || null;
}

export default doctors;