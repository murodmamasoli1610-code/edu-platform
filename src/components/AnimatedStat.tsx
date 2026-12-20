import { useEffect, useRef, useState } from 'react';
import type { StatItem } from '../data/platformConfig';

interface AnimatedStatProps {
  stat: StatItem;
}

export function AnimatedStat({ stat }: AnimatedStatProps) {
  const [displayValue, setDisplayValue] = useState(stat.value);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || hasAnimated) {
      setDisplayValue(stat.value);
      return;
    }

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || !entry.isIntersecting) return;

        setHasAnimated(true);
        const duration = 900;
        const start = performance.now();

        const tick = (now: number) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out cubic for smooth settling
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayValue(Math.round(stat.value * eased));

          if (progress < 1) {
            window.requestAnimationFrame(tick);
          } else {
            setDisplayValue(stat.value);
          }
        };

        window.requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.25 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [stat.value, hasAnimated]);

  return (
    <div ref={ref} className="flex flex-col gap-1.5">
      <div className="font-display text-4xl font-bold tracking-tight text-slate-950 tabular-nums sm:text-5xl dark:text-white">
        {displayValue}
        <span className="text-blue-700 dark:text-blue-400">{stat.suffix}</span>
      </div>
      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
        {stat.label}
      </div>
      <div className="text-xs text-slate-500 dark:text-slate-400">
        {stat.description}
      </div>
    </div>
  );
}
