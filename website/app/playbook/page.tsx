import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/common/PageHero";
import Section from "@/components/common/Section";
import JsonLd from "@/components/seo/JsonLd";
import { playbooks } from "@/data/playbooks";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Engineering Playbook",
  description:
    "Engineering playbooks by Shyam Shrivastava: firmware code review checklist, embedded architecture review, DFMEA, hiring embedded engineers, and Embedded Linux bring-up.",
  path: "/playbook",
});

export default function PlaybookPage() {
  return (
    <main id="main-content">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Playbook", path: "/playbook" },
        ])}
      />

      <PageHero
        eyebrow="Engineering Playbook"
        title="How I Build Engineering Teams & Products"
        subtitle="Practical checklists, frameworks, and engineering principles developed through 18+ years of product development."
        titleClassName="text-4xl md:text-5xl lg:text-5xl"
        subtitleClassName="text-lg leading-8 text-slate-400"
      />

      <Section bordered={false} spacing="md" className="pt-0">
        <div className="grid gap-6 md:grid-cols-2">
          {playbooks.map((item) => {
            const isPublished = item.status === "published";
            const className =
              "rounded-2xl border border-slate-800 bg-slate-900 p-6 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500";

            const content = (
              <>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-semibold">{item.title}</h3>
                  {!isPublished && (
                    <span className="shrink-0 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Coming soon
                    </span>
                  )}
                </div>
                <p className="mt-3 text-slate-400">{item.description}</p>
              </>
            );

            if (!isPublished) {
              return (
                <div
                  key={item.slug}
                  className={`${className} opacity-80`}
                  aria-label={`${item.title} — coming soon`}
                >
                  {content}
                </div>
              );
            }

            return (
              <Link
                key={item.slug}
                href={`/playbook/${item.slug}`}
                className={`${className} hover:border-blue-500`}
              >
                {content}
              </Link>
            );
          })}
        </div>
      </Section>
    </main>
  );
}
