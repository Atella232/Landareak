import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useInView } from 'framer-motion';
import { ArrowDownToLine, Layers3, Leaf, Microscope, MoveVertical, Flower2 } from 'lucide-react';

const OrgansSection = () => {
  const { t, i18n } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [activeOrgan, setActiveOrgan] = useState<string | null>(null);
  const [microscopeMode, setMicroscopeMode] = useState(false);
  const [activeLayer, setActiveLayer] = useState('transport');
  const isRTL = i18n.language === 'ar';

  const organs = [
    {
      id: 'roots',
      title: t('organs.roots'),
      desc: t('organs.roots_desc'),
      icon: ArrowDownToLine,
      color: '#8b5a2b',
      position: { bottom: '5%', left: '50%' },
      lens: { bottom: '17%', left: '49%' },
    },
    {
      id: 'stem',
      title: t('organs.stem'),
      desc: t('organs.stem_desc'),
      icon: MoveVertical,
      color: '#4ade80',
      position: { bottom: '35%', left: '50%' },
      lens: { bottom: '43%', left: '50%' },
    },
    {
      id: 'leaves',
      title: t('organs.leaves'),
      desc: t('organs.leaves_desc'),
      icon: Leaf,
      color: '#22c55e',
      position: { bottom: '55%', left: '20%' },
      lens: { bottom: '61%', left: '29%' },
    },
    {
      id: 'flowers',
      title: t('organs.flowers'),
      desc: t('organs.flowers_desc'),
      icon: Flower2,
      color: '#f472b6',
      position: { bottom: '75%', left: '50%' },
      lens: { bottom: '83%', left: '51%' },
    },
  ];

  const layers = [
    { id: 'cells', label: t('organs.layer_cells'), color: '#9be7ff' },
    { id: 'transport', label: t('organs.layer_transport'), color: '#facc15' },
    { id: 'reproduction', label: t('organs.layer_reproduction'), color: '#f472b6' },
  ];

  const currentOrgan = organs.find((organ) => organ.id === activeOrgan) ?? organs[1];

  return (
    <section id="organs" className="relative py-24 sm:py-32 bg-[#13261a] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(155,231,255,0.10),transparent_24rem),radial-gradient(circle_at_82%_20%,rgba(244,114,182,0.09),transparent_26rem)]" />
      <div className="relative z-10 max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#f5f0e8] mb-4">
            {t('organs.title')}
          </h2>
          <p className="text-[#b8d4b8] text-lg max-w-2xl mx-auto">
            {t('organs.subtitle')}
          </p>
          <div className="w-24 h-1 bg-[#4ade80] mx-auto rounded-full mt-4" />
        </motion.div>

        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${isRTL ? 'lg:grid-flow-dense' : ''}`}>
          {/* Interactive plant diagram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative aspect-[3/4] max-w-md mx-auto scroll-scale"
          >
            <picture className="block h-full w-full">
              <source srcSet="/landare-atalak-gpt.avif" type="image/avif" />
              <source srcSet="/landare-atalak-gpt.webp" type="image/webp" />
              <img
                src="/landare-atalak-gpt.webp"
                alt={t('organs.diagram_alt')}
                className={`w-full h-full object-contain rounded-2xl transition-transform duration-700 ${microscopeMode ? 'scale-110 brightness-110' : ''}`}
              />
            </picture>

            {microscopeMode && (
              <motion.div
                className="absolute z-20 w-28 h-28 sm:w-36 sm:h-36 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#9be7ff] bg-[#06100b]/30 backdrop-blur-[2px] shadow-[0_0_45px_rgba(155,231,255,0.36)] overflow-hidden"
                style={currentOrgan.lens}
                initial={{ scale: 0.75, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <div
                  className="absolute inset-0 opacity-80"
                  style={{
                    background: `radial-gradient(circle, ${layers.find((layer) => layer.id === activeLayer)?.color}55 0 3px, transparent 4px 16px)`,
                    backgroundSize: '18px 18px',
                  }}
                />
                <div className="absolute inset-5 rounded-full border border-white/25" />
              </motion.div>
            )}

            {/* Interactive dots */}
            {organs.map((organ) => (
              <motion.button
                key={organ.id}
                type="button"
                aria-label={organ.title}
                onClick={() => setActiveOrgan(activeOrgan === organ.id ? null : organ.id)}
                className="absolute w-8 h-8 -translate-x-1/2 -translate-y-1/2 z-10"
                style={organ.position}
                whileHover={{ scale: 1.5 }}
                whileTap={{ scale: 0.9 }}
              >
                <span
                  className="block w-full h-full rounded-full border-2 animate-pulse"
                  style={{
                    backgroundColor: `${organ.color}40`,
                    borderColor: organ.color,
                    boxShadow: `0 0 15px ${organ.color}60`,
                  }}
                />
                <span
                  className="absolute inset-1 rounded-full"
                  style={{ backgroundColor: organ.color }}
                />
              </motion.button>
            ))}
          </motion.div>

          {/* Organ cards */}
          <div className="space-y-4">
            <div className="mineral-panel rounded-xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setMicroscopeMode((value) => !value)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                    microscopeMode ? 'bg-[#9be7ff] text-[#06100b]' : 'bg-white/[0.08] text-[#d8ead6] border border-white/10'
                  }`}
                >
                  <Microscope className="w-4 h-4" />
                  {microscopeMode ? t('organs.microscope_on') : t('organs.microscope_off')}
                </button>
                <div className="flex flex-wrap gap-2" aria-label={t('organs.layers')}>
                  {layers.map((layer) => (
                    <button
                      type="button"
                      key={layer.id}
                      onClick={() => setActiveLayer(layer.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                        activeLayer === layer.id ? 'bg-white text-[#06100b]' : 'bg-white/5 text-[#d8ead6] border border-white/10'
                      }`}
                    >
                      <Layers3 className="w-3.5 h-3.5" style={{ color: activeLayer === layer.id ? layer.color : undefined }} />
                      {layer.label}
                    </button>
                  ))}
                </div>
              </div>
              <p className="mt-3 text-sm text-[#d8ead6]">{t(`organs.layer_${activeLayer}_desc`)}</p>
            </div>

            {organs.map((organ, index) => (
              <motion.button
                key={organ.id}
                type="button"
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                onClick={() => setActiveOrgan(activeOrgan === organ.id ? null : organ.id)}
                className={`relative w-full text-left p-5 rounded-xl cursor-pointer transition-all duration-300 border ${
                  activeOrgan === organ.id
                    ? 'bg-white/10 border-[#4ade80]/40 shadow-lg'
                    : 'bg-white/5 border-white/5 hover:bg-white/[0.08] hover:border-white/10'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${organ.color}15` }}
                  >
                    <organ.icon className="w-5 h-5" style={{ color: organ.color }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-[#f5f0e8] mb-1">
                      {organ.title}
                    </h3>
                    <motion.div
                      initial={false}
                      animate={{
                        height: activeOrgan === organ.id ? 'auto' : 0,
                        opacity: activeOrgan === organ.id ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="text-[#b8d4b8] text-sm leading-relaxed pt-2">
                        {organ.desc}
                      </p>
                    </motion.div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrgansSection;
