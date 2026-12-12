import { ArrowRight, Code, Database, GitBranch, Globe, Layers, Monitor, TestTube } from 'lucide-react';
import Link from 'next/link';
import type React from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Category } from '@/lib/schemas';

interface TemplateCategoriesProps {
  categories: Category[];
}

export function TemplateCategories({ categories }: TemplateCategoriesProps) {
  const categoryIcons: Record<string, React.ReactNode> = {
    'frontend-applications': <Code className="h-5 w-5 text-primary" aria-hidden="true" />,
    'backend-applications': <Database className="h-5 w-5 text-teal-700 dark:text-teal-400" aria-hidden="true" />,
    'fullstack-applications': <Layers className="h-5 w-5 text-amber-700 dark:text-amber-400" aria-hidden="true" />,
    'monorepo-boilerplate': <GitBranch className="h-5 w-5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />,
    'user-acceptance-testing': <TestTube className="h-5 w-5 text-orange-700 dark:text-orange-400" aria-hidden="true" />,
    'web-extension': <Globe className="h-5 w-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />,
    'desktop-applications': <Monitor className="h-5 w-5 text-teal-700 dark:text-teal-300" aria-hidden="true" />,
  };

  const categoryIconBg: Record<string, string> = {
    'frontend-applications': 'from-amber-500/15 to-teal-600/15',
    'backend-applications': 'from-teal-600/15 to-amber-500/15',
    'fullstack-applications': 'from-amber-500/15 to-teal-600/15',
    'monorepo-boilerplate': 'from-emerald-500/15 to-teal-500/15',
    'user-acceptance-testing': 'from-amber-500/15 to-orange-500/15',
    'web-extension': 'from-blue-500/15 to-cyan-500/15',
    'desktop-applications': 'from-emerald-500/15 to-teal-500/15',
  };

  return (
    <>
      {categories.map((category) => {
        const bg = categoryIconBg[category.slug] || categoryIconBg['frontend-applications'];
        const icon = categoryIcons[category.slug] || <Code className="h-5 w-5 text-primary" aria-hidden="true" />;

        return (
          <Card
            key={category.slug}
            className="flex flex-col overflow-hidden border-border/70 transition-all duration-300 hover:shadow-md hover:shadow-primary/10 hover:-translate-y-1.5 group gradient-border shimmer bg-card/95"
          >
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <div className={`h-10 w-10 rounded-md bg-linear-to-br ${bg} flex items-center justify-center`}>
                  {icon}
                </div>
              </div>
              <CardTitle className="text-foreground group-hover:text-primary transition-colors duration-300">
                {category.name}
              </CardTitle>
              <CardDescription className="text-muted-foreground">{category.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <p className="text-sm text-muted-foreground leading-relaxed">{category.details}</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full transition-all duration-300" asChild>
                <Link href={`/templates?category=${category.slug}`}>
                  View Templates
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        );
      })}
    </>
  );
}
