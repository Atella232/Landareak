import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useEffect } from 'react';

const LanguageSelector = () => {
  const { i18n, t } = useTranslation();
  const currentLang = i18n.language;

  useEffect(() => {
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;
  }, [currentLang]);

  const languages = [
    { code: 'eu', label: t('language.eu') },
    { code: 'es', label: t('language.es') },
    { code: 'ar', label: t('language.ar') },
  ];

  const changeLanguage = (lang: string) => {
    const change = () => {
      void i18n.changeLanguage(lang);
    };
    if ('startViewTransition' in document) {
      document.startViewTransition(change);
      return;
    }
    change();
  };

  return (
    <div className="flex items-center gap-1.5 bg-white/5 rounded-full p-1 border border-[#b8d4b8]/20">
      {languages.map((lang) => (
        <motion.button
          key={lang.code}
          type="button"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => changeLanguage(lang.code)}
          className={`relative w-8 h-8 rounded-full text-xs font-semibold transition-all duration-300 ${
            currentLang === lang.code
              ? 'bg-[#4ade80] text-[#0f1a0f]'
              : 'text-[#b8d4b8] hover:text-[#f5f0e8]'
          }`}
        >
          {lang.label}
        </motion.button>
      ))}
    </div>
  );
};

export default LanguageSelector;
