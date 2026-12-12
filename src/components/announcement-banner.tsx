'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { Sparkles } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const bannerVariants = cva('relative w-full flex items-center justify-center px-4 md:px-6 py-2.5 text-sm font-medium', {
  variants: {
    variant: {
      gradient: 'bg-linear-to-r from-amber-800 via-amber-700 to-teal-800 text-white',
      subtle: 'bg-[hsl(var(--background))] border-b border-border/60 text-foreground',
      accent: 'bg-[hsl(var(--primary)/0.14)] text-foreground border-b border-primary/20',
    },
    size: {
      sm: 'py-2 text-xs md:text-sm',
      md: 'py-2.5 text-sm',
      lg: 'py-3.5 text-sm md:text-base',
    },
  },
  defaultVariants: { variant: 'gradient', size: 'md' },
});

export interface AnnouncementBannerProps extends VariantProps<typeof bannerVariants> {
  icon?: ReactNode;
  label?: string;
  message: ReactNode;
  ctaHref?: string;
  ctaLabel?: string;
  ctaExternal?: boolean;
  className?: string;
  dismissible?: boolean;
}

export function AnnouncementBanner({
  icon = <Sparkles className="h-4 w-4 shrink-0 text-amber-200" />,
  label = 'NEW',
  message,
  ctaHref,
  ctaLabel = 'Learn more',
  ctaExternal = false,
  className,
  variant = 'gradient',
  size,
}: AnnouncementBannerProps) {
  const ctaClassName =
    variant === 'gradient'
      ? 'inline-flex shrink-0 items-center gap-1 font-semibold text-white underline underline-offset-4 decoration-white/60 hover:decoration-white transition-colors group'
      : 'inline-flex shrink-0 items-center gap-1 font-semibold text-primary underline underline-offset-4 hover:opacity-85 transition-opacity group';

  const ctaArrow = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 group-hover:translate-x-1 transition-transform"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );

  return (
    <div className={cn(bannerVariants({ variant, size }), className)}>
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
        {variant === 'gradient' && (
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-35 mask-[linear-gradient(180deg,white,rgba(255,255,255,0))]" />
        )}
      </div>
      <div className="relative z-10 flex max-w-6xl flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-center sm:text-left">
        {icon}
        {label && (
          <span
            className={cn(
              'shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider',
              variant === 'gradient'
                ? 'border border-white/25 bg-slate-950/35 text-amber-100'
                : 'border border-primary/25 bg-primary/10 text-primary',
            )}
          >
            {label}
          </span>
        )}
        <span className="min-w-0 text-balance">{message}</span>
        {ctaHref &&
          (ctaExternal ? (
            <a href={ctaHref} target="_blank" rel="noreferrer" className={ctaClassName}>
              {ctaLabel}
              {ctaArrow}
            </a>
          ) : (
            <Link href={ctaHref} className={ctaClassName}>
              {ctaLabel}
              {ctaArrow}
            </Link>
          ))}
      </div>
    </div>
  );
}
