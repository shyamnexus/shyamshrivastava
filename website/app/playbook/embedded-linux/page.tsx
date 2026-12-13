import type { Metadata } from "next";
import PlaybookArticlePage from "@/components/playbook/PlaybookArticlePage";
import { createPlaybookMetadata } from "@/lib/playbook-metadata";

const slug = "embedded-linux";

export const metadata: Metadata = createPlaybookMetadata(slug);

export default function EmbeddedLinuxPage() {
  return <PlaybookArticlePage slug={slug} />;
}
