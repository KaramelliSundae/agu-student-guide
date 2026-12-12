import { useEffect, useState } from 'react';
import { Lang } from '../types';
import { getT } from '../data/translations';

interface PageLoaderProps {
  lang: Lang;
}

export function PageLoader({ lang }: PageLoaderProps) {
  const t = getT(lang);
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const hideTimer = setTimeout(() => setHidden(true), 1850);
    const removeTimer = setTimeout(() => setRemoved(true), 2450);
    return () => {
      clearTimeout(hideTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  const dismiss = () => {
    setHidden(true);
    setTimeout(() => setRemoved(true), 560);
  };

  if (removed) return null;

  return (
    <div
      className={`agu-splash ${hidden ? 'hide' : ''}`}
      onClick={dismiss}
      title={lang === 'tr' ? 'Geçmek için tıklayın' : 'Click to skip'}
      aria-label="Abdullah Gül Üniversitesi"
    >
      {/* Official AGÜ vector emblem from w3.agu.edu.tr animated layer-by-layer */}
      <svg
        className="agu-splash-svg"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 198.08 252.5"
        role="img"
        aria-label="AGÜ Logo"
      >
        <polygon
          className="crest-piece crest-1"
          points="58.32 54.38 78.99 54.38 78.99 81.05 95.09 81.05 95.09 38.87 42.24 38.87 42.24 72.14 58.32 72.14 58.32 54.38"
        />
        <polygon
          className="crest-piece crest-2"
          points="104.26 38.87 104.26 81.05 120.35 81.05 120.35 54.38 141.02 54.38 141.01 72.14 157.09 72.14 157.09 38.87 104.26 38.87"
        />
        <polygon
          className="crest-piece crest-3"
          points="58.32 90.46 42.24 90.46 42.24 106.01 42.24 158.73 95.09 158.73 95.09 116.59 78.99 116.59 78.99 143.23 58.32 143.23 58.32 106.01 141.01 106.01 141.02 143.23 120.35 143.23 120.35 116.59 104.26 116.59 104.26 158.73 157.09 158.73 157.09 106.01 157.09 90.46 141.01 90.46 58.32 90.46"
        />
        <path
          className="letter-piece letter-1"
          d="M72.15,212.33h-3.81v1.05h13.77v-1.09s-.11-.02-1.51-.02-2.14-1.63-2.14-1.63l-16.36-36.03s-.19-.2-.52-.2c-.39,0-.56.2-.56.2,0,0-14.02,31.2-15.88,34.61-1.87,3.43-4.36,3.09-4.36,3.09v1.07h13.2v-1.04h-3.12c-.83,0-.55-2.11-.37-2.77.19-.65,3.52-7.85,3.52-7.85,0,0,14.47-.06,14.75,0,.29.09,3.01,6.94,3.01,6.94,0,0,1.28,3.66.37,3.66M54.68,198.49l.41-1.12,6.05-13.22,6.04,13.22.47,1.12h-12.97Z"
        />
        <path
          className="letter-piece letter-2"
          d="M111.21,184.11h1.11v-8.85s-4.21-.86-8.23-1c-4.02-.14-7.13.4-7.45.4s-14.34,1.57-18.59,13.98c-4.23,12.42,5.73,20.62,12.3,23.19,8.08,3.16,22.98.31,21.96.47v-13.42s-.25-3.14,2.24-3.14h2.48v-1.01h-14.49v1.07h2.64s2.58.37,2.58,3v10.36s-2.43.64-10.28.41c-7.01-.21-15.03-7.2-14.5-16.36.53-9.16,8.55-15.91,18.94-15.17,10.39.74,8.99,4.05,9.28,6.07"
        />
        <path
          className="letter-piece letter-3"
          d="M140.85,213.33c10.72-2.29,12.04-8.49,12.04-11.1v-21.02c0-5.81,4.4-5.09,4.4-5.09v-1.07h-13.36v.97c5.21,0,4.68,5.17,4.68,5.17,0,0,.14,9.08.14,18.05s-8.45,9.84-8.45,9.84c-3.45.86-7.05.2-7.05.2,0,0-8.46-.86-8.46-9.85s-.01-18.24-.01-18.24c0,0-.55-5.17,4.66-5.17v-.97h-13.37v1.07s4.4-.73,4.4,5.09v21.02c0,2.84,1.33,8.81,12.05,11.1,0,0,4.43.69,8.32,0"
        />
        <path
          className="letter-piece letter-dot"
          d="M140.6,178.84c0,2.1-1.74,3.79-3.91,3.79s-3.93-1.7-3.93-3.79,1.76-3.78,3.93-3.78,3.91,1.69,3.91,3.78"
        />
      </svg>

      <div className="agu-splash-title">ABDULLAH GÜL ÜNİVERSİTESİ</div>
      <div className="agu-splash-sub">{t.brandSub}</div>
    </div>
  );
}
