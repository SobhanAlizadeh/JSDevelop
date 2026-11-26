"use client";

// سوییچر زبان — لینک به همان صفحه در هر ۴ زبان (حفظ مسیر جاری)
// hreflang ها در HTML مدیریت می‌شوند؛ این فقط برای کاربر است
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, ChevronDown, Check } from "lucide-react";
import {
  locales,
  localeMeta,
  stripLocaleFromPathname,
  localePath,
  type Locale,
} from "@/lib/i18n/locales";

export function LanguageSwitcher({
  current,
  ariaLabel,
}: {
  current: Locale;
  ariaLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // بستن با Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  // بستن با کلیک بیرون
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // مسیر جاری بدون پیشوند زبان — پایه ساخت لینک هر زبان
  const cleanPath = stripLocaleFromPathname(pathname || "/");

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="p-2 rounded-full hover:bg-card-custom transition-colors flex items-center gap-1"
        aria-label={ariaLabel}
        aria-expanded={open}
      >
        <Globe className="w-5 h-5 text-heading" />
        <ChevronDown
          className={`w-3.5 h-3.5 text-muted-custom transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          className="absolute top-full end-0 mt-2 w-40 rounded-xl glass-panel border border-custom overflow-hidden shadow-xl"
          role="menu"
        >
          {locales.map((locale) => {
            const meta = localeMeta[locale];
            return (
              <Link
                key={locale}
                href={localePath(locale, cleanPath)}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between gap-2 px-4 py-2.5 text-sm transition-colors ${
                  locale === current
                    ? "text-primary font-bold bg-primary/10"
                    : "text-muted-custom hover:text-primary hover:bg-card-custom"
                }`}
                role="menuitem"
                hrefLang={meta.hreflang}
              >
                <span dir={meta.dir}>{meta.nativeName}</span>
                {locale === current && <Check className="w-4 h-4" aria-hidden="true" />}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
