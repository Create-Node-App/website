'use client';

import { useEffect, useState } from 'react';

const STACKS = [
  {
    label: 'React + Vite',
    lines: [
      { prefix: '$', text: ' npx create-awesome-node-app my-app', color: 'text-foreground' },
      { prefix: '✔', text: ' Template   react-vite-boilerplate', color: 'text-emerald-700 dark:text-emerald-400' },
      {
        prefix: '✔',
        text: ' Extensions react-zustand · react-tailwindcss · vitest',
        color: 'text-emerald-700 dark:text-emerald-400',
      },
      { prefix: '✔', text: ' Installing dependencies...', color: 'text-muted-foreground' },
      { prefix: '✔', text: ' Ready. cd my-app && npm run dev', color: 'text-primary font-semibold' },
    ],
  },
  {
    label: 'Vulpi Desktop',
    lines: [
      { prefix: '$', text: ' npx create-awesome-node-app my-desktop', color: 'text-foreground' },
      {
        prefix: '✔',
        text: ' Template   vulpi-starter (React + Vite + V)',
        color: 'text-emerald-700 dark:text-emerald-400',
      },
      {
        prefix: '✔',
        text: ' Bridge     Typed IPC · WebView · vulpi.config.json',
        color: 'text-emerald-700 dark:text-emerald-400',
      },
      { prefix: '✔', text: ' Installing dependencies...', color: 'text-muted-foreground' },
      { prefix: '✔', text: ' Ready. cd my-desktop && npm run dev', color: 'text-primary font-semibold' },
    ],
  },
  {
    label: 'NestJS API',
    lines: [
      { prefix: '$', text: ' npx create-awesome-node-app my-api', color: 'text-foreground' },
      { prefix: '✔', text: ' Template   nestjs-boilerplate', color: 'text-emerald-700 dark:text-emerald-400' },
      {
        prefix: '✔',
        text: ' Extensions drizzle-orm-postgresql · openapi',
        color: 'text-emerald-700 dark:text-emerald-400',
      },
      { prefix: '✔', text: ' Installing dependencies...', color: 'text-muted-foreground' },
      { prefix: '✔', text: ' Ready. cd my-api && npm run start:dev', color: 'text-primary font-semibold' },
    ],
  },
  {
    label: 'Next.js SaaS',
    lines: [
      { prefix: '$', text: ' npx create-awesome-node-app my-saas', color: 'text-foreground' },
      { prefix: '✔', text: ' Template   nextjs-saas-ai-starter', color: 'text-emerald-700 dark:text-emerald-400' },
      {
        prefix: '✔',
        text: ' Stack      Auth.js v5 · Drizzle · pgvector · AI SDK',
        color: 'text-emerald-700 dark:text-emerald-400',
      },
      { prefix: '✔', text: ' Installing dependencies...', color: 'text-muted-foreground' },
      { prefix: '✔', text: ' Ready. cd my-saas && npm run dev', color: 'text-primary font-semibold' },
    ],
  },
];

export function AnimatedTerminal() {
  const [stackIdx, setStackIdx] = useState(0);
  const [runId, setRunId] = useState(0);
  const [visibleLines, setVisibleLines] = useState(1);
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    const stack = STACKS[stackIdx];
    const lineTimers: ReturnType<typeof setTimeout>[] = [];
    stack.lines.forEach((_, i) => {
      lineTimers.push(setTimeout(() => setVisibleLines(i + 1), i * 380 + 150));
    });

    const cycleTimer = setTimeout(
      () => {
        setVisibleLines(1);
        setStackIdx((prev) => (prev + 1) % STACKS.length);
      },
      stack.lines.length * 380 + 2800,
    );

    return () => {
      lineTimers.forEach(clearTimeout);
      clearTimeout(cycleTimer);
    };
  }, [stackIdx, runId]);

  useEffect(() => {
    const t = setInterval(() => setCursorVisible((v) => !v), 530);
    return () => clearInterval(t);
  }, []);

  const stack = STACKS[stackIdx];

  return (
    <div className="relative w-full max-w-lg rounded-xl border border-border/80 bg-card/95 backdrop-blur-xs overflow-hidden elevation-md font-mono text-sm">
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border/60 bg-muted/60">
        <span className="h-3 w-3 rounded-full bg-red-500/80" />
        <span className="h-3 w-3 rounded-full bg-amber-500/80" />
        <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
        <span className="ml-2 text-xs font-medium text-foreground/80">{stack.label}</span>
        <div className="ml-auto flex gap-0.5" role="group" aria-label="Example stack demos">
          {STACKS.map((s, i) => (
            <button
              key={s.label}
              type="button"
              aria-label={`Show ${s.label}`}
              aria-pressed={i === stackIdx}
              onClick={() => {
                setVisibleLines(1);
                setStackIdx(i);
                setRunId((prev) => prev + 1);
              }}
              className="flex h-6 w-6 items-center justify-center rounded-full transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                className={`h-2.5 w-2.5 rounded-full transition-colors ${
                  i === stackIdx ? 'bg-primary' : 'bg-muted-foreground/35 hover:bg-muted-foreground/60'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
      <div className="px-4 py-4 min-h-[156px] space-y-1.5">
        {stack.lines.slice(0, visibleLines).map((line, i) => (
          <div
            key={`${stackIdx}-${i}`}
            className="flex items-start gap-2 animate-in fade-in-0 slide-in-from-bottom-1 duration-200"
          >
            <span className={`shrink-0 font-bold ${i === 0 ? 'text-muted-foreground' : line.color}`}>
              {line.prefix}
            </span>
            <span className={line.color}>{line.text}</span>
          </div>
        ))}
        {visibleLines < stack.lines.length && (
          <span
            className={`inline-block w-2 h-4 bg-primary ml-1 ${cursorVisible ? 'opacity-100' : 'opacity-0'} transition-opacity`}
          />
        )}
      </div>
    </div>
  );
}
