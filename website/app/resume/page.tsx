import type { Metadata } from "next";
import ButtonLink from "@/components/common/ButtonLink";
import PageHero from "@/components/common/PageHero";
import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";
import JsonLd from "@/components/seo/JsonLd";
import { site } from "@/config/site";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

const highlights = [
  {
    company: "Honeywell",
    role: "Project Lead (Feb 2024 – Present)",
    description:
      "Leading a 12-member team on Linux IP camera platforms, fire-panel cost optimization, and Wi‑Fi wearable vitals devices—architecture, DFMEA, cybersecurity, and STQC / BIS-ER certification.",
  },
  {
    company: "SaiAgrotel",
    role: "Manager Technical (2016 – 2024)",
    description:
      "Led global firmware, electrical, and mechanical engineers delivering plant automation and industrial IoT products through stage-gate NPD.",
  },
  {
    company: "Precise Technology",
    role: "Senior Design Engineer (2012 – 2016)",
    description:
      "Embedded design for automotive durability testing, structural analysis, and data-acquisition systems.",
  },
  {
    company: "NESD Labs / Nexus Embedded",
    role: "Senior R&D Engineer (2008 – 2012)",
    description:
      "Custom embedded product development and prototyping for industrial and startup customers.",
  },
];

export const metadata: Metadata = createMetadata({
  title: "Resume — Embedded Systems Engineering Leader",
  description: `Resume of ${site.name}, Embedded Systems engineering leader: Embedded Linux, firmware, IoT, medical devices, AI surveillance, and fire-safety product delivery.`,
  path: "/resume",
  type: "profile",
});

export default function ResumePage() {
  return (
    <main id="main-content">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Resume", path: "/resume" },
        ])}
      />

      <PageHero
        eyebrow="Resume"
        title={site.name}
        subtitle={site.description}
        maxWidth="5xl"
        bordered={false}
        titleClassName="text-5xl md:text-5xl lg:text-5xl"
        subtitleClassName="mt-4"
      >
        <div className="flex flex-wrap gap-4">
          <ButtonLink
            href={site.resumePdfPath}
            external
            className="min-h-11 bg-blue-600 px-5 text-white hover:bg-blue-700"
          >
            Download PDF
          </ButtonLink>

          <ButtonLink
            href="/"
            variant="outline"
            className="min-h-11 border-blue-500 px-5 text-blue-400 hover:bg-blue-600 hover:text-white"
          >
            Back to Home
          </ButtonLink>
        </div>
      </PageHero>

      <Section maxWidth="5xl" bordered={false} spacing="none" className="pb-20">
        <div className="space-y-16">
          <div>
            <SectionHeader
              title="Executive Summary"
              className="mb-6"
              titleClassName="text-3xl md:text-3xl"
            />

            <p className="leading-8 text-slate-400">
              Technical Project Lead with 18+ years delivering embedded Linux,
              safety-critical, and security-focused systems across surveillance,
              fire protection, medical, and industrial domains. Currently leading
              a 12-member cross-functional team at Honeywell on IP camera
              platforms, cost-optimized fire panels, and Wi‑Fi wearable health
              devices—architecture, certification, and predictable delivery.
            </p>
          </div>

          <div>
            <SectionHeader
              title="Career Highlights"
              className="mb-8"
              titleClassName="text-3xl md:text-3xl"
            />

            <div className="space-y-8">
              {highlights.map((item) => (
                <div key={item.company}>
                  <h3 className="text-xl font-semibold">{item.company}</h3>
                  <p className="text-blue-400">{item.role}</p>
                  {item.description && (
                    <p className="mt-2 text-slate-400">{item.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
