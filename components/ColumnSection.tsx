import React from 'react';
import { Link } from 'react-router-dom';
import { COLUMN_ARTICLES } from './columnArticles';

// トップページのコラム欄。公開日が新しい順に最新2本を表示する。
// 記事が増えても、ここを触らずに最新2本が自動で出る。
const ColumnSection: React.FC = () => {
  const latest = [...COLUMN_ARTICLES]
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished))
    .slice(0, 2);

  return (
    <section className="px-6 md:px-10 py-16 md:py-24 bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto">
        <div className="fade-in-up">
          <div className="inline-block px-4 py-2 bg-black text-white neo-border mb-8 font-black text-xs uppercase tracking-[0.3em] neo-shadow-blue">
            G2 Column
          </div>
          <h2 className="heading-brutal text-5xl md:text-7xl mb-6 leading-none italic">
            コラム<span className="text-[var(--blue)]">.</span>
          </h2>
          <p className="max-w-3xl text-lg md:text-xl font-bold text-gray-600 leading-relaxed mb-12">
            アフィリエイトの仕組みや始め方、疑問に思うことをわかりやすく解説します。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {latest.map((article) => (
            <Link
              key={article.slug}
              to={`/column/${article.slug}`}
              className="block bg-white neo-border neo-shadow p-8 md:p-10 hover:-translate-y-2 transition-transform duration-300"
            >
              <span className="font-black text-sm text-gray-400">{article.datePublished} 公開</span>
              <h3 className="heading-brutal text-2xl md:text-3xl mt-4 mb-4 italic leading-tight">
                {article.title}
              </h3>
              <p className="font-bold text-sm md:text-base text-gray-600 leading-relaxed">
                {article.description}
              </p>
              <span className="inline-block mt-6 font-black text-base text-[var(--blue)]">
                読む →
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-right">
          <Link
            to="/column"
            className="inline-block font-black text-base md:text-lg text-[var(--blue)] hover:underline"
          >
            コラム一覧を見る →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ColumnSection;
