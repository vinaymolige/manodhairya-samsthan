import { useEffect, useMemo, useState } from "react";

function readLocation() {
  if (typeof window === "undefined") return { pathname: "/", search: "" };
  return { pathname: window.location.pathname, search: window.location.search };
}

function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener("locationchange", callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener("locationchange", callback);
  };
}

function navigate(url: string, replace = false) {
  if (replace) window.history.replaceState({}, "", url);
  else window.history.pushState({}, "", url);
  window.dispatchEvent(new Event("locationchange"));
}

export function usePathname() {
  const [pathname, setPathname] = useState(() => readLocation().pathname);

  useEffect(() => subscribe(() => setPathname(readLocation().pathname)), []);

  return pathname;
}

export function useSearchParams() {
  const [search, setSearch] = useState(() => readLocation().search);

  useEffect(() => subscribe(() => setSearch(readLocation().search)), []);

  return useMemo(() => new URLSearchParams(search), [search]);
}

export function useRouter() {
  return useMemo(
    () => ({
      push: (url: string) => navigate(url, false),
      replace: (url: string) => navigate(url, true),
      back: () => window.history.back(),
      forward: () => window.history.forward(),
      refresh: () => window.dispatchEvent(new Event("locationchange"))
    }),
    []
  );
}

export function notFound(): never {
  throw new Error("Route not found");
}

export function redirect(url: string): never {
  if (typeof window !== "undefined") {
    window.location.assign(url);
  }
  throw new Error(`Redirecting to ${url}`);
}

