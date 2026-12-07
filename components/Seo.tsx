import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getColumnArticle } from './columnArticles';

const SITE_URL = 'https://g2-platform.com';
const OG_IMAGE = `${SITE_URL}/og-image.png`;

interface PageMeta {
  title: string;
  description: string;
}

const META_BY_PATH: Record<string, PageMeta> = {
  '/': {
    title: 'G2 | 成果報酬型アフィリエイトASP',
    description:
      '株式会社G2が運営する成果報酬型アフィリエイトASP。厳選した案件とパートナー、透明なレポートと専任サポート。パートナー登録は無料（審査あり）。',
  },
  '/guide': {
    title: 'アフィリエイトとは | G2',
    description:
      'アフィリエイト（成果報酬型広告）の仕組みを解説。広告主・ASP・パートナーの役割、成果と報酬の流れ、ほかの広告との違い。',
  },
  '/vision': {
    title: 'ビジョン | G2',
    description:
      'G2のビジョン。案件の数ではなく質で選び、条件を明確にし、成果をデータで見える化する。媒体を事業パートナーとして扱います。',
  },
  '/company': {
    title: '会社概要 | 株式会社G2',
    description:
      '株式会社G2の会社概要。大阪府大阪市西区土佐堀2-1-3、2026年3月設立、代表 三浦賢人。',
  },
  '/contact': {
    title: 'お問い合わせ | G2',
    description:
      'G2へのお問い合わせ。広告主の方はこちらから。パートナー登録は登録ページから。',
  },
  '/terms': {
    title: 'パートナー利用規約 | G2',
    description: 'G2アフィリエイトパートナー利用規約。',
  },
  '/privacy': {
    title: 'プライバシーポリシー | G2',
    description: '株式会社G2のプライバシーポリシー。',
  },
  '/column': {
    title: 'コラム | G2',
    description:
      'G2のコラム。アフィリエイトの仕組みや始め方、疑問に思うことをわかりやすく解説します。',
  },
};

function setMetaByName(name: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('name', name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setMetaByProperty(property: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('property', property);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href: string) {
  let el = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * ルートが変わるたびに title / description / OGP / twitter / canonical を
 * そのページのものに切り替える。追加の依存ライブラリは使わず、素のDOM操作のみ。
 */
export function useSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    // コラム記事ページはスラッグからメタ情報を引く
    let meta = META_BY_PATH[pathname];
    if (!meta && pathname.startsWith('/column/')) {
      const article = getColumnArticle(pathname.replace('/column/', ''));
      if (article) {
        meta = { title: `${article.title} | G2`, description: article.description };
      }
    }
    meta = meta ?? META_BY_PATH['/'];
    const url = pathname === '/' ? `${SITE_URL}/` : `${SITE_URL}${pathname}`;

    document.title = meta.title;
    setMetaByName('description', meta.description);
    setMetaByProperty('og:title', meta.title);
    setMetaByProperty('og:description', meta.description);
    setMetaByProperty('og:url', url);
    setMetaByProperty('og:image', OG_IMAGE);
    setMetaByName('twitter:title', meta.title);
    setMetaByName('twitter:description', meta.description);
    setCanonical(url);
  }, [pathname]);
}
