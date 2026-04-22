import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        welcome: "Welcome",
        hello: "Hello",
        description: "This is a React app"
      }
    },
    ru: {
      translation: {
        welcome: "Добро пожаловать",
        hello: "Привет",
        description: "Это React приложение"
      }
    },
    uz: {
      translation: {
        welcome: "Xush kelibsiz",
        hello: "Salom",
        description: "Bu React ilovasi"
      }
    }
  },

  lng: "en", 
  fallbackLng: "en",

  interpolation: {
    escapeValue: false
  }
});

export default i18n;