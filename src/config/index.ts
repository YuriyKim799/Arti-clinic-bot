export const config = {
  bot: {
    token: process.env.BOT_TOKEN || '',
    polling: true,
    webHook: false
  },
  server: {
    port: process.env.PORT || 3000,
    host: process.env.HOST || 'localhost'
  },
  medical: {
    centerName: 'Медицинский центр "Здоровье"',
    address: 'г. Москва, ул. Медицинская, д. 15',
    phones: {
      registry: '+7 (495) 123-45-67',
      info: '+7 (495) 123-45-68',
      emergency: '+7 (495) 123-45-69'
    },
    emails: {
      info: 'info@medcenter.ru',
      reception: 'reception@medcenter.ru'
    },
    workingHours: {
      weekdays: '8:00 - 20:00',
      saturday: '9:00 - 18:00',
      sunday: '9:00 - 16:00'
    },
    website: 'www.medcenter.ru'
  },
  services: {
    therapy: { name: 'Терапевт', price: 1500 },
    cardiology: { name: 'Кардиолог', price: 2000 },
    dentistry: { name: 'Стоматолог', price: 2500 },
    ophthalmology: { name: 'Офтальмолог', price: 1800 }
  },
  doctors: [
    {
      name: 'Доктор Иванов А.П.',
      specialty: 'Терапевт',
      experience: '15 лет',
      category: 'Высшая категория',
      description: 'Специализация: внутренние болезни'
    },
    {
      name: 'Доктор Петрова Е.В.',
      specialty: 'Кардиолог',
      experience: '12 лет',
      category: 'Высшая категория',
      description: 'Специализация: кардиология, ЭКГ'
    },
    {
      name: 'Доктор Сидоров М.И.',
      specialty: 'Стоматолог',
      experience: '8 лет',
      category: 'Первая категория',
      description: 'Специализация: лечение зубов, протезирование'
    },
    {
      name: 'Доктор Козлова О.А.',
      specialty: 'Офтальмолог',
      experience: '10 лет',
      category: 'Первая категория',
      description: 'Специализация: диагностика и лечение глазных заболеваний'
    }
  ]
}; 