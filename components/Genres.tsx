
import React from 'react';

const genres = [
  { ja: '金融', en: 'FINANCE' },
  { ja: '美容・健康', en: 'BEAUTY & HEALTH' },
  { ja: 'EC・通販', en: 'EC / MAIL ORDER' },
  { ja: 'エンタメ', en: 'ENTERTAINMENT' },
  { ja: '教育', en: 'EDUCATION' },
  { ja: 'アプリ', en: 'APPS' },
];

const Genres: React.FC = () => {
  return (
    <section id="genres" className="py-20 md:py-32 px-6 md:px-10 bg-white border-t-4 border-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16 fade-in-up">
          <div className="mb-4 inline-block px-4 py-2 bg-black text-white text-[10px] md:text-xs font-bold tracking-[0.1em] neo-shadow uppercase">
            Offer Genres
          </div>
          <h2 className="heading-brutal text-5xl md:text-7xl leading-none italic">
            対応<span className="text-[var(--blue)]">ジャンル</span>
          </h2>
          <p className="mt-6 text-base md:text-lg font-bold text-gray-500 leading-relaxed max-w-2xl">
            案件数の多さを売りにするのではなく、各ジャンルで厳選した案件を掲載しています。
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 fade-in-up">
          {genres.map((genre, idx) => (
            <div
              key={genre.en}
              className="neo-border neo-shadow bg-[var(--bg)] p-6 md:p-10 group hover:bg-[var(--blue)] hover:text-white transition-colors duration-300"
            >
              <div className="text-3xl md:text-4xl font-black heading-brutal italic opacity-20 group-hover:opacity-100 group-hover:text-white transition-all mb-4">
                0{idx + 1}
              </div>
              <h3 className="font-black text-2xl md:text-4xl tracking-tighter mb-2">{genre.ja}</h3>
              <p className="font-black text-[10px] md:text-xs tracking-[0.3em] uppercase opacity-50">
                {genre.en}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Genres;
