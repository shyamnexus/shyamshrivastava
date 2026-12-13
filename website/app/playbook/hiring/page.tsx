import type { Metadata } from "next";
import PlaybookArticlePage from "@/components/playbook/PlaybookArticlePage";
import { createPlaybookMetadata } from "@/lib/playbook-metadata";

const slug = "hiring";

export const metadata: Metadata = createPlaybookMetadata(slug);

export default function HiringPage() {
  return <PlaybookArticlePage slug={slug} />;
}
