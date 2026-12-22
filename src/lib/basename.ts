const PAGES_REPO = "saitama-slot";

export function getRouterBasename(): string {
  const path = window.location.pathname;
  if (path === `/${PAGES_REPO}` || path.startsWith(`/${PAGES_REPO}/`)) {
    return `/${PAGES_REPO}`;
  }
  return "/";
}
