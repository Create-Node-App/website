'use client';
import { RotateCcw, Search } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { AnimatedGradient } from '@/components/animated-gradient';
import { AnnouncementBanner } from '@/components/announcement-banner';
import { ExtensionCard } from '@/components/extension-card';
import { HeroSection } from '@/components/hero-section';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getTemplatesData } from '@/lib/data';
import type { Extension } from '@/lib/schemas';
import { cn } from '@/lib/utils';

interface ExtensionsPageClientProps {
  initialExtensions?: Extension[];
}

export function ExtensionsPageClient({ initialExtensions }: ExtensionsPageClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const typeParam = searchParams.get('type') || '';
  const searchParam = searchParams.get('search') || '';

  const [extensions, setExtensions] = useState<Extension[]>(initialExtensions ?? []);
  const [isLoading, setIsLoading] = useState(!initialExtensions);
  const [searchQuery, setSearchQuery] = useState(searchParam);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedType, setSelectedType] = useState(typeParam);

  useEffect(() => {
    setSelectedType(typeParam);
  }, [typeParam]);

  useEffect(() => {
    setSearchQuery(searchParam);
  }, [searchParam]);

  useEffect(() => {
    if (initialExtensions) return;
    async function fetchData() {
      setIsLoading(true);
      const data = await getTemplatesData();
      setExtensions(data.extensions);
      setIsLoading(false);
    }
    fetchData();
  }, [initialExtensions]);

  const templateTypes = React.useMemo(
    () =>
      Array.from(
        new Set(
          extensions
            .flatMap((ext) => (Array.isArray(ext.type) ? ext.type : [ext.type]))
            .filter((type) => type !== 'all'),
        ),
      ).sort(),
    [extensions],
  );

  const extensionCategories = React.useMemo(() => [...new Set(extensions.map((e) => e.category))].sort(), [extensions]);

  const filteredExtensions = React.useMemo(() => {
    let filtered = [...extensions];
    if (selectedCategory) {
      filtered = filtered.filter((extension) => extension.category === selectedCategory);
    }
    if (selectedType && selectedType !== 'all') {
      filtered = filtered.filter((extension) =>
        Array.isArray(extension.type)
          ? extension.type.includes(selectedType) || extension.type.includes('all')
          : extension.type === selectedType || extension.type === 'all',
      );
    }
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (extension) =>
          extension.name.toLowerCase().includes(query) ||
          extension.description.toLowerCase().includes(query) ||
          extension.labels.some((label) => label.toLowerCase().includes(query)),
      );
    }
    return filtered;
  }, [selectedType, selectedCategory, searchQuery, extensions]);

  const handleTypeChange = (value: string) => {
    const normalized = value === 'all' ? '' : value;
    setSelectedType(normalized);
    const params = new URLSearchParams(searchParams.toString());
    if (!normalized) params.delete('type');
    else params.set('type', normalized);
    const qs = params.toString();
    router.push(qs ? `/extensions?${qs}` : '/extensions');
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set('search', value);
    else params.delete('search');
    const qs = params.toString();
    router.replace(qs ? `/extensions?${qs}` : '/extensions', { scroll: false });
  };

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedType('');
    router.push('/extensions');
  };

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <AnnouncementBanner
          message={
            <span>
              Layer composable addons onto any compatible template with automatic merge &amp; conflict checks.
            </span>
          }
          ctaHref="/docs/extensions"
          ctaLabel="How extensions work"
        />

        <HeroSection
          title={<span>Extensions</span>}
          description="Modular addons for styling, state management, auth, databases, testing, and Vulpi desktop shells."
          subtle
          glow={false}
        />

        <section className="relative -mt-4 md:-mt-6">
          <div className="absolute inset-0 z-0 opacity-35 pointer-events-none">
            <AnimatedGradient />
          </div>
          <div className="container relative z-10">
            <div className="mx-auto max-w-5xl py-4 fade-in-up-delay-1 space-y-4">
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('')}
                  className={cn(
                    'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors',
                    selectedCategory === ''
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
                  )}
                >
                  All ({extensions.length})
                </button>
                {extensionCategories.map((cat) => (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors',
                      selectedCategory === cat
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="flex flex-col gap-3 md:flex-row md:items-center">
                <div className="relative flex-1 min-w-0">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  <Input
                    type="search"
                    aria-label="Search extensions"
                    placeholder="Search extensions by name, feature, or tag..."
                    className="w-full bg-card/90 backdrop-blur-xs pl-9 border-border focus:border-primary transition-colors"
                    value={searchQuery}
                    onChange={handleSearchChange}
                  />
                </div>
                <div className="flex items-center gap-2 w-full md:w-auto">
                  <Select value={selectedType || 'all'} onValueChange={handleTypeChange}>
                    <SelectTrigger
                      aria-label="Filter extensions by template type"
                      className="w-full md:w-[200px] bg-card/90 backdrop-blur-xs border-border"
                    >
                      <SelectValue placeholder="Template Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      {templateTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {(selectedCategory || selectedType || searchQuery) && (
                    <Button variant="outline" size="sm" onClick={handleReset} className="shrink-0">
                      <RotateCcw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                      Reset
                    </Button>
                  )}
                </div>
              </div>
              <div className="text-xs text-muted-foreground">
                Showing <strong className="text-foreground">{filteredExtensions.length}</strong> of{' '}
                <strong className="text-foreground">{extensions.length}</strong> extensions
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 pb-12 md:grid-cols-2 lg:grid-cols-3">
              {isLoading ? (
                <div className="col-span-full text-center py-12">
                  <p className="text-muted-foreground">Loading extensions...</p>
                </div>
              ) : filteredExtensions.length > 0 ? (
                filteredExtensions.map((extension, index) => (
                  <div key={extension.slug} className={`fade-in-up-delay-${(index % 3) + 1}`}>
                    <ExtensionCard extension={extension} />
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-12 space-y-3 rounded-xl border border-border/70 bg-card/60">
                  <p className="text-muted-foreground">
                    No extensions matched your current filter. Try resetting filters or switching template types.
                  </p>
                  <Button variant="outline" size="sm" onClick={handleReset}>
                    Reset filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
