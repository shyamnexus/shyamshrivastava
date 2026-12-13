import { notFound } from "next/navigation";
import PlaybookArticle from "@/components/playbook/PlaybookArticle";
import JsonLd from "@/components/seo/JsonLd";
import { getPlaybookBySlug } from "@/data/playbooks";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo";

interface PlaybookArticlePageProps {
  slug: string;
}

export default function PlaybookArticlePage({ slug }: PlaybookArticlePageProps) {
  const article = getPlaybookBySlug(slug);

  if (!article || article.status !== "published") {
    notFound();
  }

  const path = `/playbook/${article.slug}`;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Playbook", path: "/playbook" },
            { name: article.title, path },
          ]),
          articleJsonLd({
            title: article.title,
            description: article.seoDescription,
            path,
          }),
        ]}
      />
      <PlaybookArticle article={article} />
    </>
  );
}
