import { Heart } from 'lucide-react';
export function Fleur({ className = '' }) {
  return <svg viewBox="-50 -50 100 100" aria-hidden className={'pointer-events-none ' + className}>
    {[0,72,144,216,288].map(a => <ellipse key={a} cy="-22" rx="16" ry="24" transform={`rotate(${a})`} fill="#E57E9D" opacity=".85" />)}
    <circle r="10" fill="#B88B66" /></svg>;
}
export default function FloatingPetals({ fete = false }) {
  return <div aria-hidden>
    <div className="halo" />
    {Array.from({ length: fete ? 28 : 12 }, (_, i) => <span key={i} className="petale" style={{ left: `${(i*37)%100}%`, animationDuration: `${9+(i%5)*2}s`, animationDelay: `-${i*1.7}s`, ...(fete && i%2 ? { background: '#B88B66', width: 7, height: 10, borderRadius: 2 } : {}) }} />)}
    {[12,80,62].map((x,i) => <Heart key={x} size={14+i*3} className="petale" style={{ left: `${x}%`, background: 'none', borderRadius: 0, animationDuration: `${18+i*4}s`, animationDirection: 'reverse' }} />)}
    <Fleur className="fixed -left-8 -top-8 w-28" /><Fleur className="fixed -right-10 -bottom-10 w-36" />
  </div>;
}
