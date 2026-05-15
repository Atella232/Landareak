import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { CircleDot, Sprout, TreePine, Flower2, Apple } from 'lucide-react';

const ReproductionSection = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [activeStage, setActiveStage] = useState<number | null>(null);

  const stages = [
    {
      id: 0,
      title: t('reproduction.seed'),
      desc: t('reproduction.seed_desc'),
      icon: CircleDot,
      color: '#8b5a2b',
      angle: 270,
    },
    {
      id: 1,
      title: t('reproduction.seedling'),
      desc: t('reproduction.seedling_desc'),
      icon: Sprout,
      color: '#4ade80',
      angle: 342,
    },
    {
      id: 2,
      title: t('reproduction.adult'),
      desc: t('reproduction.adult_desc'),
      icon: TreePine,
      color: '#22c55e',
      angle: 54,
    },
    {
      id: 3,
      title: t('reproduction.flower'),
      desc: t('reproduction.flower_desc'),
      icon: Flower2,
      color: '#f472b6',
      angle: 126,
    },
    {
      id: 4,
      title: t('reproduction.fruit'),
      desc: t('reproduction.fruit_desc'),
      icon: Apple,
      color: '#f97316',
      angle: 198,
    },
  ];

  const radius = 160;
  const getPosition = (angle: number) => {
    const rad = (angle * Math.PI) / 180;
    return {
      x: Math.cos(rad) * radius,
      y: Math.sin(rad) * radius,
    };
  };

  return (
    <section id="reproduction" className="relative py-24 sm:py-32 bg-gradient-to-b from-[#13261a] via-[#172a24] to-[#2a1a2e] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(244,114,182,0.12),transparent_24rem),radial-gradient(circle_at_82%_28%,rgba(250,204,21,0.10),transparent_26rem)]" />
      <div className="relative z-10 max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#f5f0e8] mb-4">
            {t('reproduction.title')}
          </h2>
          <p className="text-[#b8d4b8] text-lg max-w-2xl mx-auto">
            {t('reproduction.subtitle')}
          </p>
          <div className="w-24 h-1 bg-[#f472b6] mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Life cycle circle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex items-center justify-center scroll-scale"
          >
            <div className="relative w-[360px] h-[360px] sm:w-[400px] sm:h-[400px]">
              {/* Background image */}
              <picture className="block h-full w-full">
                <source srcSet="/bizi-zikloa-gpt.avif" type="image/avif" />
                <source srcSet="/bizi-zikloa-gpt.webp" type="image/webp" />
                <img
                  src="/bizi-zikloa-gpt.webp"
                  alt={t('reproduction.diagram_alt')}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-contain rounded-full opacity-80"
                />
              </picture>

              {/* Rotating outer ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0"
              >
                <div className="absolute inset-2 rounded-full border border-dashed border-[#f472b6]/20" />
              </motion.div>

              {/* Center */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-gradient-to-br from-[#f472b6]/20 to-[#4ade80]/20 flex items-center justify-center border border-[#f472b6]/20">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                >
                  <Flower2 className="w-8 h-8 text-[#f472b6]" />
                </motion.div>
              </div>

              {/* Stage nodes */}
              {stages.map((stage) => {
                const pos = getPosition(stage.angle);
                return (
                  <motion.button
                    key={stage.id}
                    type="button"
                    aria-label={stage.title}
                    onClick={() => setActiveStage(activeStage === stage.id ? null : stage.id)}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    className="absolute w-14 h-14 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center border-2 transition-all duration-300 z-10"
                    style={{
                      left: `calc(50% + ${pos.x}px)`,
                      top: `calc(50% + ${pos.y}px)`,
                      backgroundColor: activeStage === stage.id ? `${stage.color}30` : `${stage.color}15`,
                      borderColor: activeStage === stage.id ? stage.color : `${stage.color}40`,
                      boxShadow: activeStage === stage.id ? `0 0 25px ${stage.color}40` : 'none',
                    }}
                  >
                    <stage.icon className="w-6 h-6" style={{ color: stage.color }} />
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* Stage details */}
          <div className="space-y-4">
            <AnimatePresence mode="wait">
              {activeStage !== null ? (
                <motion.div
                  key={activeStage}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 rounded-2xl bg-white/5 border border-[#f472b6]/20"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${stages[activeStage].color}15` }}
                    >
                      {(() => {
                        const Icon = stages[activeStage].icon;
                        return <Icon className="w-5 h-5" style={{ color: stages[activeStage].color }} />;
                      })()}
                    </div>
                    <h3 className="text-xl font-semibold text-[#f5f0e8]">
                      {stages[activeStage].title}
                    </h3>
                  </div>
                  <p className="text-[#b8d4b8] leading-relaxed">
                    {stages[activeStage].desc}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-6 rounded-2xl bg-white/5 border border-white/5 text-center"
                >
                  <Flower2 className="w-10 h-10 text-[#f472b6]/40 mx-auto mb-3" />
                  <p className="text-[#b8d4b8]">{t('reproduction.stage_prompt')}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Stage list */}
            {stages.map((stage, index) => (
              <motion.button
                key={stage.id}
                type="button"
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                onClick={() => setActiveStage(stage.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all duration-300 ${
                  activeStage === stage.id
                    ? 'bg-white/10 border border-[#f472b6]/20'
                    : 'bg-white/[0.03] border border-transparent hover:bg-white/5'
                }`}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ backgroundColor: `${stage.color}20`, color: stage.color }}
                >
                  {index + 1}
                </div>
                <span className="text-[#f5f0e8] text-sm font-medium">{stage.title}</span>
                <stage.icon className="w-4 h-4 ml-auto" style={{ color: stage.color, opacity: 0.6 }} />
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReproductionSection;
