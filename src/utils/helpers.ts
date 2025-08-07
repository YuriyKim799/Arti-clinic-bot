import { AppointmentData } from '../types';

export const parseAppointmentMessage = (message: string): AppointmentData | null => {
  const appointmentRegex = /Запись:\s*(.+?),\s*(\d{2}\.\d{2}\.\d{4}),\s*(.+?),\s*(\d{2}\.\d{2}\.\d{4})\s+(\d{2}:\d{2}),\s*(.+)/;
  const match = message.match(appointmentRegex);
  
  if (!match) {
    return null;
  }

  return {
    fullName: match[1].trim(),
    birthDate: match[2].trim(),
    phone: match[3].trim(),
    appointmentDate: match[4].trim(),
    appointmentTime: match[5].trim(),
    doctorSpecialty: match[6].trim()
  };
};

export const formatAppointmentConfirmation = (data: AppointmentData): string => {
  return `
📅 <b>Подтверждение записи на прием</b>

<b>👤 Пациент:</b> ${data.fullName}
<b>📅 Дата рождения:</b> ${data.birthDate}
<b>📞 Телефон:</b> ${data.phone}
<b>🗓 Дата приема:</b> ${data.appointmentDate}
<b>⏰ Время приема:</b> ${data.appointmentTime}
<b>👨‍⚕️ Специализация:</b> ${data.doctorSpecialty}

<b>✅ Запись принята!</b>

Мы свяжемся с вами для подтверждения записи в течение 2 часов.

<b>📞 Для изменений звоните:</b> +7 (495) 123-45-67
  `;
};

export const validatePhoneNumber = (phone: string): boolean => {
  const phoneRegex = /^(\+7|8)[-\(]?\d{3}[-\)]?\d{3}[-]?\d{2}[-]?\d{2}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

export const validateDate = (date: string): boolean => {
  const dateRegex = /^\d{2}\.\d{2}\.\d{4}$/;
  if (!dateRegex.test(date)) return false;
  
  const [day, month, year] = date.split('.').map(Number);
  const inputDate = new Date(year, month - 1, day);
  const today = new Date();
  
  return inputDate >= today;
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB'
  }).format(price);
}; 