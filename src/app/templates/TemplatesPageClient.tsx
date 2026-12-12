'use client';
import { RotateCcw, Search } from 'lucide-react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { AnimatedGradient } from '@/components/animated-gradient';
import { AnnouncementBanner } from '@/components/announcement-banner';
import { HeroSection } from '@/components/hero-section';
import { TemplateCard } from '@/components/template-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getTemplatesData } from '@/lib/data';
import type { Category, Template } from '@/lib/schemas';
import { cn } from '@/lib/utils';

interface TemplatesPageClientProps {
  initialTemplates?: Template[];
  initialCategories?: Category[];
}

export function TemplatesPageClient({ initialTemplates, initialCategories }: TemplatesPageClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category') || '';
  const searchParam = searchParams.get('search') || '';

  const [templates, setTemplates] = useState<Template[]>(initialTemplates ?? []);
  const [categories, setCategories] = useState<Category[]>(initialCategories ?? []);
  const [isLoading, setIsLoading] = useState(!initialTemplates);
  const [searchQuery, setSearchQuery] = useState(searchParam);
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);

  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  useEffect(() => {
    setSearchQuery(searchParam);
  }, [searchParam]);

  useEffect(() => {
    if (initialTemplates && initialCategories) return;
    async function fetchData() {
      setIsLoading(true);
      const data = await getTemplatesData();
      setTemplates(data.templates);
      setCategories(data.categories);
      setIsLoading(false);
    }
    fetchData();
  }, [initialTemplates, initialCategories]);

  const filteredTemplates = React.useMemo(() => {
    let filtered = [...templates];
    if (selectedCategory && selectedCategory !== 'all') {
      filtered = filtered.filter((template) => template.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (template) =>
          template.name.toLowerCase().includes(query) ||
          template.description.toLowerCase().includes(query) ||
          template.labels.some((label) => label.toLowerCase().includes(query)),
      );
    }
    return filtered;
  }, [selectedCategory, searchQuery, templates]);

  const handleCategoryChange = (value: string) => {
    const normalized = value === 'all' ? '' : value;
    setSelectedCategory(normalized);
    const params = new URLSearchParams(searchParams.toString());
    if (!normalized) params.delete('category');
    else params.set('category', normalized);
    const qs = params.toString();
    router.push(qs ? `/templates?${qs}` : '/templates');
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set('search', value);
    else params.delete('search');
    const qs = params.toString();
    router.replace(qs ? `/templates?${qs}` : '/templates', { scroll: false });
  };

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('');
    router.push('/templates');
  };

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <AnnouncementBanner
          message={<span>Every generated project ships with an AI-ready AGENTS.md contract.</span>}
          ctaHref="/docs/agents-md"
          ctaLabel="Learn more"
        />
        <HeroSection
          title={<span>Templates</span>}
          description="Browse production-ready starters across Web, APIs, Monorepos, SaaS AI, and Vulpi Desktop."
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
                  onClick={() => handleCategoryChange('all')}
                  className={cn(
                    'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors',
                    selectedCategory === ''
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
                  )}
                >
                  All ({templates.length})
                </button>
                {categories.map((cat) => (
                  <button
                    type="button"
                    key={cat.slug}
                    onClick={() => handleCategoryChange(cat.slug)}
                    className={cn(
                      'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors',
                      selectedCategory === cat.slug
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
                    )}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
              <div className="flex flex-col gap-3 md:flex-row md:items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  <Input
                    type="search"
                    aria-label="Search templates"
                    placeholder="Search templates by name, framework, or tag..."
                    className="w-full bg-card/90 backdrop-blur-xs pl-9 border-border focus:border-primary transition-colors"
                    value={searchQuery}
                    onChange={handleSearchChange}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Select value={selectedCategory || 'all'} onValueChange={handleCategoryChange}>
                    <SelectTrigger
                      aria-label="Filter templates by category"
                      className="w-full md:w-[210px] bg-card/90 backdrop-blur-xs border-border"
                    >
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {categories.map((category) => (
                        <SelectItem key={category.slug} value={category.slug}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {(selectedCategory || searchQuery) && (
                    <Button variant="outline" size="sm" onClick={handleReset} className="shrink-0">
                      <RotateCcw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                      Reset
                    </Button>
                  )}
                </div>
              </div>
              <div className="text-xs text-muted-foreground">
                Showing <strong className="text-foreground">{filteredTemplates.length}</strong> of{' '}
                <strong className="text-foreground">{templates.length}</strong> templates
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 pb-12 md:grid-cols-2 lg:grid-cols-3">
              {isLoading ? (
                <div className="col-span-full text-center py-12">
                  <p className="text-muted-foreground">Loading templates...</p>
                </div>
              ) : filteredTemplates.length > 0 ? (
                filteredTemplates.map((template, index) => (
                  <div key={template.slug} className={`fade-in-up-delay-${(index % 3) + 1}`}>
                    <Link
                      href={`/templates/${template.slug}`}
                      className="block h-full rounded-xl focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <TemplateCard template={template} />
                    </Link>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-12 space-y-3 rounded-xl border border-border/70 bg-card/60">
                  <p className="text-muted-foreground">
                    No templates matched your current filter. Try resetting filters or browsing all categories.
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
