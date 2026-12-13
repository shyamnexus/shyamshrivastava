import type { Metadata } from "next";
import PlaybookArticlePage from "@/components/playbook/PlaybookArticlePage";
import { createPlaybookMetadata } from "@/lib/playbook-metadata";

const slug = "firmware-code-review";

export const metadata: Metadata = createPlaybookMetadata(slug);

export default function FirmwareCodeReviewPage() {
  return <PlaybookArticlePage slug={slug} />;
}
