import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { HelloIntro } from './HelloIntro';
import { WelcomeIntro } from './WelcomeIntro';

interface IntroSequenceProps {
  onFinish: () => void;
}

export function IntroSequence({ onFinish }: IntroSequenceProps) {
  const [stage, setStage] = useState<'hello' | 'welcome'>('hello');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(12px)' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
    >
      {/* Top Stage Pill */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2">
        <div className="glass-pill flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium tracking-widest text-slate-200 uppercase">
          <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
          <span>{stage === 'hello' ? '01 / Hello' : '02 / Welcome to Krutarth Portfolio'}</span>
        </div>
      </div>

      {/* Animated Intro Stage */}
      <AnimatePresence mode="wait">
        {stage === 'hello' ? (
          <motion.div
            key="hello-stage"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
            transition={{ duration: 0.45 }}
            className="flex w-full justify-center"
          >
            <HelloIntro onComplete={() => setStage('welcome')} />
          </motion.div>
        ) : (
          <motion.div
            key="welcome-stage"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02, filter: 'blur(8px)' }}
            transition={{ duration: 0.45 }}
            className="flex w-full justify-center"
          >
            <WelcomeIntro onComplete={onFinish} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
