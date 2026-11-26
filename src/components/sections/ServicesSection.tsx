"use client";

import { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/ui/ServiceCard";
import dynamic from "next/dynamic";

// مودال + ویترین n8n (با دیتای ۷۶۸ خطی) فقط با اولین کلیک دانلود می‌شوند —
// از باندل اولیه و hydration حذف کامل → TBT کمتر
const ProjectModal = dynamic(
  () => import("@/components/ui/ProjectModal").then((mod) => mod.ProjectModal),
  { ssr: false }
);
import type { N8nWorkflow } from "@/lib/n8n-workflows";
import { servicesMeta } from "@/lib/services";
import type { Dictionary } from "@/lib/i18n/types";

type Service = (typeof servicesMeta)[number];

export function ServicesSection({ services: s }: { services: Dictionary["services"] }) {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  // دیتای ورک‌فلو فقط هنگام باز شدن مودال lazy لود می‌شود
  const [modalWorkflows, setModalWorkflows] = useState<N8nWorkflow[] | undefined>();

  const openService = (service: Service) => {
    setModalWorkflows(undefined);
    setSelectedService(service);
    if (service.hasWorkflows) {
      import("@/lib/n8n-workflows").then((m) => setModalWorkflows(m.n8nWorkflows));
    }
  };

  return (
    <section id="services" className="relative z-10 section-backdrop py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader
          kicker={s.kicker}
          title={s.title}
          subtitle={s.subtitle}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {servicesMeta.map((service, index) => {
            const content = s.items[service.icon];
            return (
              <ServiceCard
                key={service.icon}
                icon={service.icon}
                title={content.title}
                description={content.description}
                index={index}
                relatedProjects={service.relatedProjects}
                onViewProjects={
                  service.relatedProjects?.length || service.hasWorkflows
                    ? () => openService(service)
                    : undefined
                }
                ui={{ askConsultation: s.askConsultation, viewPortfolio: s.viewPortfolio }}
              />
            );
          })}
        </div>
      </div>

      {/* مودال — فقط هنگام انتخاب خدمت mount می‌شود (chunk و دیتا با کلیک لود می‌شوند) */}
      {selectedService && (!selectedService.hasWorkflows || modalWorkflows) && (
        <ProjectModal
          isOpen
          onClose={() => setSelectedService(null)}
          serviceTitle={s.items[selectedService.icon].title}
          projects={selectedService.relatedProjects || []}
          workflows={selectedService.hasWorkflows ? modalWorkflows : undefined}
          modal={s.modal}
        />
      )}
    </section>
  );
}
