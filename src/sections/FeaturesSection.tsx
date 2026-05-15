import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Atom, BookOpen, Microscope, Network, Sparkles } from 'lucide-react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const FeaturesSection = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    {
      icon: Microscope,
      title: t('features.card1_title'),
      desc: t('features.card1_desc'),
      accent: '#9be7ff',
      delay: 0,
    },
    {
      icon: Atom,
      title: t('features.card2_title'),
      desc: t('features.card2_desc'),
      accent: '#facc15',
      delay: 0.15,
    },
    {
      icon: Network,
      title: t('features.card3_title'),
      desc: t('features.card3_desc'),
      accent: '#f472b6',
      delay: 0.3,
    },
  ];

  const storySteps = [
    { step: '01', title: t('features.story1_title'), desc: t('features.story1_desc') },
    { step: '02', title: t('features.story2_title'), desc: t('features.story2_desc') },
    { step: '03', title: t('features.story3_title'), desc: t('features.story3_desc') },
  ];

  return (
    <section id="features" className="relative py-24 sm:py-32 lab-section overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #4ade80 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 scroll-reveal"
        >
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-[#9be7ff] mb-4">
            <Sparkles className="w-4 h-4" />
            {t('features.eyebrow')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#f5f0e8] mb-4">
            {t('features.title')}
          </h2>
          <p className="text-[#d8ead6] max-w-2xl mx-auto">{t('features.subtitle')}</p>
          <div className="w-24 h-1 bg-[#9be7ff] mx-auto rounded-full mt-5" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 items-start mb-16">
          <div className="lg:sticky lg:top-24 scroll-scale">
            <div className="relative overflow-hidden rounded-2xl mineral-panel p-5">
              <picture className="block">
                <source srcSet="/fotosintesia-gpt.avif" type="image/avif" />
                <source srcSet="/fotosintesia-gpt.webp" type="image/webp" />
                <img
                  src="/fotosintesia-gpt.webp"
                  alt={t('nutrition.diagram_alt')}
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
              </picture>
              <div className="absolute inset-x-5 bottom-5 rounded-b-xl bg-gradient-to-t from-[#06100b]/95 to-transparent p-5 pt-20">
                <div className="flex items-center gap-2 text-[#facc15] text-sm font-semibold">
                  <BookOpen className="w-4 h-4" />
                  {t('features.story_caption')}
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-5">
            {storySteps.map((item) => (
              <div key={item.step} className="story-step rounded-xl border border-white/10 p-6">
                <div className="flex items-start gap-5">
                  <span className="text-4xl font-bold text-[#facc15]">{item.step}</span>
                  <div>
                    <h3 className="text-xl font-semibold text-[#f5f0e8] mb-2">{item.title}</h3>
                    <p className="text-[#d8ead6] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
            <p className="text-xs text-[#d8ead6]/75 leading-relaxed">
              {t('features.source_note')}{' '}
              <a
                href="https://www.aranzadi.eus/"
                target="_blank"
                rel="noreferrer"
                className="text-[#9be7ff] underline decoration-[#9be7ff]/40 underline-offset-4"
              >
                {t('features.source_link')}
              </a>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: feature.delay }}
              whileHover={{
                scale: 1.03,
                boxShadow: '0 0 40px rgba(74, 222, 128, 0.15)',
              }}
              className="group relative mineral-panel rounded-xl p-6 transition-all duration-500 hover:border-[#9be7ff]/30"
            >
              {/* Floating animation */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 3 + index * 0.5,
                  ease: 'easeInOut',
                  delay: index * 0.3,
                }}
              >
                <div
                  className="w-14 h-14 rounded-lg flex items-center justify-center mb-5 transition-colors duration-300"
                  style={{ backgroundColor: `${feature.accent}18` }}
                >
                  <feature.icon className="w-7 h-7" style={{ color: feature.accent }} />
                </div>

                <h3 className="text-xl font-semibold text-[#f5f0e8] mb-3">
                  {feature.title}
                </h3>

                <p className="text-[#d8ead6] leading-relaxed text-sm">
                  {feature.desc}
                </p>
              </motion.div>

              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#4ade80]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
