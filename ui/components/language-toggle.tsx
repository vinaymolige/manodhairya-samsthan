"use client";

import type { Route } from "next";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import { supportedLocales } from "@/lib/i18n";
import { Button } from "@/components/ui";

export function LanguageToggle() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const current = searchParams.get("lang") || "en";

  return (
    <div className="flex items-center gap-2">
      <Languages className="h-5 w-5" aria-hidden="true" />
      <div className="flex items-center gap-1 rounded-full border border-border p-1">
        {supportedLocales.map((locale) => (
          <Button
            key={locale.code}
            type="button"
            variant={current === locale.code ? "default" : "ghost"}
            size="sm"
            onClick={() => {
              const params = new URLSearchParams(searchParams.toString());
              params.set("lang", locale.code);
              const href = `${pathname}?${params.toString()}` as Route;
              router.push(href);
            }}
          >
            {locale.label}
          </Button>
        ))}
      </div>
    </div>
  );
}

