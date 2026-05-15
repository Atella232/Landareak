import { useMemo, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LanguageSelector from './LanguageSelector';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const isRTL = i18n.language === 'ar';

  const navItems = useMemo(() => [
    { key: 'hero', label: t('nav.home') },
    { key: 'features', label: t('nav.features') },
    { key: 'classification', label: t('nav.classification') },
    { key: 'organs', label: t('nav.organs') },
    { key: 'nutrition', label: t('nav.nutrition') },
    { key: 'reproduction', label: t('nav.reproduction') },
    { key: 'quiz', label: t('nav.quiz') },
  ], [t]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setHidden(currentScroll > lastScroll && currentScroll > 100);
      setLastScroll(currentScroll);

      const sections = navItems.map(item => {
        const el = document.getElementById(item.key);
        if (!el) return { key: item.key, top: 0 };
        return { key: item.key, top: el.getBoundingClientRect().top };
      });

      const current = sections.reduce((closest, section) => {
        if (section.top <= 150 && section.top > closest.top) return section;
        return closest;
      }, { key: 'hero', top: -Infinity });

      setActiveSection(current.key);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScroll, navItems]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: hidden ? -80 : 0 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={`fixed top-0 left-0 right-0 z-50 h-[60px] flex items-center justify-between px-6 lg:px-12 backdrop-blur-xl bg-[#0f1a0f]/90 border-b border-[#4ade80]/10 ${isRTL ? 'flex-row-reverse' : ''}`}
    >
      <button
        type="button"
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => scrollTo('hero')}
      >
        <Leaf className="w-6 h-6 text-[#4ade80]" />
        <span className="text-[#f5f0e8] font-semibold text-sm tracking-wide">Landare Erreinua</span>
      </button>

      <div className="hidden lg:flex items-center gap-1">
        {navItems.map((item) => (
          <button
            type="button"
            key={item.key}
            onClick={() => scrollTo(item.key)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
              activeSection === item.key
                ? 'text-[#4ade80] bg-[#4ade80]/10'
                : 'text-[#b8d4b8] hover:text-[#f5f0e8] hover:bg-white/5'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <LanguageSelector />
        <button
          type="button"
          aria-label={isOpen ? t('nav.close_menu') : t('nav.open_menu')}
          className="lg:hidden text-[#f5f0e8]"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-[60px] left-0 right-0 bg-[#0f1a0f]/95 backdrop-blur-xl border-b border-[#4ade80]/10 lg:hidden"
          >
            {navItems.map((item) => (
              <button
                type="button"
                key={item.key}
                onClick={() => scrollTo(item.key)}
                className={`block w-full text-left px-6 py-3 text-sm font-medium transition-all ${
                  activeSection === item.key
                    ? 'text-[#4ade80] bg-[#4ade80]/10'
                    : 'text-[#b8d4b8] hover:text-[#f5f0e8] hover:bg-white/5'
                } ${isRTL ? 'text-right' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
