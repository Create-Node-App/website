import { Package } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Template } from '@/lib/schemas';
import { cn, formatTypeLabel } from '@/lib/utils';

interface TemplateCardProps {
  template: Template;
}

const categoryColors: Record<string, string> = {
  'frontend-applications': 'border-l-amber-600 dark:border-l-amber-400',
  'backend-applications': 'border-l-teal-700 dark:border-l-teal-400',
  'fullstack-applications': 'border-l-violet-600 dark:border-l-violet-400',
  'full-stack-applications': 'border-l-violet-600 dark:border-l-violet-400',
  'monorepo-boilerplate': 'border-l-blue-600 dark:border-l-blue-400',
  'user-acceptance-testing': 'border-l-orange-600 dark:border-l-orange-400',
  'web-extension': 'border-l-cyan-700 dark:border-l-cyan-400',
  'desktop-applications': 'border-l-emerald-700 dark:border-l-emerald-400',
};

export function TemplateCard({ template }: TemplateCardProps) {
  const accentColor = categoryColors[template.category] ?? 'border-l-primary';
  return (
    <Card
      className={cn(
        'flex flex-col h-full overflow-hidden border-border/70 transition-all duration-300 cursor-pointer group gradient-border-subtle hover-raise bg-card/90 backdrop-blur-xs border-l-4',
        accentColor,
      )}
    >
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-10 w-10 rounded-md bg-linear-to-br from-primary/15 to-teal-600/15 flex items-center justify-center">
            <Package className="h-5 w-5 text-primary" aria-hidden="true" />
          </div>
          <div className="text-xs font-medium text-muted-foreground">{template.category}</div>
        </div>
        <CardTitle className="text-xl leading-snug text-foreground group-hover:text-primary transition-colors duration-300">
          {template.name}
        </CardTitle>
        <CardDescription className="line-clamp-3 text-muted-foreground">{template.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pt-2">
        <div className="flex flex-wrap gap-1.5">
          {template.labels.slice(0, 3).map((label) => (
            <Badge key={label} variant="secondary" className="text-xs transition-colors duration-300">
              {label}
            </Badge>
          ))}
          {template.labels.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{template.labels.length - 3} more
            </Badge>
          )}
        </div>
      </CardContent>
      <CardFooter className="text-xs text-muted-foreground">Type: {formatTypeLabel(template.type)}</CardFooter>
    </Card>
  );
}
