import ButtonLink from "@/components/common/ButtonLink";
import PageHero from "@/components/common/PageHero";
import Section from "@/components/common/Section";
import SectionHeader from "@/components/common/SectionHeader";
import type { PlaybookArticle as PlaybookArticleData } from "@/types/playbook";

interface PlaybookArticleProps {
  article: PlaybookArticleData;
}

export default function PlaybookArticle({ article }: PlaybookArticleProps) {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Engineering Playbook"
        title={article.title}
        subtitle={article.description}
        titleClassName="text-4xl md:text-5xl lg:text-5xl"
        subtitleClassName="text-lg leading-8 text-slate-400"
      >
        <ButtonLink
          href="/playbook"
          variant="outline"
          className="min-h-11 px-5"
        >
          ← Back to Playbook
        </ButtonLink>
      </PageHero>

      <Section bordered={false} spacing="md" className="pt-0" maxWidth="3xl">
        <div className="space-y-5 text-lg leading-8 text-slate-300">
          {article.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      {article.sections.map((section, index) => (
        <Section
          key={section.heading}
          bordered={false}
          spacing="md"
          maxWidth="3xl"
          className={index === 0 ? "pt-0" : undefined}
        >
          <SectionHeader title={section.heading} className="mb-6" />
          {section.intro && (
            <p className="mb-6 text-lg leading-8 text-slate-400">
              {section.intro}
            </p>
          )}
          <ol className="space-y-4">
            {section.items.map((item, itemIndex) => (
              <li
                key={item}
                className="flex gap-4 rounded-xl border border-slate-800 bg-slate-900/70 p-5 leading-7 text-slate-300"
              >
                <span className="shrink-0 font-mono text-sm font-semibold text-blue-400">
                  {String(itemIndex + 1).padStart(2, "0")}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </Section>
      ))}

      {article.closing && article.closing.length > 0 && (
        <Section bordered={false} spacing="md" maxWidth="3xl">
          <div className="space-y-4 border-l-2 border-blue-500/60 pl-6 text-lg leading-8 text-slate-300">
            {article.closing.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>
      )}
    </main>
  );
}
