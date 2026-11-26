import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/metadata";
import { Logo } from "@/components/ui/Logo";
import { SafeEmail, encodedEmail } from "@/components/ui/SafeEmail";
import { productsMeta, productPath } from "@/lib/products";
import { gamesMeta, gamePath } from "@/lib/games";
import { localePath, type Locale } from "@/lib/i18n/locales";
import type { Dictionary } from "@/lib/i18n/types";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="relative z-10 py-12 md:py-16 border-t border-custom bg-card-custom text-muted-custom">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-12">
          <div className="lg:col-span-2">
           <Logo size={40} />
            <p className="leading-relaxed max-w-sm mb-6 text-sm md:text-base">
              {dict.footer.blurb}
            </p>
          </div>
          <div>
            <h4 className="text-heading font-bold mb-4 text-sm md:text-base">
              {dict.footer.servicesTitle}
            </h4>
            {/* لینک‌سازی داخلی با انکرتکست کلیدواژه‌محور */}
            <ul className="space-y-3 text-sm md:text-base">
              <li>
                <Link href={localePath(locale, "/#services")} className="hover:text-primary transition-colors">
                  {dict.footer.web}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/#services")} className="hover:text-primary transition-colors">
                  {dict.footer.seo}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/#services")} className="hover:text-primary transition-colors">
                  {dict.footer.automation}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/#services")} className="hover:text-primary transition-colors">
                  {dict.footer.ads}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/#faq")} className="hover:text-primary transition-colors">
                  {dict.footer.faq}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/#about")} className="hover:text-primary transition-colors">
                  {dict.footer.about}
                </Link>
              </li>
              <li>
                <Link href={localePath(locale, "/#contact")} className="hover:text-primary transition-colors">
                  {dict.footer.contact}
                </Link>
              </li>
            </ul>

            <h4 className="text-heading font-bold mb-4 mt-8 text-sm md:text-base">
              {dict.footer.productsTitle}
            </h4>
            {/* لینک‌سازی داخلی به سکشن محصولات + لینک مستقیم محصولات */}
            <ul className="space-y-3 text-sm md:text-base">
              <li>
                <Link href={localePath(locale, "/#products")} className="hover:text-primary transition-colors">
                  {dict.footer.ourProducts}
                </Link>
              </li>
              {productsMeta.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={localePath(locale, productPath(p))}
                    className="hover:text-primary transition-colors"
                  >
                    {p.dictKey === "schoolManagement" ? dict.footer.school : dict.footer.clinic}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="text-heading font-bold mb-4 mt-8 text-sm md:text-base">
              {dict.footer.gamesTitle}
            </h4>
            {/* لینک‌سازی داخلی به صفحه بازی‌ها + صفحات اختصاصی هر بازی */}
            <ul className="space-y-3 text-sm md:text-base">
              <li>
                <Link href={localePath(locale, "/games")} className="hover:text-primary transition-colors">
                  {dict.footer.allGames}
                </Link>
              </li>
              {gamesMeta.map((g) => {
                const content = dict.games[g.dictKey];
                return (
                  <li key={g.slug}>
                    <Link
                      href={localePath(locale, gamePath(g))}
                      className="hover:text-primary transition-colors"
                    >
                      {content.shortTitle}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <h4 className="text-heading font-bold mb-4 text-sm md:text-base">
              {dict.footer.contact}
            </h4>
            <ul className="space-y-3 text-xs md:text-sm">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {siteConfig.address}
              </li>
              <li className="flex items-center gap-2" dir="ltr">
                <Phone className="w-4 h-4" />
                {siteConfig.phone}
              </li>
              <li className="flex items-center gap-2">
                <SafeEmail
                  encoded={encodedEmail}
                  className="hover:text-primary transition-colors"
                  showIcon
                />
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-custom pt-8 text-center text-xs md:text-sm">
          <p>{dict.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
