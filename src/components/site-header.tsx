'use client';

import { Gauge, Github, Menu, Package, Search } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { BrandLogo } from '@/components/brand-logo';
import { CommunityLogo } from '@/components/community-logo';
import { usePerformanceMode } from '@/components/performance-provider';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { DISCORD_INVITE_URL } from '@/lib/community';
import { cn } from '@/lib/utils';

interface NavItem {
  href: string;
  label: string;
}

const navItems: NavItem[] = [
  { href: '/templates', label: 'Templates' },
  { href: '/extensions', label: 'Extensions' },
  { href: '/docs', label: 'Docs' },
];

export function SiteHeader({ onOpenCommand }: { onOpenCommand?: () => void }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { performanceMode, togglePerformanceMode } = usePerformanceMode();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-colors backdrop-blur-md supports-backdrop-filter:bg-background/75',
        scrolled
          ? 'bg-background/90 shadow-xs border-b border-border/70'
          : 'bg-background/60 border-b border-border/30',
      )}
    >
      <div className="container flex h-16 items-center gap-2 sm:gap-4">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 group">
          <BrandLogo size={34} className="transition-transform duration-300 group-hover:scale-105" />
          <span className="sr-only sm:hidden">Create Node App</span>
          <div className="hidden min-w-0 flex-col sm:flex">
            <span className="font-display text-sm font-bold leading-tight tracking-tight text-foreground truncate">
              create-node-app
            </span>
            <span className="text-[11px] text-muted-foreground leading-tight hidden md:block">
              one command · any stack
            </span>
          </div>
          <span className="sr-only"> home</span>
        </Link>

        <nav aria-label="Primary" className="ml-auto hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-muted/60 hover:text-foreground',
                  active ? 'text-foreground font-semibold bg-muted/50' : 'text-muted-foreground',
                )}
              >
                <span>{item.label}</span>
                {active && (
                  <span className="absolute left-1/2 bottom-0.5 h-0.5 w-5 -translate-x-1/2 rounded-full bg-primary" />
                )}
              </Link>
            );
          })}
        </nav>

        <Button
          size="sm"
          className="hidden lg:inline-flex bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-xs text-xs"
          asChild
        >
          <Link href="/templates">Get started</Link>
        </Button>

        <div className="ml-auto flex items-center gap-1 md:gap-1.5 lg:ml-0">
          <Button
            variant={performanceMode ? 'secondary' : 'ghost'}
            size="icon"
            aria-label="Toggle reduced effects mode"
            title="Toggle reduced effects mode"
            onClick={togglePerformanceMode}
            className={cn('hidden sm:inline-flex', performanceMode && 'text-primary')}
          >
            <Gauge className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="hidden md:inline-flex"
            aria-label="Open command palette (Ctrl+K)"
            title="Search (Ctrl+K)"
            onClick={onOpenCommand}
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </Button>
          <ThemeToggle />
          <Button variant="ghost" size="icon" className="hidden sm:inline-flex" asChild>
            <Link
              href="https://www.npmjs.com/package/create-awesome-node-app"
              target="_blank"
              rel="noreferrer"
              aria-label="NPM Package"
            >
              <Package className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" className="hidden sm:inline-flex" asChild>
            <Link href={DISCORD_INVITE_URL} target="_blank" rel="noreferrer" aria-label="Discord Community">
              <CommunityLogo size={20} className="rounded" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="https://github.com/Create-Node-App" target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button variant="outline" size="icon" className="md:hidden" aria-label="Search" onClick={onOpenCommand}>
            <Search className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden" aria-label="Open menu">
                <Menu className="h-4 w-4" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(100%,20rem)] overflow-y-auto">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2 font-display">
                  <BrandLogo size={24} />
                  <span>create-node-app</span>
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1">
                {navItems.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(item.href + '/');
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        'rounded-md px-3 py-3 text-base font-medium transition-colors hover:bg-muted',
                        active ? 'bg-muted text-foreground font-semibold' : 'text-muted-foreground',
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
              <Separator className="my-4" />
              <div className="flex flex-col gap-2">
                <Button className="w-full" asChild>
                  <Link href="/templates">Explore templates</Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={togglePerformanceMode}>
                  <Gauge className="mr-2 h-4 w-4" aria-hidden="true" />
                  {performanceMode ? 'Disable reduced effects' : 'Enable reduced effects'}
                </Button>
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link href="https://www.npmjs.com/package/create-awesome-node-app" target="_blank" rel="noreferrer">
                    <Package className="mr-2 h-4 w-4" aria-hidden="true" />
                    npm Package
                  </Link>
                </Button>
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link href={DISCORD_INVITE_URL} target="_blank" rel="noreferrer">
                    <CommunityLogo size={16} className="mr-2 rounded" />
                    Discord Community
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
