'use client';

import { useEffect, useRef, useState } from 'react';

interface Stat {
  value: number | string;
  label: string;
}

interface StatsBarProps {
  templatesCount?: number;
  extensionsCount?: number;
  categoriesCount?: number;
}

function Counter({ target, duration = 900 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(target);
  const hasRun = useRef(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun.current) {
          hasRun.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={ref}>{count}</span>;
}

export function StatsBar({ templatesCount, extensionsCount, categoriesCount }: StatsBarProps) {
  const stats: Stat[] = [
    { value: templatesCount ?? 10, label: 'Templates' },
    { value: extensionsCount ?? 57, label: 'Extensions' },
    { value: categoriesCount ?? 6, label: 'Categories' },
    { value: 'MIT', label: 'Licensed' },
  ];

  return (
    <div className="w-full border-y border-border/60 bg-muted/25">
      <div className="container flex flex-wrap items-center justify-center gap-x-10 gap-y-4 py-6 md:gap-x-16">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-0.5">
            <span className="font-display text-2xl font-bold text-foreground md:text-3xl">
              {typeof stat.value === 'number' ? <Counter target={stat.value} /> : stat.value}
            </span>
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
