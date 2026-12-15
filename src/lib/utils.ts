import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { type Extension, extensionSchema, type Template, templateSchema } from './schemas';

// Validate a single template
export function validateTemplate(data: unknown): Template | null {
  const result = templateSchema.safeParse(data);
  if (!result.success) {
    console.error('Template validation error:', result.error.format());
    return null;
  }
  return result.data;
}

// Validate a single extension
export function validateExtension(data: unknown): Extension | null {
  const result = extensionSchema.safeParse(data);
  if (!result.success) {
    console.error('Extension validation error:', result.error.format());
    return null;
  }
  return result.data;
}

// Format single or multi-value template/extension type for display
export function formatTypeLabel(type: string | string[]): string {
  return Array.isArray(type) ? type.join(', ') : type;
}

// Validate compatibility between template and extension
export function isCompatible(template: Template, extension: Extension): boolean {
  const templateTypes = Array.isArray(template.type) ? template.type : [template.type];
  const extensionTypes = Array.isArray(extension.type) ? extension.type : [extension.type];
  if (extensionTypes.includes('all')) {
    return true;
  }
  return templateTypes.some((type) => extensionTypes.includes(type));
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
