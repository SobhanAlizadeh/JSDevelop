"use client";

import { MapPin, Phone, Mail, MessageCircle, Clock, ArrowUpLeft } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/metadata";
import { SafeEmail, encodedEmail } from "@/components/ui/SafeEmail";
import type { Dictionary } from "@/lib/i18n/types";

export function ContactSection({ contact }: { contact: Dictionary["contact"] }) {
  const contactCards = [
    {
      icon: MapPin,
      title: contact.addressTitle,
      value: siteConfig.address,
      href: "https://maps.google.com/?q=تهران+شریعتی+میرداماد+2911",
      color: "text-primary",
      bgColor: "bg-primary/10",
      cta: contact.addressCta,
    },
    {
      icon: Phone,
      title: contact.phoneTitle,
      value: siteConfig.phone,
      href: `tel:${siteConfig.phone.replace(/\s/g, "")}`,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      cta: contact.phoneCta,
      isLtr: true,
    },
    {
      // ایمیل با base64 کدگذاری شده — از برداشت توسط ربات‌های اسپم جلوگیری می‌کند
      // href خالی → کارت به‌جای <a> به <div> تبدیل می‌شود و خود SafeEmail لینک mailto می‌سازد
      icon: Mail,
      title: contact.emailTitle,
      value: encodedEmail,
      href: "",
      color: "text-accent",
      bgColor: "bg-accent/10",
      cta: contact.emailCta,
      isEmail: true,
    },
    {
      icon: MessageCircle,
      title: contact.whatsappTitle,
      value: contact.whatsappValue,
      href: `https://wa.me/${siteConfig.phone.replace(/[^0-9]/g, "")}`,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
      cta: contact.whatsappCta,
    },
  ];

  return (
    <section
      id="contact"
      className="relative z-10 section-backdrop py-16 md:py-24 lg:py-32 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6">
        {/* سرصفحه بخش */}
        <Reveal className="text-center mb-12 md:mb-16">
          <span className="text-primary font-semibold tracking-wider text-xs md:text-sm uppercase">
            {contact.kicker}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4 text-heading">
            {contact.title}
          </h2>
          <p className="text-muted-custom text-sm md:text-lg max-w-2xl mx-auto px-4">
            {contact.subtitle}
          </p>
        </Reveal>

        {/* کارت‌های تماس */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
          {contactCards.map((card, index) => {
            const IconComponent = card.icon;
            const isEmailCard = card.isEmail === true;
            const Wrapper = isEmailCard ? "div" : "a";
            return (
              <Reveal key={card.title} delay={index * 100}>
                <Wrapper
                  {...(isEmailCard
                    ? {}
                    : {
                        href: card.href,
                        target: card.href.startsWith("http") ? "_blank" : undefined,
                        rel: card.href.startsWith("http") ? "noopener noreferrer" : undefined,
                      })}
                  className="group glass-panel p-6 rounded-2xl hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 flex flex-col items-center text-center h-full"
                >
                  {/* آیکون */}
                  <div
                    className={`w-14 h-14 rounded-2xl ${card.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <IconComponent className={`w-7 h-7 ${card.color}`} />
                  </div>

                  {/* عنوان */}
                  <h3 className="text-base md:text-lg font-bold mb-2 text-heading">
                    {card.title}
                  </h3>

                  {/* مقدار — کارت ایمیل: آدرس decode شده به‌صورت لینک mailto امن */}
                  {isEmailCard ? (
                    <SafeEmail
                      encoded={card.value}
                      className="text-sm text-muted-custom leading-relaxed mb-4 break-all hover:text-accent transition-colors"
                    />
                  ) : (
                    <p
                      className="text-sm text-muted-custom leading-relaxed mb-4 break-all"
                      dir={card.isLtr ? "ltr" : undefined}
                    >
                      {card.value}
                    </p>
                  )}

                  {/* دکمه CTA — کارت ایمیل: CTA هم لینک mailto امن است */}
                  {isEmailCard ? (
                    <SafeEmail
                      encoded={card.value}
                      className={`mt-auto inline-flex items-center gap-1 text-xs md:text-sm ${card.color} font-semibold group-hover:gap-2 transition-all`}
                    >
                      {card.cta}
                      <ArrowUpLeft className="w-4 h-4 ltr:-rotate-90" />
                    </SafeEmail>
                  ) : (
                    <span
                      className={`mt-auto inline-flex items-center gap-1 text-xs md:text-sm ${card.color} font-semibold group-hover:gap-2 transition-all`}
                    >
                      {card.cta}
                      <ArrowUpLeft className="w-4 h-4 ltr:-rotate-90" />
                    </span>
                  )}
                </Wrapper>
              </Reveal>
            );
          })}
        </div>

        {/* نوار اطلاعات تکمیلی */}
        <Reveal delay={150} className="mt-10 md:mt-14 max-w-4xl mx-auto">
          <div className="glass-panel rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div className="text-start">
                <h3 className="font-bold text-heading text-base md:text-lg">
                  {contact.hoursTitle}
                </h3>
                <p className="text-muted-custom text-sm">
                  {contact.hoursText}
                </p>
              </div>
            </div>

            <div className="hidden md:block h-12 w-px bg-border"></div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                <MessageCircle className="w-6 h-6 text-secondary" />
              </div>
              <div className="text-start">
                <h3 className="font-bold text-heading text-base md:text-lg">
                  {contact.responseTitle}
                </h3>
                <p className="text-muted-custom text-sm">
                  {contact.responseText}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* CTA نهایی */}
        <Reveal delay={200} className="mt-10 text-center">
          <a
            href={`https://wa.me/${siteConfig.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(contact.waMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl font-bold text-white hover:shadow-lg hover:shadow-green-500/30 transition-all transform hover:scale-[1.02]"
          >
            <MessageCircle className="w-5 h-5" />
            {contact.waButton}
          </a>
          <p className="text-muted-custom text-xs md:text-sm mt-4">
            {contact.waNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
