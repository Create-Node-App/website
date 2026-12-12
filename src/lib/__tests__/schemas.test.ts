import { describe, expect, it } from 'vitest';
import { categorySchema, extensionSchema, templateSchema, templatesDataSchema } from '../schemas';

describe('categorySchema', () => {
  it('should validate a valid category', () => {
    const validCategory = {
      slug: 'frontend-applications',
      name: 'Frontend Applications',
      description: 'Templates for building web interfaces.',
      details: 'Discover templates for React, Vue, and other frameworks.',
      labels: ['Frontend', 'UI', 'React'],
    };
    expect(categorySchema.safeParse(validCategory).success).toBe(true);
  });

  it('should reject a category with missing required fields', () => {
    const invalidCategory = {
      slug: 'frontend-applications',
      name: 'Frontend Applications',
    };
    expect(categorySchema.safeParse(invalidCategory).success).toBe(false);
  });
});

describe('templateSchema', () => {
  it('should validate a valid template', () => {
    const validTemplate = {
      name: 'React Vite Starter',
      description: 'A fast React boilerplate with Vite.',
      url: 'https://github.com/Create-Node-App/cna-templates/tree/main/templates/react-vite-starter',
      type: 'react',
      category: 'frontend-applications',
      labels: ['React', 'Vite', 'TypeScript'],
      slug: 'react-vite-starter',
    };
    expect(templateSchema.safeParse(validTemplate).success).toBe(true);
  });

  it('should validate a template with array type', () => {
    const validTemplate = {
      name: 'Vulpi Vite Starter',
      description: 'Cross-platform Vulpi desktop app with React, Vite, and TypeScript.',
      url: 'https://github.com/Create-Node-App/cna-templates/tree/main/templates/vulpi-vite-starter',
      type: ['vulpi', 'react'],
      category: 'desktop-applications',
      labels: ['Vulpi', 'Desktop', 'React', 'Vite', 'TypeScript'],
      slug: 'vulpi-starter',
    };
    expect(templateSchema.safeParse(validTemplate).success).toBe(true);
  });

  it('should reject a template with invalid url', () => {
    const invalidTemplate = {
      name: 'React Vite Starter',
      description: 'A fast React boilerplate.',
      url: 'not-a-url',
      type: 'react',
      category: 'frontend-applications',
      labels: ['React'],
      slug: 'react-vite-starter',
    };
    expect(templateSchema.safeParse(invalidTemplate).success).toBe(false);
  });
});

describe('extensionSchema', () => {
  it('should validate a valid extension with string type', () => {
    const validExtension = {
      name: 'Tailwind CSS',
      description: 'Add Tailwind CSS.',
      url: 'https://github.com/Create-Node-App/cna-templates/tree/main/extensions/react-tailwindcss',
      type: 'react',
      category: 'UI',
      labels: ['Tailwind', 'CSS'],
      slug: 'tailwind-css',
    };
    expect(extensionSchema.safeParse(validExtension).success).toBe(true);
  });

  it('should validate a valid extension with array type', () => {
    const validExtension = {
      name: 'GitHub Setup',
      description: 'Add GitHub automation.',
      url: 'https://github.com/Create-Node-App/cna-templates/tree/main/extensions/all-github-setup',
      type: ['react', 'nextjs', 'backend'],
      category: 'Tooling',
      labels: ['GitHub', 'CI/CD'],
      slug: 'github-setup',
    };
    expect(extensionSchema.safeParse(validExtension).success).toBe(true);
  });
});

describe('templatesDataSchema', () => {
  it('should validate complete templates data including desktop-applications and vulpi entries', () => {
    const validData = {
      templates: [
        {
          name: 'React Vite Starter',
          description: 'A fast React boilerplate.',
          url: 'https://github.com/example/react-vite',
          type: 'react',
          category: 'frontend-applications',
          labels: ['React'],
          slug: 'react-vite-starter',
        },
        {
          name: 'Vulpi Vite Starter',
          description: 'Cross-platform Vulpi desktop app.',
          url: 'https://github.com/Create-Node-App/cna-templates/tree/main/templates/vulpi-vite-starter',
          type: ['vulpi', 'react'],
          category: 'desktop-applications',
          labels: ['Vulpi', 'Desktop', 'WebView'],
          slug: 'vulpi-starter',
        },
      ],
      extensions: [
        {
          name: 'Tailwind CSS',
          description: 'Add Tailwind CSS.',
          url: 'https://github.com/example/tailwind',
          type: ['react', 'vulpi'],
          category: 'UI',
          labels: ['CSS'],
          slug: 'tailwind-css',
        },
        {
          name: 'Vulpi Desktop',
          description: 'Add a native Vulpi desktop shell.',
          url: 'https://github.com/Create-Node-App/cna-templates/tree/main/extensions/vulpi-desktop',
          type: ['react', 'astro'],
          category: 'Cross Platform',
          labels: ['Vulpi', 'Desktop'],
          slug: 'vulpi-desktop',
          incompatibleWith: ['react-electron-vite'],
        },
      ],
      categories: [
        {
          slug: 'frontend-applications',
          name: 'Frontend Applications',
          description: 'Templates for building web interfaces.',
          details: 'Build web interfaces.',
          labels: ['Frontend'],
        },
        {
          slug: 'desktop-applications',
          name: 'Desktop Applications',
          description: 'Cross-platform native desktop starters powered by Vulpi.',
          details: 'Native desktop app with system webview rendering.',
          labels: ['Desktop', 'Vulpi', 'WebView'],
        },
      ],
    };
    expect(templatesDataSchema.safeParse(validData).success).toBe(true);
  });
});
