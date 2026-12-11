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
  {
    slug: 'affiliate-hajimekata',
    title: 'アフィリエイトの始め方｜登録から初成果までの4ステップ',
    description:
      'アフィリエイトの始め方を、G2での登録から初成果までの4ステップで解説。無料登録・審査・案件提案・配信開始の流れと、始める前に確認しておきたい条件や注意点。',
    datePublished: '2026-12-09',
    keywords: ['アフィリエイト 始め方', 'アフィリエイト 登録', 'アフィリエイト 審査'],
  },
  {
    slug: 'asp-erabikata',
    title: 'ASPの選び方｜見るべき5つのポイント',
    description:
      'ASPを選ぶときに見るべき5つのポイント（案件の質、条件の明確さ、報酬の支払いルール、サポート、媒体との相性）を解説。特定の会社名を出しての比較はしない。',
    datePublished: '2026-12-11',
    keywords: ['アフィリエイト ASP 選び方', 'ASP 選び方', 'ASP 比較'],
  },
];

export function getColumnArticle(slug: string): ColumnArticleMeta | undefined {
  return COLUMN_ARTICLES.find((a) => a.slug === slug);
}
