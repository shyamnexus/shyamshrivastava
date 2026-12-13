import type { Metadata } from "next";
import { site } from "@/config/site";

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;

  // Prefer the configured production origin over *.vercel.app so Google
  // consolidates ranking signals on the custom domain.
  if (process.env.VERCEL_ENV === "production" || !process.env.VERCEL_URL) {
    return site.url.replace(/\/$/, "");
  }

  return `https://${process.env.VERCEL_URL.replace(/\/$/, "")}`;
}

export function absoluteUrl(path = "/"): string {
  const base = getSiteUrl();
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

type CreateMetadataOptions = {
  title?: string;
  description?: string;
  path?: string;
  type?: "website" | "article" | "profile";
  image?: string;
  noIndex?: boolean;
};

export function createMetadata({
  title,
  description = site.description,
  path = "/",
  type = "website",
  image = "/opengraph-image",
  noIndex = false,
}: CreateMetadataOptions = {}): Metadata {
  const url = absoluteUrl(path);
  const defaultTitle = `${site.name} | ${site.title}`;
  // Home must always set an absolute title. Omitting `title` previously
  // returned `undefined` and wiped the root layout default in the browser.
  const resolvedTitle =
    path === "/"
      ? { absolute: defaultTitle }
      : title
        ? title
        : undefined;
  const socialTitle =
    path === "/" || !title ? defaultTitle : `${title} | ${site.name}`;

  const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

  return {
    title: resolvedTitle,
    description,
    keywords: [...site.keywords],
    authors: [{ name: site.name, url: getSiteUrl() }],
    creator: site.name,
    publisher: site.name,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: site.name,
      locale: site.locale,
      type,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${site.name} — ${site.title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
    ...(googleVerification
      ? { verification: { google: googleVerification } }
      : {}),
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    alternateName: ["Shyam Shrivastava Embedded", "Shyam Nexus"],
    jobTitle: site.title,
    description: site.description,
    url: getSiteUrl(),
    email: site.email,
    image: absoluteUrl("/opengraph-image"),
    sameAs: [site.linkedin, site.github],
    worksFor: {
      "@type": "Organization",
      name: "Honeywell",
    },
    knowsAbout: [
      "Embedded Systems",
      "Embedded Linux",
      "Firmware Engineering",
      "Yocto",
      "Buildroot",
      "IoT",
      "AI Surveillance Cameras",
      "Medical Wearables",
      "Fire Safety Systems",
      "Industrial Automation",
      "DFMEA",
      "Engineering Leadership",
      "STQC",
      "BIS-ER",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${site.name} | ${site.title}`,
    alternateName: site.name,
    description: site.description,
    url: getSiteUrl(),
    publisher: {
      "@type": "Person",
      name: site.name,
      url: getSiteUrl(),
    },
    inLanguage: "en-US",
  };
}

export function profilePageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${site.name} | ${site.title}`,
    description: site.description,
    url: getSiteUrl(),
    mainEntity: {
      "@type": "Person",
      name: site.name,
      jobTitle: site.title,
      url: getSiteUrl(),
    },
  };
}

export function articleJsonLd({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    author: {
      "@type": "Person",
      name: site.name,
      url: getSiteUrl(),
      jobTitle: site.title,
    },
    publisher: {
      "@type": "Person",
      name: site.name,
      url: getSiteUrl(),
    },
    inLanguage: "en-US",
  };
}

export function breadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
