export function publicAsset(path: string) {
  const clean = path.replace(/^\//, "");
  if (typeof window === "undefined") return `./${clean}`;
  const onPages = window.location.pathname === "/saitama-slot" || window.location.pathname.startsWith("/saitama-slot/");
  return `${onPages ? "/saitama-slot/" : "/"}${clean}`;
}
