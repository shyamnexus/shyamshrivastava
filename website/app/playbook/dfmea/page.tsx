import type { Metadata } from "next";
import PlaybookArticlePage from "@/components/playbook/PlaybookArticlePage";
import { createPlaybookMetadata } from "@/lib/playbook-metadata";

const slug = "dfmea";

export const metadata: Metadata = createPlaybookMetadata(slug);

export default function DfmeaPage() {
  return <PlaybookArticlePage slug={slug} />;
}
