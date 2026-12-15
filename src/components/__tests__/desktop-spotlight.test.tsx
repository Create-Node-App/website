import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { BrandLogo } from '../brand-logo';
import { DesktopSpotlight } from '../desktop-spotlight';

afterEach(() => cleanup());

describe('BrandLogo', () => {
  it('renders accessible hidden decorative SVG with requested dimensions', () => {
    const { container } = render(<BrandLogo size={42} />);
    const svg = container.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(svg?.getAttribute('width')).toBe('42');
    expect(svg?.getAttribute('height')).toBe('42');
    expect(svg?.getAttribute('aria-hidden')).toBe('true');
  });
});

describe('DesktopSpotlight', () => {
  it('renders Vulpi desktop spotlight with catalog links when Vulpi entries are not yet live', () => {
    render(<DesktopSpotlight hasVulpiTemplate={false} hasVulpiExtension={false} />);
    expect(screen.getByText('Web stack. Native desktop.')).toBeDefined();
    expect(screen.getByRole('link', { name: /Browse template catalog/ })).toBeDefined();
    expect(screen.getByRole('link', { name: /Browse composable addons/ })).toBeDefined();
  });

  it('links directly to vulpi-starter and vulpi-desktop when present in live catalog', () => {
    render(<DesktopSpotlight hasVulpiTemplate={true} hasVulpiExtension={true} />);
    expect(screen.getByRole('link', { name: /Explore Vulpi starter/ }).getAttribute('href')).toBe(
      '/templates/vulpi-starter',
    );
    expect(screen.getByRole('link', { name: /View vulpi-desktop addon/ }).getAttribute('href')).toBe(
      '/extensions/vulpi-desktop',
    );
  });
});
