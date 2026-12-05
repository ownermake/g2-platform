
import React from 'react';

interface FaqProps {
  onAdvertiserClick?: () => void;
}

const faqs = [
  {
    q: 'パートナー登録に費用はかかりますか？',
    a: 'パートナー登録は無料です。登録後に審査があり、審査を通過したメディア様が案件を掲載できます。',
  },
  {
    q: '報酬はいつ支払われますか？',
    a: '報酬は月末で締め、翌々月の15日にお支払いします。なお、振込手数料はパートナー様のご負担となります。',
  },
  {
    q: 'どんなジャンルの案件がありますか？',
    a: '金融、美容・健康、EC・通販、エンタメ、教育、アプリを中心に、厳選した案件を掲載しています。案件数の多さではなく、質を重視しています。',
  },
  {
    q: '登録後はどのように案件が決まりますか？',
    a: '審査後、メディアの内容に合った案件をご紹介・ご提案します。専任スタッフがサポートしますので、初めての方もご相談ください。',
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
        </div>

        <div className="space-y-6 fade-in-up">
          {faqs.map((item) => (
            <div key={item.q} className="neo-border neo-shadow bg-[var(--bg)] p-6 md:p-8">
              <h3 className="font-black text-lg md:text-2xl tracking-tight mb-3">
                <span className="text-[var(--blue)] heading-brutal italic mr-3">Q.</span>
                {item.q}
              </h3>
              <p className="text-sm md:text-base font-bold text-gray-600 leading-relaxed pl-0 md:pl-10">
                {item.a}
              </p>
            </div>
          ))}

          <div className="neo-border neo-shadow bg-[var(--bg)] p-6 md:p-8">
            <h3 className="font-black text-lg md:text-2xl tracking-tight mb-3">
              <span className="text-[var(--blue)] heading-brutal italic mr-3">Q.</span>
              広告主として出稿を検討したい場合は？
            </h3>
            <p className="text-sm md:text-base font-bold text-gray-600 leading-relaxed pl-0 md:pl-10 mb-6">
              成果報酬型のため、費用が発生するのは成果が出た場合のみです。まずはお問い合わせフォームからご相談ください。
            </p>
            {onAdvertiserClick && (
              <div className="pl-0 md:pl-10">
                <button
                  onClick={onAdvertiserClick}
                  className="neo-button bg-black text-white px-8 py-4 font-black uppercase tracking-tighter text-base md:text-lg italic hover:bg-[var(--blue)] transition-colors"
                >
                  広告主として相談する
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
