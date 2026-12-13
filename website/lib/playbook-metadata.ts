import type { Metadata } from "next";
import { getPlaybookBySlug } from "@/data/playbooks";
import { createMetadata } from "@/lib/seo";

export function createPlaybookMetadata(slug: string): Metadata {
  const article = getPlaybookBySlug(slug);
  const path = `/playbook/${slug}`;

  return createMetadata({
    title: article?.title ?? "Engineering Playbook",
    description: article?.seoDescription,
    path,
    type: "article",
    noIndex: article?.status !== "published",
  });
}
