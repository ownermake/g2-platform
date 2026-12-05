
import React from 'react';

const steps = [
  { title: '無料登録', desc: '登録フォームからお申し込みください。パートナー登録は無料です。' },
  { title: '審査', desc: 'ご登録いただいたメディアの内容を、掲載前に確認させていただきます。' },
  { title: '案件紹介・提案', desc: '審査後、メディアに合った案件をご紹介・ご提案します。' },
  { title: '配信', desc: '広告素材を使って、ご自身のメディアで紹介を開始します。' },
  { title: '成果確認', desc: '発生した成果はレポートで確認できます。' },
  { title: '報酬支払い', desc: '報酬は月末締めで、翌々月の15日にお支払いします。' },
];

const HowToStart: React.FC = () => {
  return (
    <section id="how-to-start" className="py-20 md:py-32 px-6 md:px-10 bg-[#F2F2F2] border-t-4 border-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16 fade-in-up">
          <div className="mb-4 inline-block px-4 py-2 bg-black text-white text-[10px] md:text-xs font-bold tracking-[0.1em] neo-shadow uppercase">
            For Partners
          </div>
          <h2 className="heading-brutal text-5xl md:text-7xl leading-none italic">
            始め方<span className="text-[var(--blue)]">.</span>
          </h2>
          <p className="mt-6 text-base md:text-lg font-bold text-gray-500 leading-relaxed max-w-2xl">
            パートナーとして始めるまでの流れです。登録から報酬のお支払いまで、6つのステップで進みます。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 fade-in-up">
          {steps.map((step, idx) => (
            <div key={step.title} className="bg-white neo-border neo-shadow p-6 md:p-8 relative">
              <div className="heading-brutal text-5xl md:text-6xl italic text-[var(--blue)] mb-4">
                {String(idx + 1).padStart(2, '0')}
              </div>
              <h3 className="font-black text-xl md:text-2xl tracking-tighter mb-3">{step.title}</h3>
              <p className="text-sm font-bold text-gray-500 leading-relaxed">{step.desc}</p>
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 -right-5 z-10 text-2xl font-black text-black/20 select-none">→</div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 md:mt-16 text-center fade-in-up">
          <a
            href="https://trident.catsys.jp/partner/register/"
            target="_blank"
            rel="noopener noreferrer"
            className="neo-button inline-block bg-[var(--blue)] text-white px-10 py-5 font-black uppercase tracking-tighter text-lg md:text-2xl italic hover:bg-black transition-colors"
          >
            無料でパートナー登録する
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowToStart;
