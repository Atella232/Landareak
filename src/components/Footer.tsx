import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Leaf, ArrowUp } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 bg-[#0f1a0f] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-[#4ade80]" />
            <span className="text-[#f5f0e8] font-medium text-sm">{t('footer.text')}</span>
          </div>

          <p className="text-[#b8d4b8] text-xs text-center">
            {t('footer.credits')}
          </p>

          <motion.button
            type="button"
            aria-label={t('footer.back_to_top')}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-[#4ade80]/10 border border-[#4ade80]/20 flex items-center justify-center text-[#4ade80] hover:bg-[#4ade80]/20 transition-colors"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
