import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Check, X, ArrowRight, RotateCcw, Award } from 'lucide-react';

const QuizSection = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null, null, null]);
  const [submitted, setSubmitted] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      q: t('quiz.questions.q1'),
      options: t('quiz.questions.q1_options', { returnObjects: true }) as string[],
      correct: Number(t('quiz.questions.q1_answer')),
      explanation: t('quiz.questions.q1_explanation'),
    },
    {
      q: t('quiz.questions.q2'),
      options: t('quiz.questions.q2_options', { returnObjects: true }) as string[],
      correct: Number(t('quiz.questions.q2_answer')),
      explanation: t('quiz.questions.q2_explanation'),
    },
    {
      q: t('quiz.questions.q3'),
      options: t('quiz.questions.q3_options', { returnObjects: true }) as string[],
      correct: Number(t('quiz.questions.q3_answer')),
      explanation: t('quiz.questions.q3_explanation'),
    },
    {
      q: t('quiz.questions.q4'),
      options: t('quiz.questions.q4_options', { returnObjects: true }) as string[],
      correct: Number(t('quiz.questions.q4_answer')),
      explanation: t('quiz.questions.q4_explanation'),
    },
    {
      q: t('quiz.questions.q5'),
      options: t('quiz.questions.q5_options', { returnObjects: true }) as string[],
      correct: Number(t('quiz.questions.q5_answer')),
      explanation: t('quiz.questions.q5_explanation'),
    },
  ];

  const score = answers.reduce((acc: number, ans: number | null, i: number) => {
    if (ans !== null && ans === questions[i].correct) return acc + 1;
    return acc;
  }, 0);

  const selectAnswer = (index: number) => {
    if (submitted) return;
    const newAnswers = [...answers];
    newAnswers[currentQ] = index;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setSubmitted(false);
      setCurrentQ(currentQ + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const handleRetry = () => {
    setCurrentQ(0);
    setAnswers([null, null, null, null, null]);
    setSubmitted(false);
    setShowResult(false);
  };

  const progress = ((currentQ + (submitted ? 1 : 0)) / questions.length) * 100;

  return (
    <section id="quiz" className="relative py-24 sm:py-32 bg-[#0b1710]">
      {/* Hexagon pattern */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='49' viewBox='0 0 28 49'%3E%3Cg fill-rule='evenodd'%3E%3Cg fill='%234ade80' fill-opacity='0.4'%3E%3Cpath d='M13.99 9.25l13 7.5v15l-13 7.5L1 31.75v-15l12.99-7.5zM3 17.9v12.7l10.99 6.34 11-6.35V17.9l-11-6.34L3 17.9zM0 15l12.98-7.5V0h-2v6.35L0 12.69v2.3zm0 18.5L12.98 41v8h-2v-6.85L0 35.81v-2.3zM15 0v7.5L27.99 15H28v-2.31h-.01L17 6.35V0h-2zm0 49v-8l12.99-7.5H28v2.31h-.01L17 42.15V49h-2z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-2xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#f5f0e8] mb-4">
            {t('quiz.title')}
          </h2>
          <p className="text-[#b8d4b8] text-lg">
            {t('quiz.subtitle')}
          </p>
          <div className="w-24 h-1 bg-[#4ade80] mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between text-xs text-[#b8d4b8] mb-2">
            <span>{t('quiz.progress')}</span>
            <span>{currentQ + 1} / {questions.length}</span>
          </div>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full bg-[#4ade80] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {!showResult ? (
            <motion.div
              key={currentQ}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Question */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                <span className="text-[#4ade80] text-sm font-medium mb-2 block">
                  {t('quiz.question_label')} {currentQ + 1}
                </span>
                <h3 className="text-xl font-semibold text-[#f5f0e8]">
                  {questions[currentQ].q}
                </h3>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {questions[currentQ].options.map((option, index) => {
                  const isSelected = answers[currentQ] === index;
                  const isCorrect = index === questions[currentQ].correct;
                  const showCorrect = submitted && isCorrect;
                  const showWrong = submitted && isSelected && !isCorrect;

                  return (
                    <motion.button
                      key={index}
                      type="button"
                      whileHover={!submitted ? { scale: 1.02 } : {}}
                      whileTap={!submitted ? { scale: 0.98 } : {}}
                      onClick={() => selectAnswer(index)}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 text-left ${
                        showCorrect
                          ? 'bg-[#4ade80]/10 border-[#4ade80]'
                          : showWrong
                          ? 'bg-red-500/10 border-red-400'
                          : isSelected
                          ? 'bg-[#facc15]/10 border-[#facc15]'
                          : 'bg-white/5 border-white/5 hover:bg-white/[0.08]'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold ${
                          showCorrect
                            ? 'bg-[#4ade80] text-[#0f1a0f]'
                            : showWrong
                            ? 'bg-red-400 text-white'
                            : isSelected
                            ? 'bg-[#facc15] text-[#0f1a0f]'
                            : 'bg-white/10 text-[#b8d4b8]'
                        }`}
                      >
                        {showCorrect ? <Check className="w-4 h-4" /> : showWrong ? <X className="w-4 h-4" /> : String.fromCharCode(65 + index)}
                      </div>
                      <span className="text-[#f5f0e8] text-sm">{option}</span>
                      {showCorrect && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="ml-auto text-[#4ade80] text-xs font-medium"
                        >
                          {t('quiz.correct')}
                        </motion.span>
                      )}
                      {showWrong && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="ml-auto text-red-400 text-xs font-medium"
                        >
                          {t('quiz.incorrect')}
                        </motion.span>
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* Action buttons */}
              <div className="flex justify-end">
                {!submitted ? (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSubmit}
                    disabled={answers[currentQ] === null}
                    className={`px-8 py-3 rounded-full font-medium transition-all ${
                      answers[currentQ] !== null
                        ? 'bg-[#4ade80] text-[#0f1a0f] hover:bg-[#22c55e]'
                        : 'bg-white/10 text-[#b8d4b8] cursor-not-allowed'
                    }`}
                  >
                    {t('quiz.submit')}
                  </motion.button>
                ) : (
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleNext}
                    className="flex items-center gap-2 px-8 py-3 bg-[#4ade80] text-[#0f1a0f] rounded-full font-medium hover:bg-[#22c55e] transition-colors"
                  >
                    {t('quiz.next')}
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                )}
              </div>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`rounded-xl border p-5 ${
                    answers[currentQ] === questions[currentQ].correct
                      ? 'bg-[#4ade80]/10 border-[#4ade80]/25'
                      : 'bg-[#facc15]/10 border-[#facc15]/25'
                  }`}
                >
                  <p className="text-sm font-semibold text-[#f5f0e8] mb-2">
                    {answers[currentQ] === questions[currentQ].correct ? t('quiz.feedback_correct_title') : t('quiz.feedback_wrong_title')}
                  </p>
                  <p className="text-sm text-[#d8ead6] leading-relaxed">{questions[currentQ].explanation}</p>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="p-8 rounded-2xl bg-white/5 border border-[#4ade80]/20">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                >
                  <Award className="w-16 h-16 text-[#facc15] mx-auto mb-4" />
                </motion.div>

                <h3 className="text-2xl font-bold text-[#f5f0e8] mb-2">
                  {t('quiz.result_title')}
                </h3>

                <div className="my-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4, type: 'spring' }}
                    className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-[#4ade80]/20 to-[#facc15]/20 border-2 border-[#4ade80]/30"
                  >
                    <div>
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="text-4xl font-bold text-[#4ade80]"
                      >
                        {score}
                      </motion.span>
                      <span className="text-[#b8d4b8] text-lg">/5</span>
                    </div>
                  </motion.div>
                </div>

                <p className="text-[#b8d4b8] text-lg mb-2">
                  {t('quiz.result_score')}: {score}/5
                </p>
                <p className="text-[#f5f0e8] mb-8">
                  {score === 5 ? t('quiz.result_perfect') : t('quiz.result_good')}
                </p>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleRetry}
                  className="flex items-center gap-2 mx-auto px-8 py-3 bg-[#4ade80] text-[#0f1a0f] rounded-full font-medium hover:bg-[#22c55e] transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  {t('quiz.result_retry')}
                </motion.button>
              </div>

              {/* Review answers */}
              <div className="mt-8 space-y-3 text-left">
                {questions.map((q, i) => (
                  <div
                    key={i}
                    className={`p-4 rounded-xl border ${
                      answers[i] === q.correct
                        ? 'bg-[#4ade80]/5 border-[#4ade80]/20'
                        : 'bg-red-500/5 border-red-400/20'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {answers[i] === q.correct ? (
                        <Check className="w-4 h-4 text-[#4ade80]" />
                      ) : (
                        <X className="w-4 h-4 text-red-400" />
                      )}
                      <span className="text-sm text-[#f5f0e8] font-medium">{q.q}</span>
                    </div>
                    <p className="text-xs text-[#b8d4b8] ml-6">
                      {t('quiz.correct_answer_label')}: {q.options[q.correct]}
                    </p>
                    <p className="text-xs text-[#d8ead6] ml-6 mt-2">{q.explanation}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default QuizSection;
