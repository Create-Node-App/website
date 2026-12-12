import { afterEach, describe, expect, it, vi } from 'vitest';
import { getTemplatesData } from '../data';
import { getFallbackData } from '../mock-data';
import { isCompatible } from '../utils';

describe('getTemplatesData', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    delete process.env.CNA_TEMPLATES_URL;
  });

  it('parses cna-templates catalog containing desktop-applications, vulpi-starter, vulpi-desktop, and array template types', async () => {
    const payload = {
      categories: [
        {
          slug: 'frontend-applications',
          name: 'Frontend Applications',
          description: 'Client-side and content-first starters for SPAs and static sites.',
          details: 'React + Vite for SPAs, Astro for content sites.',
          labels: ['Frontend', 'React', 'Web'],
        },
        {
          slug: 'desktop-applications',
          name: 'Desktop Applications',
          description: 'Cross-platform native desktop starters powered by Vulpi and web frontends.',
          details: 'Native desktop app with system webview rendering and typed IPC.',
          labels: ['Desktop', 'Vulpi', 'WebView', 'V', 'Native'],
        },
      ],
      templates: [
        {
          name: 'React Vite Boilerplate',
          slug: 'react-vite-boilerplate',
          description: 'React SPA starter powered by Vite.',
          url: 'https://github.com/Create-Node-App/cna-templates/tree/main/templates/react-vite-starter',
          type: 'react',
          category: 'frontend-applications',
          labels: ['React', 'Vite', 'TypeScript'],
        },
        {
          name: 'Vulpi Vite Starter',
          slug: 'vulpi-starter',
          description: 'Cross-platform Vulpi desktop app with React, Vite, TypeScript, and typed IPC.',
          url: 'https://github.com/Create-Node-App/cna-templates/tree/main/templates/vulpi-vite-starter',
          type: ['vulpi', 'react'],
          category: 'desktop-applications',
          labels: ['Vulpi', 'Desktop', 'React', 'Vite', 'TypeScript', 'V', 'WebView'],
        },
      ],
      extensions: [
        {
          name: 'Vulpi Desktop',
          slug: 'vulpi-desktop',
          description: 'Add a native Vulpi desktop shell to your React or Astro app.',
          url: 'https://github.com/Create-Node-App/cna-templates/tree/main/extensions/vulpi-desktop',
          type: ['react', 'astro'],
          category: 'Cross Platform',
          labels: ['Vulpi', 'Desktop', 'WebView'],
          incompatibleWith: ['react-electron-vite'],
        },
      ],
    };

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => payload,
    } as Response);

    const data = await getTemplatesData();
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    const vulpiTemplate = data.templates.find((t) => t.slug === 'vulpi-starter');
    const reactTemplate = data.templates.find((t) => t.slug === 'react-vite-boilerplate');
    const vulpiExtension = data.extensions.find((e) => e.slug === 'vulpi-desktop');

    expect(vulpiTemplate).toBeDefined();
    expect(vulpiTemplate?.category).toBe('desktop-applications');
    expect(vulpiTemplate?.type).toEqual(['vulpi', 'react']);
    expect(vulpiExtension).toBeDefined();
    expect(vulpiExtension?.incompatibleWith).toEqual(['react-electron-vite']);
    expect(reactTemplate && vulpiExtension ? isCompatible(reactTemplate, vulpiExtension) : false).toBe(true);
    expect(vulpiTemplate && vulpiExtension ? isCompatible(vulpiTemplate, vulpiExtension) : false).toBe(true);
  });

  it('falls back to mock data when fetch fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('network down'));
    const data = await getTemplatesData();
    expect(data).toEqual(getFallbackData());
  });
});
