const rawBase = import.meta.env.BASE_URL || '/';
export const BASE_PATH = rawBase === '/' ? '' : rawBase.replace(/\/$/, '');

export function withBase(path: string): string {
  if (!path || !path.startsWith('/')) return path;
  if (BASE_PATH && (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`))) {
    return path;
  }
  return `${BASE_PATH}${path}`;
}

export function stripBase(pathname: string): string {
  if (!BASE_PATH) return pathname || '/';
  if (pathname.startsWith(BASE_PATH)) {
    const stripped = pathname.slice(BASE_PATH.length);
    return stripped.startsWith('/') ? stripped : `/${stripped}`;
  }
  return pathname || '/';
}

