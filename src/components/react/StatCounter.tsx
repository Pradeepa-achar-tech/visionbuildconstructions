import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

interface Props {
  value: number;
  suffix?: string;
  label: string;
  /** Use on dark backgrounds */
  light?: boolean;
}

export default function StatCounter({ value, suffix = '', label, light = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <div ref={ref} className="text-center">
      <div className={`font-display text-4xl font-semibold tracking-tightest sm:text-5xl ${light ? 'text-paper' : 'text-ink'}`}>
        {display}
        <span className="text-accent">{suffix}</span>
      </div>
      <div className={`mt-2 text-sm font-medium ${light ? 'text-paper/60' : 'text-muted'}`}>{label}</div>
    </div>
  );
}
