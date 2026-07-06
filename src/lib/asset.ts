/**
 * Prefixes static asset paths with the configured basePath so plain
 * <img>/<a> references keep working when the site is served from
 * https://<user>.github.io/<repo-name>.
 */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export function asset(path: string): string {
  return `${BASE}${path}`;
}
