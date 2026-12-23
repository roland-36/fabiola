import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { lettre } from '../data/content';
export default function LetterScene({ next }: { next: () => void }) {
  const calme = useReducedMotion();
  const texte = Array.from(lettre);
  const [n, setN] = useState(calme ? texte.length : 0);
  const fin = useRef<HTMLDivElement>(null);
  const done = n >= texte.length;
  useEffect(() => {
    if (done) return;
    const t = setTimeout(() => setN(v => v + 1), 28);
    return () => clearTimeout(t);
  }, [n, done]);
  const sauter = () => { setN(texte.length); setTimeout(() => fin.current?.scrollIntoView({ behavior: calme ? 'auto' : 'smooth', block: 'end' }), 50); };
  return <section className="scene">
    <article className="papier w-full whitespace-pre-wrap rounded-sm px-6 py-10 text-left font-script text-[1.45rem] leading-8">
      <span className="sr-only">{lettre}</span>
      {/* le texte invisible réserve la hauteur pour éviter les sauts */}
      <span aria-hidden>{texte.slice(0, n).join('')}<span className="invisible">{texte.slice(n).join('')}</span></span>
    </article>
    <div ref={fin} />
    {done ? <button className="btn" onClick={next}>Lire la suite</button>
          : <button className="btn fixed bottom-5 z-40" onClick={sauter}>Aller à la fin</button>}
  </section>;
}
