import { motion } from 'framer-motion';
import FloatingPetals, { Fleur } from './FloatingPetals';
export default function FinalScene({ relire }: { relire: () => void }) {
  const apparait = (d: number) => ({ initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: d, duration: 1.4 } });
  return <div className="min-h-[100svh] bg-gradient-to-b from-[#FBE3E9] via-[#F3B6C7] to-[#E58AA6]">
    <FloatingPetals fete />
    <section className="scene">
      <div className="flex items-end">{[0,1,2].map(i => <motion.div key={i} initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: i*.4, duration: 1.2 }}><Fleur className={i === 1 ? 'w-28' : 'w-20'} /></motion.div>)}</div>
      <motion.h2 {...apparait(1)} className="font-script text-5xl">Joyeux anniversaire Fabiola ! ❤️</motion.h2>
      <motion.p {...apparait(2)} className="font-titre text-2xl">Que cette nouvelle année de ta vie t'apporte tout ce que ton cœur mérite de meilleur.</motion.p>
      <motion.p {...apparait(3)} className="font-script text-2xl">Une personne qui pense à toi.</motion.p>
      <button className="btn" onClick={relire}>Relire ma lettre</button>
    </section>
  </div>;
}
