
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="pt-24 md:pt-48 pb-16 md:pb-24 px-6 md:px-10 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 md:gap-32 items-start">
          
          <div className="lg:w-1/2 fade-in-up">
            <h2 className="heading-brutal text-6xl md:text-7xl lg:text-8xl mb-12 leading-none italic">
              価値を、<br /><span className="text-[var(--blue)] whitespace-nowrap">解読する。</span>
            </h2>
            <div className="max-w-2xl">
              <p className="text-xl md:text-3xl font-black leading-tight mb-8">
                <span className="md:whitespace-nowrap block md:inline">成果は一度きりの数字ではなく、</span>
                <br className="hidden md:block" />
                <span className="md:whitespace-nowrap block md:inline">積み上がるべき「資産」である。</span>
              </p>
              <p className="text-base md:text-lg font-bold text-gray-400 leading-relaxed italic max-w-md">
                私たちは、表面的な数字の向こう側にある「信頼の質量」を計測します。
                G2は、広告主とパートナーが真の共栄を目指すための、最も透明度の高い舞台です。
              </p>
            </div>
          </div>

          <div className="lg:w-1/2 grid grid-cols-1 gap-12 fade-in-up" style={{ transitionDelay: '0.2s' }}>
            <div className="p-10 neo-border neo-shadow bg-[var(--bg)] relative group overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--blue)]/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
               <h3 className="heading-brutal text-3xl mb-6">圧倒的な質。</h3>
               <p className="font-black text-xl text-gray-800 leading-relaxed mb-4">OPTIMAL QUALITY</p>
               <p className="font-bold text-gray-600 leading-relaxed">
                 厳選された案件、厳選されたパートナー。量より質を優先する。このシンプルな哲学が、ブランドの品位と爆発的な利益を両立させます。
               </p>
            </div>
            
            <div className="flex flex-col md:flex-row gap-12">
               <div className="flex-1 p-8 border-l-4 border-[var(--blue)]">
                 <h4 className="heading-brutal text-xl mb-4 text-[var(--blue)] italic font-black">純粋なデータ。</h4>
                 <p className="text-sm font-bold opacity-60 leading-relaxed">クリックから成果、承認・非承認まで、条件と結果をレポートで確認できる透明な仕組みです。</p>
               </div>
               <div className="flex-1 p-8 border-l-4 border-black">
                 <h4 className="heading-brutal text-xl mb-4 italic font-black">揺るぎない信頼。</h4>
                 <p className="text-sm font-bold opacity-60 leading-relaxed">月末締め・翌々月15日払いの明確なルールと、専任サポートで支えます。</p>
               </div>
            </div>
          </div>

        </div>

        {/* ASPの仕組み：広告主 → G2 → パートナー → 成果 → 報酬 */}
        <div className="mt-16 md:mt-24 fade-in-up">
          <p className="font-black text-xs md:text-sm tracking-[0.3em] text-gray-400 mb-6">ASPの仕組み</p>
          <div className="flex flex-col md:flex-row items-stretch gap-3 md:gap-4">
            {[
              { label: '広告主', note: '案件を出す' },
              { label: 'G2', note: 'つなぐ・計測する' },
              { label: 'パートナー', note: '紹介・配信する' },
              { label: '成果', note: '購入・申込など' },
              { label: '報酬', note: '承認された分だけ' },
            ].map((item, i) => (
              <React.Fragment key={item.label}>
                <div className={`flex-1 neo-border neo-shadow p-5 md:p-6 text-center ${item.label === 'G2' ? 'bg-[var(--blue)] text-white' : 'bg-[var(--bg)]'}`}>
                  <p className="font-black text-lg md:text-xl tracking-tighter">{item.label}</p>
                  <p className="font-bold text-xs md:text-sm opacity-60 mt-1 leading-relaxed">{item.note}</p>
                </div>
                {i < 4 && (
                  <div className="flex items-center justify-center text-2xl font-black text-[var(--blue)] md:py-0 py-1 rotate-90 md:rotate-0" aria-hidden="true">→</div>
                )}
              </React.Fragment>
            ))}
          </div>
          <p className="mt-6 font-bold text-sm text-gray-500 leading-relaxed">
            G2は、広告主とパートナーをつなぐ場所です。詳しい仕組みは、アフィリエイトのガイドで説明しています。
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
