'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { BrandLogo } from '@/components/brand-logo';
import { CommandMenu } from '@/components/command-menu';
import { PerformanceProvider } from '@/components/performance-provider';
import { SiteHeader } from '@/components/site-header';
import { ThemeProvider } from '@/components/theme-provider';

interface CatalogStats {
  templates: number;
  extensions: number;
  categories: number;
}

interface LayoutShellProps {
  children: ReactNode;
  catalogStats?: CatalogStats;
  templatesIndex?: { name: string; slug: string }[];
  extensionsIndex?: { name: string; slug: string }[];
}

export function LayoutShell({ children, catalogStats, templatesIndex, extensionsIndex }: LayoutShellProps) {
  const [open, setOpen] = useState(false);
  const templatesCount = catalogStats?.templates ?? 10;
  const extensionsCount = catalogStats?.extensions ?? 57;
  const categoriesCount = catalogStats?.categories ?? 6;

  return (
    <PerformanceProvider>
      <ThemeProvider defaultTheme="dark">
        <div className="flex min-h-screen flex-col">
          <SiteHeader onOpenCommand={() => setOpen(true)} />
          <CommandMenu open={open} onOpenChange={setOpen} templates={templatesIndex} extensions={extensionsIndex} />
          {children}
          <footer className="w-full border-t border-border/70 mt-16 bg-muted/20">
            <div className="border-b border-border/50">
              <div className="container flex flex-wrap items-center justify-center gap-x-8 gap-y-2 py-4 text-xs text-muted-foreground">
                <span>
                  <strong className="text-foreground font-display font-semibold">{templatesCount}</strong> templates
                </span>
                <span className="text-border" aria-hidden="true">
                  ·
                </span>
                <span>
                  <strong className="text-foreground font-display font-semibold">{extensionsCount}</strong> extensions
                </span>
                <span className="text-border" aria-hidden="true">
                  ·
                </span>
                <span>
                  <strong className="text-foreground font-display font-semibold">{categoriesCount}</strong> categories
                </span>
                <span className="text-border" aria-hidden="true">
                  ·
                </span>
                <span>MIT licensed</span>
                <span className="text-border" aria-hidden="true">
                  ·
                </span>
                <span>TypeScript-first</span>
              </div>
            </div>
            <div className="container py-10">
              <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <BrandLogo size={28} />
                    <span className="font-display text-sm font-bold text-foreground">create-node-app</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed max-w-[230px]">
                    One command. Any stack. Compose templates and extensions into production-ready Node.js, web, SaaS
                    AI, and desktop apps.
                  </p>
                  <p className="text-xs text-muted-foreground">
                    &copy; {new Date().getFullYear()} Create Awesome Node App.
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Resources</p>
                  <nav aria-label="Footer resources" className="flex flex-col gap-2">
                    {[
                      { href: '/templates', label: 'Templates' },
                      { href: '/extensions', label: 'Extensions' },
                      { href: '/docs', label: 'Documentation' },
                      { href: '/docs/contributing', label: 'Contributing Guide' },
                      {
                        href: 'https://github.com/Create-Node-App/cna-templates/releases',
                        label: 'Changelog',
                        external: true,
                      },
                    ].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noreferrer' : undefined}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Community</p>
                  <nav aria-label="Footer community" className="flex flex-col gap-2">
                    {[
                      { href: 'https://discord.gg/bR5VyATgka', label: 'Discord Community', external: true },
                      { href: 'https://github.com/Create-Node-App', label: 'GitHub Organization', external: true },
                      {
                        href: 'https://www.npmjs.com/package/create-awesome-node-app',
                        label: 'npm Package',
                        external: true,
                      },
                      {
                        href: 'https://github.com/Create-Node-App/cna-templates/issues/new?template=bug-report.yml',
                        label: 'Report an issue',
                        external: true,
                      },
                      {
                        href: 'https://github.com/Create-Node-App/cna-templates/issues/new?template=feature-request.yml',
                        label: 'Request a feature',
                        external: true,
                      },
                    ].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Ecosystem</p>
                  <nav aria-label="Footer ecosystem" className="flex flex-col gap-2">
                    {[
                      {
                        href: 'https://github.com/Create-Node-App',
                        label: 'Node.js',
                        badge: 'live',
                        dot: 'bg-primary',
                      },
                      {
                        href: 'https://create-awesome-python-app.vercel.app',
                        label: 'Python',
                        badge: 'live',
                        dot: 'bg-blue-600 dark:bg-blue-400',
                      },
                      {
                        href: 'https://create-awesome-vlang-app.vercel.app',
                        label: 'V language',
                        badge: 'live',
                        dot: 'bg-violet-600 dark:bg-violet-400',
                      },
                      {
                        href: 'https://github.com/Create-Rust-App',
                        label: 'Rust',
                        badge: 'live',
                        dot: 'bg-orange-600 dark:bg-orange-400',
                      },
                    ].map((eco) => (
                      <Link
                        key={eco.label}
                        href={eco.href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <span className={`h-2 w-2 rounded-full ${eco.dot} shrink-0`} aria-hidden="true" />
                        <span>{eco.label}</span>
                        <span className="text-[11px] font-semibold text-primary">{eco.badge}</span>
                      </Link>
                    ))}
                  </nav>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </ThemeProvider>
    </PerformanceProvider>
  );
}
