
import React from 'react';

interface HeroProps {
  onAdvertiserClick?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onAdvertiserClick }) => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-24 md:pt-32 overflow-hidden bg-[#F2F2F2]">

      <div className="px-6 md:px-10 mb-12 md:mb-20 fade-in-up visible z-10" style={{ transitionDelay: '0.1s' }}>
        <div className="mb-4 inline-block px-4 py-2 bg-black text-white text-[10px] md:text-xs font-bold tracking-[0.1em] neo-shadow uppercase">
          Performance Based Platform
        </div>
        <h1 className="heading-brutal text-7xl sm:text-9xl md:text-[12rem] lg:text-[15rem] mb-2 leading-[0.8] break-words flex flex-col">
          <span className="text-[var(--blue)]">REDEFINE</span>
          <span className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl -mt-2 shimmer-text font-black uppercase">Performance</span>
        </h1>
        <div className="mb-10">
          <span className="text-2xl md:text-5xl font-black italic tracking-tighter bg-black text-white px-6 py-2">
            成果報酬を再定義する。
          </span>
        </div>
        <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
          <p className="text-xl md:text-3xl font-black max-w-4xl border-l-8 border-black pl-4 md:pl-10 py-3 text-gray-800 italic leading-[1.3] tracking-tighter">
            次世代の成果報酬型プラットフォーム。<br />
            私たちは、広告の「質」と「信頼」に革命を起こします。
          </p>
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-col sm:flex-row gap-5 md:gap-6">
          <a
            href="https://trident.catsys.jp/partner/register/"
            target="_blank"
            rel="noopener noreferrer"
            className="neo-button inline-block text-center bg-[var(--blue)] text-white px-8 md:px-10 py-5 font-black uppercase tracking-tighter text-lg md:text-2xl italic hover:bg-black transition-colors"
          >
            パートナー登録（無料）
          </a>
          <button
            onClick={onAdvertiserClick}
            className="neo-button inline-block text-center bg-white text-black px-8 md:px-10 py-5 font-black uppercase tracking-tighter text-lg md:text-2xl italic hover:bg-black hover:text-white transition-colors"
          >
            広告主として相談する
          </button>
        </div>
        <p className="mt-5 text-xs md:text-sm font-bold text-gray-500">
          パートナー登録は無料です（審査制）。広告主様はお問い合わせフォームからご相談ください。
        </p>

        {/* 検証済み事実の3ボックス */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 max-w-4xl">
          {[
            { title: '登録無料・審査あり', desc: 'パートナー登録は無料。掲載には事前の審査があります。' },
            { title: '6ジャンル対応', desc: '金融・美容・健康・EC・通販・エンタメ・教育・アプリ。' },
            { title: '月末締め・翌々月15日払い', desc: '承認された成果の報酬を、指定口座へ振り込みます。' },
          ].map((box) => (
            <div key={box.title} className="bg-white neo-border neo-shadow p-5 md:p-6">
              <p className="font-black text-base md:text-lg tracking-tighter leading-tight mb-2">{box.title}</p>
              <p className="font-bold text-xs md:text-sm text-gray-500 leading-relaxed">{box.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="pb-20"></div>
    </section>
  );
};

export default Hero;
