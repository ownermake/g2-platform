import React from 'react';
import { Link } from 'react-router-dom';
import { COLUMN_ARTICLES } from '../components/columnArticles';

const ColumnList: React.FC = () => {
  return (
    <div className="pt-48 md:pt-64 pb-24 bg-[var(--bg)] overflow-x-clip">
      <section className="px-6 md:px-10 mb-20 md:mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="fade-in-up visible">
            <div className="inline-block px-4 py-2 bg-black text-white neo-border mb-8 font-black text-xs uppercase tracking-[0.3em] neo-shadow-blue">
              G2 Column
            </div>
            <h1 className="heading-brutal text-6xl sm:text-8xl md:text-[10rem] leading-[0.85] mb-6 tracking-tighter uppercase">
              COLUMN<span className="text-[var(--blue)]">.</span>
            </h1>
            <div className="mb-12">
              <span className="text-2xl md:text-4xl font-black italic tracking-tighter bg-black text-white px-4 py-1">
                アフィリエイトを、わかりやすく。
              </span>
            </div>
            <p className="max-w-3xl text-lg md:text-xl font-bold text-gray-600 leading-relaxed">
              アフィリエイトの仕組みや始め方、疑問に思うことを、わかりやすく解説します。
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {COLUMN_ARTICLES.map((article) => (
              <Link
                key={article.slug}
                to={`/column/${article.slug}`}
                className="block bg-white neo-border neo-shadow p-8 md:p-10 hover:-translate-y-2 transition-transform duration-300"
              >
                <span className="font-black text-sm text-gray-400">{article.datePublished} 公開</span>
                <h2 className="heading-brutal text-2xl md:text-3xl mt-4 mb-4 italic leading-tight">
                  {article.title}
                </h2>
                <p className="font-bold text-sm md:text-base text-gray-600 leading-relaxed">
                  {article.description}
                </p>
                <span className="inline-block mt-6 font-black text-base text-[var(--blue)]">
                  記事を読む →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ColumnList;
