import { ArrowRight, Cpu, Layers, Monitor, Shield, Terminal } from 'lucide-react';
import Link from 'next/link';
import { CopyButton } from '@/components/copy-button';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface DesktopSpotlightProps {
  hasVulpiTemplate?: boolean;
  hasVulpiExtension?: boolean;
}

const DESKTOP_PILLARS = [
  {
    icon: Monitor,
    title: 'Native OS WebViews',
    desc: 'WebKitGTK 4.1 on Linux, WKWebView on macOS, and WebView2 on Windows — zero bundled Chromium bloat.',
  },
  {
    icon: Shield,
    title: 'Typed IPC & Capabilities',
    desc: 'Deny-by-default permissions, typed V ↔ TypeScript bridge, and Ed25519 updater verification.',
  },
  {
    icon: Layers,
    title: 'Multi-Framework Starters',
    desc: 'Start with vulpi-vite-starter (React 19 + Vite 8), Vanilla TS, Vue 3, Svelte 5, SolidJS, or Next.js static export.',
  },
];

const FRAMEWORK_CHIPS = [
  'React + Vite',
  'Vanilla TS',
  'Vue 3',
  'Svelte 5',
  'SolidJS',
  'Next.js Static',
  'Astro + Addon',
];

export function DesktopSpotlight({ hasVulpiTemplate = false, hasVulpiExtension = false }: DesktopSpotlightProps) {
  const starterHref = hasVulpiTemplate ? '/templates/vulpi-starter' : '/templates';
  const extensionHref = hasVulpiExtension ? '/extensions/vulpi-desktop' : '/extensions';

  return (
    <section className="w-full py-12 md:py-20 lg:py-24 border-y border-border/50 bg-muted/25 relative overflow-hidden">
      <div className="node-graph-bg absolute inset-0 opacity-45 pointer-events-none" aria-hidden="true" />
      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-700/25 dark:border-teal-400/30 bg-teal-700/10 dark:bg-teal-400/10 px-3.5 py-1 text-xs font-semibold text-teal-800 dark:text-teal-200">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Desktop Applications · Powered by Vulpi</span>
            </div>

            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-gradient-primary">
                Web stack. Native desktop.
              </h2>
              <p className="text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
                Scaffold lightweight cross-platform desktop apps with{' '}
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">
                  vulpi-vite-starter
                </code>{' '}
                or attach the composable{' '}
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">vulpi-desktop</code>{' '}
                shell to React and Astro apps.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {DESKTOP_PILLARS.map(({ icon: Icon, title, desc }) => (
                <Card key={title} className="bg-card/85 border-border/70 gradient-border-subtle">
                  <CardHeader className="p-4 pb-2">
                    <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-md bg-teal-700/10 dark:bg-teal-400/15">
                      <Icon className="h-4 w-4 text-teal-700 dark:text-teal-300" aria-hidden="true" />
                    </div>
                    <CardTitle className="text-sm font-semibold">{title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <CardDescription className="text-xs leading-relaxed text-muted-foreground">{desc}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {FRAMEWORK_CHIPS.map((chip) => (
                <Badge key={chip} variant="secondary" className="text-xs font-medium">
                  {chip}
                </Badge>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold" asChild>
                <Link href={starterHref}>
                  {hasVulpiTemplate ? 'Explore Vulpi starter' : 'Browse template catalog'}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href={extensionHref}>
                  {hasVulpiExtension ? 'View vulpi-desktop addon' : 'Browse composable addons'}
                </Link>
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <Card className="overflow-hidden border-border/80 bg-slate-950 text-slate-100 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/85" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/85" />
                  <span className="ml-2 font-mono text-xs text-slate-300">vulpi-desktop-workflow</span>
                </div>
                <Terminal className="h-4 w-4 text-teal-300" aria-hidden="true" />
              </div>
              <CardContent className="p-5 space-y-4 font-mono text-xs sm:text-sm">
                <div className="space-y-1">
                  <p className="text-slate-300"># Dedicated React + Vite + Vulpi desktop starter</p>
                  <p className="text-amber-300">
                    $ npx create-awesome-node-app my-desktop <span className="text-teal-300">--template</span>{' '}
                    <span className="text-white">vulpi-starter</span>
                  </p>
                </div>
                <div className="border-t border-slate-800 pt-3 space-y-1">
                  <p className="text-slate-300"># Or layer Vulpi desktop onto an existing React / Astro stack</p>
                  <p className="text-amber-300">
                    $ npx create-awesome-node-app my-app <span className="text-teal-300">--template</span>{' '}
                    <span className="text-white">react-vite-boilerplate</span>{' '}
                    <span className="text-teal-300">--addons</span>{' '}
                    <span className="text-white">react-tailwindcss vulpi-desktop</span>
                  </p>
                </div>
                <div className="border-t border-slate-800 pt-3">
                  <CopyButton
                    command="npx create-awesome-node-app my-desktop --template vulpi-starter"
                    variant="secondary"
                    size="sm"
                    className="w-full bg-slate-800 text-slate-100 hover:bg-slate-700 border border-slate-700"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
