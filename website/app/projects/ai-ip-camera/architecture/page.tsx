import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ArchitectureExplorer from "@/components/architecture/ArchitectureExplorer";
import PageHero from "@/components/common/PageHero";
import Section from "@/components/common/Section";
import JsonLd from "@/components/seo/JsonLd";
import { site } from "@/config/site";
import { securedIpCameraArchitecture } from "@/data/secured-ip-camera-architecture";
import {
  absoluteUrl,
  articleJsonLd,
  breadcrumbJsonLd,
  createMetadata,
} from "@/lib/seo";

const path = "/projects/ai-ip-camera/architecture";

export const metadata: Metadata = createMetadata({
  title: securedIpCameraArchitecture.seoTitle,
  description: securedIpCameraArchitecture.seoDescription,
  path,
  type: "article",
});

export default function SecuredIpCameraArchitecturePage() {
  const structuredData = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
      { name: "AI IP Camera Platform", path: "/projects/ai-ip-camera" },
      { name: "Architecture", path },
    ]),
    articleJsonLd({
      title: securedIpCameraArchitecture.title,
      description: securedIpCameraArchitecture.seoDescription,
      path,
    }),
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: securedIpCameraArchitecture.title,
      description: securedIpCameraArchitecture.seoDescription,
      url: absoluteUrl(path),
      author: {
        "@type": "Person",
        name: site.name,
        url: absoluteUrl("/"),
      },
      about: [
        "Secured IP camera",
        "Embedded Linux",
        "Secure boot",
        "TPM",
        "ONVIF",
        "Secure OTA",
      ],
      isPartOf: {
        "@type": "CreativeWork",
        name: "AI IP Camera Platform",
        url: absoluteUrl("/projects/ai-ip-camera"),
      },
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      <PageHero
        eyebrow="AI IP Camera · Deep Dive"
        title={securedIpCameraArchitecture.title}
        subtitle={securedIpCameraArchitecture.intro[0]}
        maxWidth="7xl"
      >
        <p className="max-w-3xl text-lg leading-8 text-slate-400">
          {securedIpCameraArchitecture.intro[1]}
        </p>
        <Link
          href="/projects/ai-ip-camera"
          className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-blue-400 transition hover:text-blue-300 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to AI IP Camera case study
        </Link>
      </PageHero>

      <Section id="explorer" maxWidth="7xl" spacing="md" bordered={false}>
        <ArchitectureExplorer content={securedIpCameraArchitecture} />
      </Section>
    </>
  );
}
