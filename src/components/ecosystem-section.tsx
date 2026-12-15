import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface EcosystemEntry {
  name: string;
  slug: string;
  description: string;
  status: 'production' | 'beta';
  badgeLabel: string;
  href: string;
  colors: {
    node1: string;
    node2: string;
    gradStart: string;
    gradEnd: string;
    badgeClass: string;
  };
}

const ECOSYSTEM: EcosystemEntry[] = [
  {
    name: 'Create Node App',
    slug: 'create-node-app',
    description:
      'Composable templates and 55+ addons for Node.js & TypeScript — React, Next.js, NestJS, Remix, Astro, Hono, and Vulpi Desktop.',
    status: 'production',
    badgeLabel: 'Production',
    href: 'https://github.com/Create-Node-App',
    colors: {
      node1: '#d97706',
      node2: '#0d9488',
      gradStart: '#f59e0b',
      gradEnd: '#0d9488',
      badgeClass:
        'bg-amber-500/15 text-amber-900 border border-amber-600/30 dark:text-amber-200 dark:border-amber-400/30',
    },
  },
  {
    name: 'Create Python App',
    slug: 'create-python-app',
    description:
      'Composition-first scaffolding for Python — FastAPI, Django, Celery, CLIs, and uv workspaces. Live at create-awesome-python-app.vercel.app.',
    status: 'production',
    badgeLabel: 'Production',
    href: 'https://create-awesome-python-app.vercel.app',
    colors: {
      node1: '#2563eb',
      node2: '#059669',
      gradStart: '#3b82f6',
      gradEnd: '#10b981',
      badgeClass: 'bg-blue-500/15 text-blue-900 border border-blue-600/30 dark:text-blue-200 dark:border-blue-400/30',
    },
  },
  {
    name: 'Create Vlang App',
    slug: 'create-vlang-app',
    description:
      'Scaffolding for the V language — built with V ecosystem tooling including Web, CLI, and Vulpi desktop workflows.',
    status: 'production',
    badgeLabel: 'Shipped 0.1.0',
    href: 'https://create-awesome-vlang-app.vercel.app',
    colors: {
      node1: '#7c3aed',
      node2: '#0891b2',
      gradStart: '#8b5cf6',
      gradEnd: '#06b6d4',
      badgeClass:
        'bg-violet-500/15 text-violet-900 border border-violet-600/30 dark:text-violet-200 dark:border-violet-400/30',
    },
  },
  {
    name: 'Create Rust App',
    slug: 'create-rust-app',
    description:
      'Composable scaffolding for Rust — Axum, Actix, Tokio services, and CLI crates with unified project conventions.',
    status: 'production',
    badgeLabel: 'Shipped 0.4.0',
    href: 'https://github.com/Create-Rust-App',
    colors: {
      node1: '#ea580c',
      node2: '#d97706',
      gradStart: '#f97316',
      gradEnd: '#f59e0b',
      badgeClass:
        'bg-orange-500/15 text-orange-900 border border-orange-600/30 dark:text-orange-200 dark:border-orange-400/30',
    },
  },
];

function NodeGraphIcon({ colors }: { colors: EcosystemEntry['colors'] }) {
  const id = `grad-${colors.node1.replace('#', '')}-${colors.node2.replace('#', '')}`;
  return (
    <svg width="42" height="42" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={colors.gradStart} />
          <stop offset="100%" stopColor={colors.gradEnd} />
        </linearGradient>
      </defs>
      <line
        x1="11"
        y1="14"
        x2="19"
        y2="20"
        stroke={colors.node1}
        strokeOpacity="0.6"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="33"
        y1="14"
        x2="25"
        y2="20"
        stroke={colors.node2}
        strokeOpacity="0.6"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="22"
        y1="28"
        x2="22"
        y2="34"
        stroke={colors.node2}
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="9" cy="12" r="5" fill={colors.node1} />
      <circle cx="35" cy="12" r="5" fill={colors.node2} />
      <circle cx="22" cy="24" r="7" fill={`url(#${id})`} />
      <circle cx="22" cy="38" r="4" fill={colors.node2} />
    </svg>
  );
}

export function EcosystemSection() {
  return (
    <section className="w-full py-12 md:py-20 border-t border-border/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-muted/50 px-4 py-1.5 text-xs font-medium text-foreground">
            <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            <span>Create Awesome Ecosystem</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
            One philosophy. <span className="text-gradient-primary">Any language.</span>
          </h2>
          <p className="max-w-2xl text-muted-foreground md:text-lg">
            Composition-first scaffolding across Node.js &amp; TypeScript, Python, V, and Rust.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {ECOSYSTEM.map((entry) => (
            <Card
              key={entry.slug}
              className="relative flex flex-col overflow-hidden border-border/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{
                  background: `linear-gradient(90deg, ${entry.colors.gradStart}, ${entry.colors.gradEnd})`,
                }}
              />

              <CardHeader className="pb-3 pt-6 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <NodeGraphIcon colors={entry.colors} />
                  <span className={`text-xs font-semibold rounded-full px-2.5 py-0.5 ${entry.colors.badgeClass}`}>
                    {entry.badgeLabel}
                  </span>
                </div>
                <CardTitle className="text-base font-display mt-3">{entry.name}</CardTitle>
                <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                  {entry.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-0">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 px-3 text-xs gap-1.5 -ml-2 text-foreground/80 hover:text-foreground"
                  asChild
                >
                  <Link href={entry.href} target="_blank" rel="noreferrer">
                    Explore
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
