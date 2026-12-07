import React from 'react';

interface FaqProps {
  onAdvertiserClick?: () => void;
}

const faqs = [
  {
    q: 'パートナー登録に費用はかかりますか？',
    a: 'パートナー登録は無料です。登録後に審査があり、審査を通過したメディアが案件を掲載できます。',
  },
  {
    q: '報酬はいつ支払われますか？',
    a: '報酬は月末で締め、翌々月の15日にお支払いします。なお、振込手数料はパートナーの負担となります。',
  },
  {
    q: 'どんなジャンルの案件がありますか？',
    a: '金融、美容・健康、EC・通販、エンタメ、教育、アプリを中心に、厳選した案件を掲載しています。案件数の多さではなく、質を重視しています。',
  },
  {
    q: '登録後はどのように案件が決まりますか？',
    a: '審査後、メディアの内容に合った案件をご紹介・ご提案します。専任スタッフがサポートしますので、初めての方もご相談ください。',
  },
  {
    q: '成果が承認されなかったら、報酬はどうなりますか？',
    a: '成果条件を満たさなかった成果は承認されず、報酬は発生しません。承認・非承認の結果はレポートで確認できます。',
  },
];

const Faq: React.FC<FaqProps> = ({ onAdvertiserClick }) => {
  return (
    <section id="faq" className="py-20 md:py-32 px-6 md:px-10 bg-white border-t-4 border-black overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12 md:mb-16 fade-in-up">
          <div className="mb-4 inline-block px-4 py-2 bg-black text-white text-[10px] md:text-xs font-bold tracking-[0.1em] neo-shadow uppercase">
            FAQ
          </div>
          <h2 className="heading-brutal text-5xl md:text-7xl leading-none italic">
            よくある<span className="text-[var(--blue)]">質問</span>
          </h2>
          <p className="mt-6 text-base md:text-lg font-bold text-gray-500 leading-relaxed max-w-2xl">
            気になることは、ここで解決。もっと詳しく知りたい方は、アフィリエイトのガイドもご覧ください。
          </p>
        </div>

        <div className="space-y-8 fade-in-up">
          {faqs.map((item, idx) => (
            <div key={item.q} className="space-y-3">
              {/* 質問：右側の吹き出し */}
              <div className="flex justify-end">
                <div className="max-w-[85%] md:max-w-[75%]">
                  <p className="text-right font-black text-[10px] md:text-xs tracking-widest text-gray-400 mb-2">あなた</p>
                  <div className="bg-black text-white neo-border p-5 md:p-6">
                    <p className="font-black text-base md:text-xl leading-relaxed tracking-tight">{item.q}</p>
                  </div>
                </div>
              </div>
              {/* 回答：左側の吹き出し */}
              <div className="flex justify-start">
                <div className="max-w-[85%] md:max-w-[75%]">
                  <p className="font-black text-[10px] md:text-xs tracking-widest text-[var(--blue)] mb-2">G2</p>
                  <div className="bg-[var(--bg)] neo-border neo-shadow p-5 md:p-6">
                    <p className="text-sm md:text-base font-bold text-gray-600 leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </div>
              {idx < faqs.length - 1 && (
                <div className="pt-2 flex justify-center" aria-hidden="true">
                  <span className="text-black/20 text-xl font-black leading-none">↓</span>
                </div>
              )}
            </div>
          ))}

          {/* 広告主向けの質問 */}
          <div className="space-y-3 pt-4">
            <div className="flex justify-end">
              <div className="max-w-[85%] md:max-w-[75%]">
                <p className="text-right font-black text-[10px] md:text-xs tracking-widest text-gray-400 mb-2">あなた</p>
                <div className="bg-black text-white neo-border p-5 md:p-6">
                  <p className="font-black text-base md:text-xl leading-relaxed tracking-tight">広告主として出稿を検討したい場合は？</p>
                </div>
              </div>
            </div>
            <div className="flex justify-start">
              <div className="max-w-[85%] md:max-w-[75%]">
                <p className="font-black text-[10px] md:text-xs tracking-widest text-[var(--blue)] mb-2">G2</p>
                <div className="bg-[var(--bg)] neo-border neo-shadow p-5 md:p-6">
                  <p className="text-sm md:text-base font-bold text-gray-600 leading-relaxed mb-6">
                    成果報酬型のため、費用が発生するのは成果が出た場合のみです。まずはお問い合わせフォームからご相談ください。
                  </p>
                  {onAdvertiserClick && (
                    <button
                      onClick={onAdvertiserClick}
                      className="neo-button bg-black text-white px-8 py-4 font-black uppercase tracking-tighter text-base md:text-lg italic hover:bg-[var(--blue)] transition-colors"
                    >
                      広告主として相談する
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
