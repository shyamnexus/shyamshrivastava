import type { Metadata } from "next";
import PlaybookArticlePage from "@/components/playbook/PlaybookArticlePage";
import { createPlaybookMetadata } from "@/lib/playbook-metadata";

const slug = "architecture-review";

export const metadata: Metadata = createPlaybookMetadata(slug);

export default function ArchitectureReviewPage() {
  return <PlaybookArticlePage slug={slug} />;
}
