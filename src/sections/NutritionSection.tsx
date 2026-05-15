import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpDown, Check, Droplets, FlaskConical, Pause, Play, RotateCcw, Sun, Wind } from 'lucide-react';

const NutritionSection = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const shouldReduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [formulaParts, setFormulaParts] = useState<string[]>([]);

  const steps = [
    {
      id: 'absorption',
      title: t('nutrition.absorption'),
      desc: t('nutrition.absorption_desc'),
      icon: Droplets,
      color: '#38bdf8',
      position: 'bottom-left',
    },
    {
      id: 'photosynthesis',
      title: t('nutrition.photosynthesis'),
      desc: t('nutrition.photosynthesis_desc'),
      icon: Sun,
      color: '#facc15',
      position: 'top-left',
    },
    {
      id: 'transport',
      title: t('nutrition.transport'),
      desc: t('nutrition.transport_desc'),
      icon: ArrowUpDown,
      color: '#4ade80',
      position: 'top-right',
    },
    {
      id: 'respiration',
      title: t('nutrition.respiration'),
      desc: t('nutrition.respiration_desc'),
      icon: Wind,
      color: '#a78bfa',
      position: 'bottom-right',
    },
  ];

  const formulaTokens = ['CO2', 'H2O', t('nutrition.formula_light')];
  const formulaComplete = formulaParts.length === 3 && formulaTokens.every((token) => formulaParts.includes(token));

  useEffect(() => {
    if (!isPlaying || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveStep((step) => (step + 1) % steps.length);
    }, 1300);
    return () => window.clearInterval(timer);
  }, [isPlaying, shouldReduceMotion, steps.length]);

  const toggleFormulaPart = (token: string) => {
    setFormulaParts((parts) => (
      parts.includes(token) ? parts.filter((part) => part !== token) : [...parts, token]
    ));
  };

  return (
    <section id="nutrition" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Radial gradient background simulating sunlight */}
      <div className="absolute inset-0 bg-gradient-radial from-[#2a3a1a] via-[#1a2e1a] to-[#0f1a0f]" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(circle at 50% 40%, rgba(250, 204, 21, 0.15) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#f5f0e8] mb-4">
            {t('nutrition.title')}
          </h2>
          <p className="text-[#b8d4b8] text-lg max-w-2xl mx-auto">
            {t('nutrition.subtitle')}
          </p>
          <div className="w-24 h-1 bg-[#facc15] mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Process visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative rounded-2xl overflow-hidden aspect-video group scroll-scale"
          >
            <picture className="block h-full w-full">
              <source srcSet="/fotosintesia-gpt.avif" type="image/avif" />
              <source srcSet="/fotosintesia-gpt.webp" type="image/webp" />
              <img
                src="/fotosintesia-gpt.webp"
                alt={t('nutrition.diagram_alt')}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f1a0f]/70 via-transparent to-[#0f1a0f]/30" />
            <motion.div
              className="absolute inset-0 pointer-events-none"
              animate={{
                background: [
                  'radial-gradient(circle at 22% 24%, rgba(250,204,21,0.08), transparent 36%)',
                  'radial-gradient(circle at 66% 45%, rgba(155,231,255,0.18), transparent 34%)',
                  'radial-gradient(circle at 70% 72%, rgba(74,222,128,0.16), transparent 34%)',
                  'radial-gradient(circle at 78% 30%, rgba(244,114,182,0.12), transparent 34%)',
                ][activeStep],
              }}
              transition={{ duration: 0.5 }}
            />

            {/* Animated sun rays */}
            <motion.div
              className="absolute top-4 left-1/2 -translate-x-1/2"
              animate={shouldReduceMotion ? {} : { rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            >
              <Sun className="w-12 h-12 text-[#facc15] opacity-60" />
            </motion.div>
            <div className="absolute left-4 bottom-4 right-4">
              <div className="rounded-xl bg-[#06100b]/72 border border-white/10 p-4 backdrop-blur-md">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-[#9be7ff]">{t('nutrition.simulator')}</p>
                    <p className="text-lg font-semibold text-[#f5f0e8]">{steps[activeStep].title}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((value) => !value)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#facc15] text-[#06100b]"
                    aria-label={isPlaying ? t('nutrition.pause') : t('nutrition.play')}
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                </div>
                <input
                  aria-label={t('nutrition.timeline')}
                  type="range"
                  min="0"
                  max={steps.length - 1}
                  value={activeStep}
                  onChange={(event) => setActiveStep(Number(event.target.value))}
                  className="mt-4 w-full accent-[#facc15]"
                />
              </div>
            </div>
          </motion.div>

          {/* Steps grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {steps.map((step, index) => (
              <motion.button
                key={step.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: `0 0 30px ${step.color}15`,
                }}
                onClick={() => setActiveStep(index)}
                className="relative p-5 rounded-xl bg-white/5 border border-white/5 hover:bg-white/8 transition-all duration-300 group"
                style={{
                  borderColor: activeStep === index ? `${step.color}80` : undefined,
                  backgroundColor: activeStep === index ? `${step.color}14` : undefined,
                }}
              >
                {/* Connection line to center */}
                <div
                  className="absolute w-8 h-px opacity-20 hidden lg:block"
                  style={{
                    background: `linear-gradient(to ${step.position.includes('right') ? 'left' : 'right'}, ${step.color}, transparent)`,
                    top: '50%',
                    [step.position.includes('right') ? 'left' : 'right']: '100%',
                  }}
                />

                <div className="flex items-start gap-3">
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${step.color}15` }}
                  >
                    <step.icon className="w-5 h-5" style={{ color: step.color }} />
                  </motion.div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#f5f0e8] mb-1 transition-colors" style={{ color: activeStep === index ? step.color : undefined }}>
                      {step.title}
                    </h3>
                    <p className="text-[#b8d4b8] text-xs leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-6 items-stretch">
          <div className="mineral-panel rounded-xl p-6">
            <div className="flex items-center gap-2 text-[#facc15] mb-3">
              <FlaskConical className="w-5 h-5" />
              <h3 className="text-xl font-semibold text-[#f5f0e8]">{t('nutrition.formula_title')}</h3>
            </div>
            <p className="text-sm text-[#d8ead6] mb-5">{t('nutrition.formula_intro')}</p>
            <div className="flex flex-wrap gap-2">
              {formulaTokens.map((token) => (
                <button
                  key={token}
                  type="button"
                  onClick={() => toggleFormulaPart(token)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    formulaParts.includes(token) ? 'bg-[#9be7ff] text-[#06100b]' : 'bg-white/[0.08] text-[#d8ead6] border border-white/10'
                  }`}
                >
                  {token}
                </button>
              ))}
            </div>
          </div>
          <div className="mineral-panel rounded-xl p-6">
            <div className="flex flex-wrap items-center gap-3 text-lg sm:text-xl font-semibold">
              <span className="text-[#9be7ff]">{formulaParts.length ? formulaParts.join(' + ') : t('nutrition.formula_empty')}</span>
              <span className="text-[#facc15]">=</span>
              <span className={formulaComplete ? 'text-[#4ade80]' : 'text-[#d8ead6]/55'}>{t('nutrition.formula_result')}</span>
              {formulaComplete && <Check className="w-5 h-5 text-[#4ade80]" />}
            </div>
            <p className="mt-4 text-sm text-[#d8ead6]">{formulaComplete ? t('nutrition.formula_success') : t('nutrition.formula_hint')}</p>
            <button
              type="button"
              onClick={() => setFormulaParts([])}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-[#d8ead6] hover:bg-white/[0.08]"
            >
              <RotateCcw className="w-4 h-4" />
              {t('nutrition.reset_formula')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NutritionSection;
