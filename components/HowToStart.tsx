import React from 'react';

const partnerSteps = [
  { title: '無料登録', desc: '登録フォームからお申し込みください。パートナー登録は無料です。' },
  { title: '審査', desc: 'ご登録いただいたメディアの内容を、掲載前に確認させていただきます。' },
  { title: '案件提案', desc: '審査後、メディアに合った案件をご紹介・ご提案します。' },
  { title: '配信開始', desc: '広告素材を使って、ご自身のメディアで紹介を開始します。成果はレポートで確認でき、報酬は月末締め・翌々月15日にお支払いします。' },
];

const advertiserSteps = [
  { title: 'お問い合わせ', desc: 'お問い合わせフォームから、商品・サービスの内容をご相談ください。' },
  { title: '相談・提案', desc: '成果の条件や、パートナーへの案内方法についてご相談します。' },
  { title: '配信開始', desc: 'パートナーの配信が始まり、成果が出た分だけ費用が発生します。' },
];

const HowToStart: React.FC = () => {
  return (
    <section id="how-to-start" className="py-20 md:py-32 px-6 md:px-10 bg-[#F2F2F2] border-t-4 border-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16 fade-in-up">
          <div className="mb-4 inline-block px-4 py-2 bg-black text-white text-[10px] md:text-xs font-bold tracking-[0.1em] neo-shadow uppercase">
            How To Start
          </div>
          <h2 className="heading-brutal text-5xl md:text-7xl leading-none italic">
            始め方<span className="text-[var(--blue)]">.</span>
          </h2>
          <p className="mt-6 text-base md:text-lg font-bold text-gray-500 leading-relaxed max-w-2xl">
            パートナーも、広告主も。立場に合わせて、始め方は分かれています。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12 fade-in-up">
          {/* パートナー向け 4ステップ */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-[var(--blue)] text-white px-4 py-2 font-black text-xs tracking-widest uppercase neo-border-sm border-2 border-black">For Partners</span>
              <h3 className="heading-brutal text-2xl md:text-3xl italic">パートナーの場合</h3>
            </div>
            <div className="space-y-4">
              {partnerSteps.map((step, idx) => (
                <div key={step.title} className="bg-white neo-border neo-shadow p-6 md:p-8 relative">
                  <div className="flex items-start gap-5">
                    <div className="heading-brutal text-4xl md:text-5xl italic text-[var(--blue)] shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    <div>
                      <h4 className="font-black text-xl md:text-2xl tracking-tighter mb-2">{step.title}</h4>
                      <p className="text-sm font-bold text-gray-500 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8">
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

          {/* 広告主向け 3ステップ */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-black text-white px-4 py-2 font-black text-xs tracking-widest uppercase">For Advertisers</span>
              <h3 className="heading-brutal text-2xl md:text-3xl italic">広告主の場合</h3>
            </div>
            <div className="space-y-4">
              {advertiserSteps.map((step, idx) => (
                <div key={step.title} className="bg-white neo-border neo-shadow p-6 md:p-8 relative">
                  <div className="flex items-start gap-5">
                    <div className="heading-brutal text-4xl md:text-5xl italic text-black shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    <div>
                      <h4 className="font-black text-xl md:text-2xl tracking-tighter mb-2">{step.title}</h4>
                      <p className="text-sm font-bold text-gray-500 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 font-bold text-sm md:text-base text-gray-500 leading-relaxed">
              広告主の方は、まずお問い合わせフォームからご相談ください。費用が発生するのは、成果が出た場合のみです。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowToStart;
