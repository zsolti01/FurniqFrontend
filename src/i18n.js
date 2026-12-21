import { initReactI18next } from 'react-i18next';
import i18next from 'i18next';
import en from './locales/en/translation.json';
import hu from './locales/hu/translation.json';

const savedLanguage = localStorage.getItem('furniq-language') || 'en';

i18next.use(initReactI18next).init({
    resources: {
        en: { translation: en},
        hu: { translation: hu}
    },
    lng: savedLanguage,
    fallbackLng: 'en',
    interpolation: {
        escapeValue: false
    }
});

document.documentElement.lang = savedLanguage;

i18next.on('languageChanged', (lng) => {
    localStorage.setItem('furniq-language', lng);
    document.documentElement.lang = lng;
});

export default i18next;
