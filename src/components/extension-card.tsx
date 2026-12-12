import { Puzzle } from 'lucide-react';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Extension } from '@/lib/schemas';

interface ExtensionCardProps {
  extension: Extension;
  templateSlug?: string;
}

export function ExtensionCard({ extension, templateSlug }: ExtensionCardProps) {
  const href = templateSlug
    ? `/templates/${templateSlug}/extensions/${extension.slug}`
    : `/extensions/${extension.slug}`;

  return (
    <Link
      href={href}
      className="block h-full rounded-xl focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Card className="flex flex-col h-full overflow-hidden border-border/70 transition-all duration-300 hover:shadow-md hover:shadow-amber-500/10 cursor-pointer group gradient-border-subtle hover-raise bg-card/90 backdrop-blur-xs">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-10 w-10 rounded-md bg-linear-to-br from-teal-600/15 to-amber-500/15 flex items-center justify-center">
              <Puzzle className="h-5 w-5 text-teal-700 dark:text-teal-300" aria-hidden="true" />
            </div>
            <div className="text-xs font-medium text-muted-foreground">{extension.category}</div>
          </div>
          <CardTitle className="text-xl leading-snug text-foreground group-hover:text-primary transition-colors duration-300">
            {extension.name}
          </CardTitle>
          <CardDescription className="line-clamp-3 text-muted-foreground">{extension.description}</CardDescription>
          <div className="flex flex-wrap gap-1 mt-2">
            {(Array.isArray(extension.type) ? extension.type : [extension.type]).map((t) => (
              <span
                key={t}
                className="text-[11px] rounded border border-border/80 bg-muted/40 px-1.5 py-0.5 text-muted-foreground font-mono"
              >
                {t}
              </span>
            ))}
          </div>
        </CardHeader>
        <CardContent className="flex-1 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {extension.labels.slice(0, 3).map((label) => (
              <Badge key={label} variant="secondary" className="text-xs transition-colors duration-300">
                {label}
              </Badge>
            ))}
            {extension.labels.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{extension.labels.length - 3} more
              </Badge>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex flex-wrap items-start gap-x-1 gap-y-1 text-xs text-muted-foreground">
          <span className="shrink-0">Compatible with:</span>
          <span className="min-w-0 wrap-break-word">
            {Array.isArray(extension.type) ? extension.type.join(', ') : extension.type}
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
}
