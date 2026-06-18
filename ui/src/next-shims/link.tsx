import React, { forwardRef } from "react";
import type { AnchorHTMLAttributes, MouseEvent } from "react";

type UrlObject = {
  pathname?: string;
  hash?: string;
  query?: Record<string, string | number | boolean | undefined>;
};

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string | UrlObject;
  replace?: boolean;
  prefetch?: boolean;
  scroll?: boolean;
};

function resolveHref(href: LinkProps["href"]) {
  if (typeof href === "string") return href;
  const pathname = href.pathname || "/";
  const search = href.query ? new URLSearchParams(Object.entries(href.query).flatMap(([key, value]) => (value == null ? [] : [[key, String(value)]]))).toString() : "";
  const hash = href.hash ? `#${href.hash.replace(/^#/, "")}` : "";
  return `${pathname}${search ? `?${search}` : ""}${hash}`;
}

function isModifiedEvent(event: MouseEvent<HTMLAnchorElement>) {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
}

function navigate(href: string, replace = false) {
  if (replace) window.history.replaceState({}, "", href);
  else window.history.pushState({}, "", href);
  window.dispatchEvent(new Event("locationchange"));
}

const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link({ href, replace, onClick, target, rel, ...rest }, ref) {
  const resolvedHref = resolveHref(href);
  return (
    <a
      ref={ref}
      href={resolvedHref}
      target={target}
      rel={rel}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || target === "_blank" || isModifiedEvent(event)) return;
        if (resolvedHref.startsWith("http://") || resolvedHref.startsWith("https://")) {
          const currentOrigin = typeof window !== "undefined" ? window.location.origin : "";
          if (!resolvedHref.startsWith(currentOrigin)) return;
        }
        event.preventDefault();
        navigate(resolvedHref, replace);
      }}
      {...rest}
    />
  );
});

export default Link;

