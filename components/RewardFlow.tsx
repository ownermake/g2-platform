import React from 'react';

const RewardFlow: React.FC = () => {
  return (
    <section id="reward-flow" className="py-20 md:py-32 px-6 md:px-10 bg-[var(--bg)] border-t-4 border-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16 fade-in-up">
          <div className="mb-4 inline-block px-4 py-2 bg-black text-white text-[10px] md:text-xs font-bold tracking-[0.1em] neo-shadow uppercase">
            How Rewards Work
          </div>
          <h2 className="heading-brutal text-5xl md:text-7xl leading-none italic">
            報酬の<span className="text-[var(--blue)]">仕組み</span>
          </h2>
          <p className="mt-6 text-base md:text-lg font-bold text-gray-500 leading-relaxed max-w-2xl">
            成果が出たら、すぐに報酬になるわけではありません。承認・締め・支払いの流れを、はじめに知っておいてください。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 fade-in-up">
          {[
            { no: '01', title: '成果が発生', desc: '紹介した商品の購入や、サービスの申込など、案件ごとに決められた「成果」が発生します。' },
            { no: '02', title: '承認される', desc: '成果条件を満たしたものだけが、広告主と当社の基準で承認されます。条件を満たさない成果には報酬は発生しません。' },
            { no: '03', title: '月末で締める', desc: '承認された成果の報酬を、月末で締めます。発生から確定まで、レポートで確認できます。' },
            { no: '04', title: '翌々月15日に支払い', desc: '締めた報酬を、翌々月の15日に指定口座へ振り込みます。振込手数料はパートナーの負担となります。' },
          ].map((step) => (
            <div key={step.no} className="bg-white neo-border neo-shadow p-6 md:p-8 relative">
              <div className="heading-brutal text-5xl md:text-6xl italic text-[var(--blue)] mb-4">{step.no}</div>
              <h3 className="font-black text-xl md:text-2xl tracking-tighter mb-3">{step.title}</h3>
              <p className="text-sm font-bold text-gray-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* 計算例（イメージ） */}
        <div className="mt-12 md:mt-16 bg-black text-white neo-border neo-shadow p-6 md:p-10 fade-in-up">
          <div className="flex flex-col md:flex-row md:items-end gap-2 md:gap-6 mb-8">
            <h3 className="heading-brutal text-2xl md:text-4xl italic">計算のイメージ</h3>
            <p className="font-black text-xs md:text-sm text-white/60">※下の数字は仕組みを説明するための一例です。実際の成果単価や件数ではありません。</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch">
            <div className="bg-white text-black p-6 md:p-8 border-2 border-white text-center">
              <p className="font-black text-xs tracking-widest text-gray-500 mb-2">成果単価（例）</p>
              <p className="heading-brutal text-4xl md:text-5xl italic">5,000<span className="text-xl md:text-2xl">円</span></p>
              <p className="mt-2 font-bold text-xs md:text-sm text-gray-500">案件ごとに決まります</p>
            </div>
            <div className="flex items-center justify-center text-3xl md:text-4xl font-black text-[var(--blue)]" aria-hidden="true">×</div>
            <div className="bg-white text-black p-6 md:p-8 border-2 border-white text-center">
              <p className="font-black text-xs tracking-widest text-gray-500 mb-2">承認された成果（例）</p>
              <p className="heading-brutal text-4xl md:text-5xl italic">20<span className="text-xl md:text-2xl">件</span></p>
              <p className="mt-2 font-bold text-xs md:text-sm text-gray-500">条件を満たした成果だけが対象です</p>
            </div>
          </div>
          <div className="mt-6 bg-[var(--blue)] text-white p-6 md:p-8 border-2 border-white text-center">
            <p className="font-black text-xs tracking-widest text-white/70 mb-2">この場合のお支払い（例）</p>
            <p className="heading-brutal text-4xl md:text-6xl italic">100,000円</p>
            <p className="mt-2 font-bold text-xs md:text-sm text-white/80">月末締め・翌々月15日に指定口座へお振込みします</p>
          </div>
          <p className="mt-6 font-bold text-xs md:text-sm text-white/60 leading-relaxed">
            成果が出ても、条件を満たさなければ承認されず、報酬は発生しません。広告主側から見ると、費用が発生するのは成果が出た場合のみです。
          </p>
        </div>
      </div>
    </section>
  );
};

export default RewardFlow;
