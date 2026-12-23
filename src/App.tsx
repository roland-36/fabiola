import { useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import IntroScene from './components/IntroScene';
import EnvelopeScene from './components/EnvelopeScene';
import LetterScene from './components/LetterScene';
import FinalScene from './components/FinalScene';
import MusicPlayer from './components/MusicPlayer';
import FloatingPetals from './components/FloatingPetals';
export default function App() {
  const [i, setI] = useState(0);
  const next = () => setI(v => v + 1);
  const scenes = [<IntroScene next={next} />, <EnvelopeScene next={next} />, <LetterScene next={next} />, <FinalScene relire={() => setI(2)} />];
  return <MotionConfig reducedMotion="user">
    <MusicPlayer />
    {i < 3 && <FloatingPetals />}
    {i > 0 && <button onClick={() => setI(i - 1)} aria-label="Scène précédente" className="fixed left-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-creme shadow-md"><ChevronLeft /></button>}
    <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
      <motion.main key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .6 }}>{scenes[i]}</motion.main>
    </AnimatePresence>
  </MotionConfig>;
}
