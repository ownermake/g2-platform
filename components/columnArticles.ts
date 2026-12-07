export interface ColumnArticleMeta {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  keywords: string[];
}

export const COLUMN_ARTICLES: ColumnArticleMeta[] = [
  {
    slug: 'affiliate-toha',
    title: 'アフィリエイトとは？仕組みと始め方をわかりやすく解説',
    description:
      'アフィリエイト（成果報酬型広告）の仕組みをわかりやすく解説。広告主・ASP・パートナーの役割、成果と報酬の流れ、ほかの広告との違い、始め方4ステップ。',
    datePublished: '2026-12-07',
    keywords: ['アフィリエイトとは', '成果報酬型広告', 'アフィリエイト 始め方', 'ASP'],
  },
];

export function getColumnArticle(slug: string): ColumnArticleMeta | undefined {
  return COLUMN_ARTICLES.find((a) => a.slug === slug);
}
