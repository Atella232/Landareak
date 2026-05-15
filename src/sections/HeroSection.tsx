import { useEffect, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Microscope, Sparkles } from 'lucide-react';

const HeroSection = () => {
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const plantY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const plantScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const particlesRef = useRef<Array<{
    x: number; y: number; size: number; speedY: number;
    speedX: number; opacity: number; phase: number;
  }>>([]);

  const initParticles = useCallback((w: number, h: number) => {
    const particles = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        size: Math.random() * 3 + 1.5,
        speedY: -(Math.random() * 0.8 + 0.3),
        speedX: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5 + 0.2,
        phase: Math.random() * Math.PI * 2,
      });
    }
    particlesRef.current = particles;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || shouldReduceMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles(canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    let animationId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particlesRef.current.forEach(p => {
        p.y += p.speedY;
        p.x += Math.sin(p.phase + Date.now() * 0.001) * 0.5 + p.speedX;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250, 204, 21, ${p.opacity})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(250, 204, 21, 0.5)';
        ctx.fill();
      });
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [initParticles, shouldReduceMotion]);

  const scrollToFeatures = () => {
    const el = document.getElementById('features');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden lab-section"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'image-set(url(/forest-bg.avif) type("image/avif"), url(/forest-bg.webp) type("image/webp"), url(/forest-bg.jpg) type("image/jpeg"))' }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#06100b]/40 via-[#0f1a0f]/45 to-[#0b1710]/95" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#06100b]/80 via-[#0f1a0f]/30 to-[#06100b]/35" />

      {/* Particles canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-10"
      />

      {/* Content */}
      <div className="relative z-20 min-h-screen w-full max-w-7xl mx-auto px-6 pt-28 pb-20 grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <motion.div
            className="inline-block mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5, type: 'spring' }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#facc15]/15 border border-[#facc15]/30 text-[#f5f0e8] text-xs font-medium tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#facc15]" />
              {t('hero.badge')}
            </span>
          </motion.div>

          <h1
            aria-label={t('hero.title')}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#f5f0e8] leading-tight mb-6 text-balance"
          >
            {t('hero.title').split('').map((char, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.04 }}
                className="inline-block"
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="text-lg sm:text-xl text-[#d8ead6] mb-8 max-w-2xl leading-relaxed"
          >
            {t('hero.subtitle')}
          </motion.p>

          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.5 }}
              whileHover={{ scale: 1.04, boxShadow: '0 0 34px rgba(250, 204, 21, 0.28)' }}
              whileTap={{ scale: 0.98 }}
              onClick={scrollToFeatures}
              className="px-8 py-4 bg-[#facc15] text-[#13200f] font-semibold rounded-full text-base tracking-wide transition-all duration-300 hover:bg-[#fde047]"
            >
              {t('hero.cta')}
            </motion.button>
            <span className="inline-flex items-center gap-2 text-sm text-[#9be7ff]">
              <Microscope className="w-4 h-4" />
              {t('hero.lab_note')}
            </span>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 max-w-xl">
            {[
              ['3.400+', t('hero.metric_species')],
              ['5', t('hero.metric_modules')],
              ['EU', t('hero.metric_language')],
            ].map(([value, label]) => (
              <div key={value} className="mineral-panel rounded-lg px-4 py-3">
                <div className="text-2xl font-bold text-[#facc15]">{value}</div>
                <div className="text-xs text-[#d8ead6] leading-tight">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          style={{
            y: shouldReduceMotion ? 0 : plantY,
            scale: shouldReduceMotion ? 1 : plantScale,
          }}
          initial={{ opacity: 0, rotateY: -18, y: 30 }}
          animate={{ opacity: 1, rotateY: 0, y: 0 }}
          transition={{ duration: 1.1, delay: 0.5, ease: 'easeOut' }}
          className="hero-plant-stage relative min-h-[460px] lg:min-h-[650px]"
          aria-hidden="true"
        >
          <div className="hero-plant-card absolute inset-0 flex items-center justify-center">
            <div className="absolute w-[84%] aspect-square rounded-full border border-[#9be7ff]/20 hero-orbit" />
            <div className="absolute w-[64%] aspect-square rounded-full border border-[#f472b6]/20 hero-orbit" style={{ animationDuration: '26s' }} />
            <picture className="relative z-10 block">
              <source srcSet="/landare-atalak-gpt.avif" type="image/avif" />
              <source srcSet="/landare-atalak-gpt.webp" type="image/webp" />
              <img
                src="/landare-atalak-gpt.webp"
                alt=""
                className="max-h-[620px] w-auto object-contain drop-shadow-[0_34px_90px_rgba(0,0,0,0.5)]"
              />
            </picture>
            <div className="absolute bottom-10 left-8 right-8 h-20 rounded-full bg-[#4ade80]/20 blur-3xl" />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.button
          type="button"
          aria-label={t('hero.scroll_label')}
          onClick={scrollToFeatures}
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="text-[#b8d4b8] hover:text-[#4ade80] transition-colors"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default HeroSection;
