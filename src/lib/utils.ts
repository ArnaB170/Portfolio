export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** True for a real URL; false for empty values and "[ADD_…]" placeholders. */
export function isRealLink(url?: string | null): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  return trimmed.length > 0 && !/^\[.*\]$/.test(trimmed);
}

export function hostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function pad(n: number) {
  return String(n).padStart(2, "0");
}
