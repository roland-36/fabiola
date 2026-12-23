import { motion } from 'framer-motion';
export default function IntroScene({ next }: { next: () => void }) {
  return <section className="scene">
    <motion.p aria-hidden className="font-titre text-6xl tracking-[.18em] text-or sm:text-8xl" initial={{ opacity: 0, filter: 'blur(14px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} transition={{ duration: 2.2 }}>FABIOLA</motion.p>
    <h1 className="font-script text-4xl sm:text-5xl">Happy Birthday Fabiola ♡</h1>
    <p className="font-titre text-2xl">24 Décembre</p>
    <p>Une petite surprise t'attend...</p>
    <button className="btn" onClick={next}>Découvrir ma surprise</button>
  </section>;
}
