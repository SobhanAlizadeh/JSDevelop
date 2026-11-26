// src/components/sections/FAQSection.tsx
// Server Component — بدون JS سمت کلاینت
// آکاردئون با <details>/<summary> بومی HTML: بدون فایل JS اضافه و متن‌ها
// همیشه در DOM برای خزندگان گوگل قابل ایندکس هستند.
// اسکیمای FAQPage فرصت نمایش Rich Result (پرسش‌های بازشو در SERP) می‌دهد.

import { siteConfig } from "@/lib/metadata";
import type { Dictionary } from "@/lib/i18n/types";

export function FAQSection({
  faq,
  waMessage,
}: {
  faq: Dictionary["faq"];
  waMessage: string;
}) {
  // اسکیمای FAQPage — مطابق خط‌مشی گوگل: متن کامل هر پاسخ در اسکیما تکرار می‌شود
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      className="relative z-10 section-backdrop py-16 md:py-24 lg:py-32"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-accent font-semibold tracking-wider text-xs md:text-sm uppercase">
            {faq.kicker}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-muted-custom font-bold mt-3 mb-4">
            {faq.title}
          </h2>
          <p className="text-muted-custom text-sm md:text-lg max-w-2xl mx-auto px-4">
            {faq.subtitle}
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3 md:space-y-4">
          {faq.items.map((item, index) => (
            <details
              key={index}
              className="group glass-panel rounded-2xl border border-custom overflow-hidden transition-colors hover:border-primary/40 open:border-primary/50"
              open={index === 0}
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 md:p-6 select-none">
                <h3 className="text-sm md:text-lg font-bold text-heading leading-relaxed">
                  {item.question}
                </h3>
                <span
                  className="shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-lg font-bold transition-transform duration-300 group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <div className="px-5 md:px-6 pb-5 md:pb-6">
                <p className="text-xs md:text-base text-muted-custom leading-relaxed border-t border-custom pt-4">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>

        {/* CTA پایین FAQ */}
        <div className="text-center mt-10 md:mt-12">
          <a
            href={`https://wa.me/${siteConfig.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(waMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-primary/30 bg-primary/10 text-primary font-bold text-sm md:text-base hover:bg-primary/20 transition-colors"
          >
            {faq.whatsappCta}
          </a>
        </div>
      </div>
    </section>
  );
}
