
import React from 'react';

const items = [
  {
    label: '登録無料・審査制',
    desc: 'パートナー登録は無料。掲載にあたっては事前の審査があります。',
  },
  {
    label: '月末締め・翌々月15日払い',
    desc: '報酬は月末で締め、翌々月の15日にお支払いします。振込手数料はパートナー様のご負担です。',
  },
  {
    label: '専任サポート',
    desc: 'メディアごとに合った案件のご提案と、条件交渉のサポートを行います。',
  },
  {
    label: '透明なレポート',
    desc: '成果の発生から確定までを、正確にトラッキングして可視化します。',
  },
];

const TrustBar: React.FC = () => {
  return (
    <section className="bg-[var(--black)] text-white border-y-4 border-black relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, idx) => (
          <div
            key={item.label}
            className={`px-6 md:px-8 py-8 md:py-10 ${idx !== 0 ? 'border-t-2 sm:border-t-0 border-white/15 sm:border-l-2' : ''}`}
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="w-2.5 h-2.5 bg-[var(--blue)] shrink-0"></span>
              <h3 className="font-black text-base md:text-lg tracking-tight">{item.label}</h3>
            </div>
            <p className="text-xs md:text-sm font-bold leading-relaxed text-white/60">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustBar;
