import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
export default function EnvelopeScene({ next }: { next: () => void }) {
  const [open, setOpen] = useState(false);
  return <section className="scene">
    <button onClick={() => setOpen(true)} aria-label="Ouvrir l'enveloppe" className="relative mt-28 h-48 w-72 [perspective:900px]">
      <div className="absolute inset-0 rounded-md bg-[#DC7F9B] shadow-2xl" />
      <motion.div className="absolute inset-x-0 top-0 h-28 origin-top bg-[#D2698A] [clip-path:polygon(0_0,100%_0,50%_100%)]" initial={false} animate={{ rotateX: open ? 180 : 0, zIndex: open ? 1 : 30 }} transition={{ delay: open ? .5 : 0, duration: .8 }} />
      <motion.div className="papier absolute inset-x-4 top-3 z-10 h-40 p-4 font-script text-2xl" initial={false} animate={open ? { y: -125, scaleY: 1 } : { y: 0, scaleY: .8 }} transition={{ delay: 1.2, duration: 1.1 }}>Pour toi, Fabiola</motion.div>
      <div className="absolute inset-0 z-20 rounded-md bg-[#EC9DB4] [clip-path:polygon(0_0,50%_58%,100%_0,100%_100%,0_100%)]" />
      {[-1,1].map(c => <motion.span key={c} className="absolute left-1/2 top-[88px] z-40 -ml-7 flex h-14 w-14 items-center justify-center rounded-full bg-bordeaux text-creme shadow-lg" style={{ clipPath: c < 0 ? 'inset(0 50% 0 0)' : 'inset(0 0 0 50%)' }} animate={open ? { x: c*30, rotate: c*35, opacity: 0, y: 25 } : {}} transition={{ duration: .7 }}><Heart fill="currentColor" /></motion.span>)}
    </button>
    {!open ? <p>Touche l'enveloppe pour l'ouvrir</p> :
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="flex flex-col items-center gap-5">
        <p className="font-titre text-2xl">Certaines personnes méritent qu'on prenne le temps de leur écrire quelques mots...</p>
        <button className="btn" onClick={next}>Lire la lettre</button>
      </motion.div>}
  </section>;
}
