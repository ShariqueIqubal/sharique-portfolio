// Small UI-facing helpers shared across components.

export function formatList(items: string[], separator = " · "): string {
  return items.join(separator);
}

export function truncate(text: string, max = 160): string {
  if (text.length <= max) return text;
  return text.slice(0, max - 1).trimEnd() + "…";
}
