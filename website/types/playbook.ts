export type PlaybookStatus = "published" | "coming-soon";

export interface PlaybookSection {
  heading: string;
  intro?: string;
  items: string[];
}

export interface PlaybookArticle {
  slug: string;
  title: string;
  description: string;
  seoDescription: string;
  status: PlaybookStatus;
  intro: string[];
  sections: PlaybookSection[];
  closing?: string[];
}
