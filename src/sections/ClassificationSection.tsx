import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Droplets, Feather, TreePine, Flower2 } from 'lucide-react';

const ClassificationSection = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      id: 'bryophytes',
      label: t('classification.bryophytes'),
      desc: t('classification.bryophytes_desc'),
      icon: Droplets,
      image: '/briofitoak.jpg',
      imageAvif: '/briofitoak.avif',
      imageWebp: '/briofitoak.webp',
      color: '#4ade80',
    },
    {
      id: 'pteridophytes',
      label: t('classification.pteridophytes'),
      desc: t('classification.pteridophytes_desc'),
      icon: Feather,
      image: '/pteridofitoak.jpg',
      imageAvif: '/pteridofitoak.avif',
      imageWebp: '/pteridofitoak.webp',
      color: '#22d3ee',
    },
    {
      id: 'gymnosperms',
      label: t('classification.gymnosperms'),
      desc: t('classification.gymnosperms_desc'),
      icon: TreePine,
      image: '/gimnospermoak.jpg',
      imageAvif: '/gimnospermoak.avif',
      imageWebp: '/gimnospermoak.webp',
      color: '#facc15',
    },
    {
      id: 'angiosperms',
      label: t('classification.angiosperms'),
      desc: t('classification.angiosperms_desc'),
      icon: Flower2,
      image: '/angiospermoak.jpg',
      imageAvif: '/angiospermoak.avif',
      imageWebp: '/angiospermoak.webp',
      color: '#f472b6',
    },
  ];

  return (
    <section id="classification" className="relative py-24 sm:py-32 bg-gradient-to-b from-[#0f1a0f] to-[#1a2e1a]">
      <div className="relative z-10 max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#f5f0e8] mb-4">
            {t('classification.title')}
          </h2>
          <p className="text-[#b8d4b8] text-lg max-w-2xl mx-auto">
            {t('classification.subtitle')}
          </p>
          <div className="w-24 h-1 bg-[#4ade80] mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Overview cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
        >
          <div className="bg-[#1a2e1a]/60 border border-[#4ade80]/10 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-[#4ade80] mb-2">{t('classification.seedless')}</h3>
            <p className="text-[#b8d4b8] text-sm">{t('classification.seedless_desc')}</p>
          </div>
          <div className="bg-[#1a2e1a]/60 border border-[#facc15]/10 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-[#facc15] mb-2">{t('classification.seeded')}</h3>
            <p className="text-[#b8d4b8] text-sm">{t('classification.seeded_desc')}</p>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {tabs.map((tab, index) => (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(index)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === index
                    ? 'bg-[#4ade80] text-[#0f1a0f] shadow-lg shadow-[#4ade80]/20'
                    : 'bg-white/5 text-[#b8d4b8] border border-[#b8d4b8]/20 hover:bg-white/10 hover:text-[#f5f0e8]'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative rounded-2xl overflow-hidden aspect-[4/3] group"
              >
                <picture className="block h-full w-full">
                  <source srcSet={tabs[activeTab].imageAvif} type="image/avif" />
                  <source srcSet={tabs[activeTab].imageWebp} type="image/webp" />
                  <img
                    src={tabs[activeTab].image}
                    alt={tabs[activeTab].label}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1a0f]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                      backgroundColor: `${tabs[activeTab].color}20`,
                      color: tabs[activeTab].color,
                      border: `1px solid ${tabs[activeTab].color}40`,
                    }}
                  >
                    {tabs[activeTab].label}
                  </span>
                </div>
              </motion.div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${tabs[activeTab].color}15` }}
                  >
                    {(() => {
                      const Icon = tabs[activeTab].icon;
                      return <Icon className="w-6 h-6" style={{ color: tabs[activeTab].color }} />;
                    })()}
                  </div>
                  <h3 className="text-2xl font-bold text-[#f5f0e8]">
                    {tabs[activeTab].label}
                  </h3>
                </div>
                <p className="text-[#b8d4b8] text-lg leading-relaxed">
                  {tabs[activeTab].desc}
                </p>

                <div className="pt-4 flex flex-wrap gap-2">
                  {['Fotosintesia', 'Xurgapena', 'Garraioa'].map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-white/5 text-[#b8d4b8] text-xs border border-[#b8d4b8]/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ClassificationSection;
