import { Language, Translations } from './types';

// The URL is modified to export the sheet as CSV
export const GOOGLE_SHEET_URL = 'https://docs.google.com/spreadsheets/d/15prexSsPdg3b-RVCkau09yBTS-tGWoiHqJD_T3Ryelg/export?format=csv';
export const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfXR5WrsxzUDVxH944v2UCjSKmX2EyGPAvBuOnyCa4Aymk0qA/viewform?embedded=true';

export const quickFilterCategories = [
  "Dizayner", "Haydovchi", "Sotuvchi", "Dasturchi", "O'qituvchi", "Quruvchi", "Ofitsiant"
];

export const translations: Translations = {
  appName: {
    [Language.UZ]: 'olsot.uz',
    [Language.RU]: 'olsot.uz',
  },
  tagline: {
    [Language.UZ]: 'Toshkentdagi ishlar',
    [Language.RU]: 'Работа в Ташкенте',
  },
  heroTitle: {
    [Language.UZ]: "Orzuyingizdagi ishni toping",
    [Language.RU]: 'Найдите работу своей мечты',
  },
  heroSubtitle: {
    [Language.UZ]: "Toshkent bo'yicha minglab vakansiyalar.",
    [Language.RU]: 'Тысячи вакансий по всему Ташкенту.',
  },
  whoAreYou: {
    [Language.UZ]: 'Siz kimsiz?',
    [Language.RU]: 'Кто вы?',
  },
  jobSeeker: {
    [Language.UZ]: 'Ish qidiruvchi',
    [Language.RU]: 'Соискатель',
  },
  employer: {
    [Language.UZ]: 'Ish beruvchi',
    [Language.RU]: 'Работодатель',
  },
  postJob: {
    [Language.UZ]: "E'lon joylashtirish",
    [Language.RU]: 'Разместить объявление',
  },
  jobListTitle: {
    [Language.UZ]: "Mavjud e'lonlar",
    [Language.RU]: 'Доступные объявления',
  },
  favoritesTitle: {
    [Language.UZ]: 'Tanlangan e\'lonlar',
    [Language.RU]: 'Избранные объявления',
  },
  paymentLabel: {
    [Language.UZ]: 'To\'lov:',
    [Language.RU]: 'Оплата:',
  },
  jobDetails: {
    [Language.UZ]: "E'lon tafsilotlari",
    [Language.RU]: 'Детали объявления',
  },
  description: {
    [Language.UZ]: 'Tavsif:',
    [Language.RU]: 'Описание:',
  },
  serviceType: {
    [Language.UZ]: 'Xizmat turi:',
    [Language.RU]: 'Тип услуги:',
  },
  contact: {
    [Language.UZ]: 'Aloqa:',
    [Language.RU]: 'Контакт:',
  },
  call: {
    [Language.UZ]: "Qo'ng'iroq qilish",
    [Language.RU]: 'Позвонить',
  },
  back: {
    [Language.UZ]: 'Orqaga',
    [Language.RU]: 'Назад',
  },
   backToAllJobs: {
    [Language.UZ]: "Barcha e'lonlarga qaytish",
    [Language.RU]: 'Ко всем объявлениям',
  },
  postJobTitle: {
    [Language.UZ]: "Yangi e'lon joylash",
    [Language.RU]: 'Разместить новое объявление',
  },
  loading: {
    [Language.UZ]: 'Yuklanmoqda...',
    [Language.RU]: 'Загрузка...',
  },
  error: {
    [Language.UZ]: "Ma'lumotlarni yuklashda xatolik yuz berdi",
    [Language.RU]: 'Ошибка при загрузке данных',
  },
  noJobs: {
    [Language.UZ]: "Hozircha e'lonlar yo'q",
    [Language.RU]: 'Объявлений пока нет',
  },
  noFavorites: {
    [Language.UZ]: "Sizda tanlangan e'lonlar yo'q",
    [Language.RU]: 'У вас нет избранных объявлений',
  },
  chatWithBot: {
    [Language.UZ]: 'Bot bilan suhbat',
    [Language.RU]: 'Чат с ботом',
  },
  chatPlaceholder: {
    [Language.UZ]: 'Ish qidiring...',
    [Language.RU]: 'Искать работу...',
  },
  askBot: {
    [Language.UZ]: 'Assalomu alaykum! Sizga qanday yordam bera olaman? Ish topish uchun kalit so\'zni yozing.',
    [Language.RU]: 'Здравствуйте! Чем я могу вам помочь? Введите ключевое слово для поиска работы.',
  },
  botSearching: {
    [Language.UZ]: 'Qidirilmoqda...',
    [Language.RU]: 'Ищу...',
  },
  botNoResults: {
    [Language.UZ]: 'Kechirasiz, so\'rovingiz bo\'yicha hech narsa topilmadi.',
    [Language.RU]: 'Извините, по вашему запросу ничего не найдено.',
  },
  botResults: {
    [Language.UZ]: 'Mana siz uchun topganlarim:',
    [Language.RU]: 'Вот что я нашел для вас:',
  },
  searchPlaceholder: {
    [Language.UZ]: 'Masalan, dizayner, haydovchi...',
    [Language.RU]: 'Например, дизайнер, водитель...',
  },
  minPayment: {
    [Language.UZ]: 'Min. to\'lov',
    [Language.RU]: 'Мин. оплата',
  },
  maxPayment: {
    [Language.UZ]: 'Maks. to\'lov',
    [Language.RU]: 'Макс. оплата',
  },
  clearFilters: {
    [Language.UZ]: 'Filtrlarni tozalash',
    [Language.RU]: 'Очистить фильтры',
  },
  favorites: {
    [Language.UZ]: 'Tanlanganlar',
    [Language.RU]: 'Избранное',
  },
  home: {
    [Language.UZ]: 'Bosh sahifa',
    [Language.RU]: 'Главная',
  },
  post: {
    [Language.UZ]: 'Joylash',
    [Language.RU]: 'Разместить',
  },
  chat: {
    [Language.UZ]: 'Suhbat',
    [Language.RU]: 'Чат',
  }
};