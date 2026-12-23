
import { useRef, useState } from 'react';
import { Music, Pause } from 'lucide-react';
import { musique } from '../data/content';

export default function MusicPlayer() {
  const ref = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(false);
  const [erreur, setErreur] = useState(false);

  const basculer = async () => {
    const audio = ref.current;

    if (!audio) return;

    if (on) {
      audio.pause();
      return;
    }

    audio.volume = 0.35;
    setErreur(false);

    try {
      await audio.play();
    } catch {
      setErreur(true);
    }
  };

  return (
    <div className="fixed right-4 top-4 z-50 flex items-center gap-2">

      {erreur && (
        <span className="text-xs text-red-500">
          Impossible de lire la musique
        </span>
      )}

      <audio
        ref={ref}
        src={musique}
        loop
        preload="auto"
        onPlay={() => setOn(true)}
        onPause={() => setOn(false)}
        onError={() => setErreur(true)}
      />

      <button
        onClick={basculer}
        aria-label={
          on ? 'Mettre la musique en pause' : 'Lancer la musique'
        }
        className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-creme px-3 shadow-md"
      >
        {on ? (
          <>
            <Pause size={18} />
            <span className="eq">
              <i />
              <i />
              <i />
            </span>
          </>
        ) : (
          <Music size={18} />
        )}
      </button>

    </div>
  );
}
