import type { TemplatesData } from './schemas';

export const mockTemplatesData: TemplatesData = {
  categories: [
    {
      slug: 'frontend-applications',
      name: 'Frontend Applications',
      description: 'Client-side and content-first starters for SPAs and static sites.',
      details:
        'Pick these when you need a browser UI without a full-stack framework — React + Vite for SPAs, Astro for content sites.',
      labels: ['Frontend', 'UI', 'React', 'Vue', 'Web'],
    },
    {
      slug: 'backend-applications',
      name: 'Backend Applications',
      description: 'API and service starters for NestJS, Hono, and similar Node backends.',
      details:
        'Use when the deliverable is an HTTP API or worker — NestJS for modular services, Hono for lean edge/serverless handlers.',
      labels: ['Backend', 'API', 'Server', 'Node.js', 'Express', 'NestJS'],
    },
    {
      slug: 'fullstack-applications',
      name: 'Full Stack Applications',
      description: 'Frameworks that own routing, rendering, and server logic in one app.',
      details: 'Choose Next.js or React Router (Remix) when UI and server routes should live in the same codebase.',
      labels: ['FullStack', 'Frontend', 'Backend', 'Next.js', 'Remix'],
    },
    {
      slug: 'desktop-applications',
      name: 'Desktop Applications',
      description: 'Cross-platform native desktop starters powered by Vulpi and modern web UIs.',
      details:
        'Native OS webview rendering, typed V ↔ TypeScript IPC, deny-by-default capabilities, and native bundling.',
      labels: ['Desktop', 'Vulpi', 'WebView', 'V', 'Native'],
    },
    {
      slug: 'monorepo-boilerplate',
      name: 'Monorepo Boilerplate',
      description: 'Multi-package workspaces with shared tooling and release flow.',
      details: 'Start here when you need apps and packages in one repo with Turborepo pipelines and Changesets.',
      labels: ['Monorepo', 'Workspaces', 'Turborepo', 'Nx', 'Lerna'],
    },
    {
      slug: 'user-acceptance-testing',
      name: 'User Acceptance Testing',
      description: 'Browser automation projects for end-to-end acceptance suites.',
      details: 'Use when the repo itself is a WebdriverIO test harness, not an application under test.',
      labels: ['Testing', 'End-to-End', 'Cypress', 'Playwright', 'Selenium'],
    },
    {
      slug: 'web-extension',
      name: 'Web Extension',
      description: 'Browser extension starters with React and Vite.',
      details:
        'Scaffold popup, options, and newtab surfaces that target Chrome, Firefox, and Edge via WebExtension APIs.',
      labels: ['WebExtension', 'Browser', 'Chrome', 'Firefox', 'Edge'],
    },
  ],
  templates: [
    {
      slug: 'nextjs-saas-ai-starter',
      name: 'Next.js SaaS AI Starter',
      description: 'Multi-tenant Next.js SaaS starter with AI SDK, Drizzle ORM, pgvector, Auth.js v5, PBAC, and i18n.',
      url: 'https://github.com/Create-Node-App/cna-templates/tree/main/templates/nextjs-saas-ai-starter',
      type: 'nextjs-saas-ai',
      category: 'fullstack-applications',
      labels: ['Next.js', 'SaaS', 'AI', 'PostgreSQL', 'Drizzle'],
    },
    {
      slug: 'react-vite-boilerplate',
      name: 'React Vite Boilerplate',
      description: 'A modern React + Vite boilerplate with TypeScript, ESLint, Prettier, and composable addons.',
      url: 'https://github.com/Create-Node-App/cna-templates/tree/main/templates/react-vite-starter',
      type: 'react',
      category: 'frontend-applications',
      labels: ['React', 'Vite', 'TypeScript', 'ESLint', 'Prettier'],
    },
    {
      slug: 'nestjs-boilerplate',
      name: 'NestJS Boilerplate',
      description: 'Modular NestJS API with TypeScript, ESLint, and Prettier for scalable backend services.',
      url: 'https://github.com/Create-Node-App/cna-templates/tree/main/templates/nestjs-starter',
      type: 'nestjs-backend',
      category: 'backend-applications',
      labels: ['NestJS', 'TypeScript', 'API', 'Backend'],
    },
    {
      slug: 'nextjs-starter',
      name: 'Next.js Starter',
      description: 'Next.js App Router starter with TypeScript and feature-based architecture.',
      url: 'https://github.com/Create-Node-App/cna-templates/tree/main/templates/nextjs-starter',
      type: 'nextjs',
      category: 'fullstack-applications',
      labels: ['Next.js', 'React', 'TypeScript', 'App Router'],
    },
  ],
  extensions: [
    {
      slug: 'react-tailwindcss',
      name: 'Tailwind CSS',
      description: 'Add Tailwind CSS to your React project for utility-first styling.',
      url: 'https://github.com/Create-Node-App/cna-templates/tree/main/extensions/react-tailwindcss',
      type: 'react',
      category: 'Styling',
      labels: ['React', 'Tailwind CSS', 'Styling'],
    },
    {
      slug: 'react-zustand',
      name: 'Zustand',
      description: 'Lightweight state management for React with TypeScript.',
      url: 'https://github.com/Create-Node-App/cna-templates/tree/main/extensions/react-zustand',
      type: 'react',
      category: 'State Management',
      labels: ['React', 'Zustand', 'State'],
    },
    {
      slug: 'all-github-setup',
      name: 'GitHub Setup',
      description: 'Configure GitHub Actions CI, issue templates, and PR workflows.',
      url: 'https://github.com/Create-Node-App/cna-templates/tree/main/extensions/all-github-setup',
      type: 'all',
      category: 'Tooling',
      labels: ['GitHub', 'CI/CD', 'Actions'],
    },
  ],
};

export function getFallbackData(): TemplatesData {
  return mockTemplatesData;
}
