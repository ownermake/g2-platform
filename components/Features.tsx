import React from 'react';

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 md:py-32 bg-[var(--black)] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="mb-16 md:mb-24 fade-in-up">
          <div className="mb-4 inline-block px-4 py-2 bg-[var(--blue)] text-white text-[10px] md:text-xs font-bold tracking-[0.1em] neo-shadow uppercase">
            Why G2
          </div>
          <h2 className="heading-brutal text-5xl sm:text-7xl md:text-9xl mb-8 leading-none">
            G2の<br /><span className="text-[var(--blue)]">強み。</span>
          </h2>
          <p className="text-lg md:text-2xl font-black text-white/70 max-w-3xl leading-relaxed">
            派手な数字ではなく、透明性と質、そして媒体との向き合い方。G2が大事にする3つのことです。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">

          {/* 01 透明性 — レポートの見本で示す */}
          <div className="fade-in-up group">
            <div className="neo-border border-white/20 mb-10 bg-black relative p-6 md:p-8 overflow-hidden">
              <div className="flex items-center justify-between gap-3 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[var(--blue)] rounded-full animate-ping"></div>
                  <span className="font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase">成果レポートの見本</span>
                </div>
                <span className="font-black text-[10px] tracking-widest text-white/40">※イメージ</span>
              </div>

              <div className="bg-white text-black border-2 border-white">
                <div className="flex items-center justify-between px-4 md:px-5 py-3 bg-black text-white border-b-2 border-white">
                  <span className="font-black text-sm md:text-base tracking-tighter">今月の成果</span>
                  <span className="font-black text-[10px] md:text-xs tracking-widest text-[var(--blue)]">すべて確認できます</span>
                </div>
                <div className="divide-y-2 divide-black/10">
                  {[
                    { label: 'クリック', value: 'どこから来たかまで表示' },
                    { label: '成果', value: '承認／非承認がひと目でわかる' },
                    { label: '報酬', value: '確定額と支払日が明記される' },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-4 px-4 md:px-5 py-4">
                      <span className="font-black text-base md:text-lg tracking-tighter">{row.label}</span>
                      <span className="font-bold text-xs md:text-sm text-gray-500 text-right leading-relaxed">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-6 text-center font-bold text-sm text-white/60">
                何が、いくら、どうなったか。全部が見えるから、安心して続けられます。
              </p>
            </div>

            <div className="flex items-center gap-6 mb-6">
              <span className="text-5xl font-black heading-brutal italic text-white/10">01</span>
              <h3 className="heading-brutal text-3xl md:text-5xl italic tracking-tighter">透明性</h3>
            </div>
            <p className="text-lg md:text-2xl font-black leading-relaxed max-w-lg border-l-2 border-[var(--blue)] pl-6 italic">
              条件に合った成果だけを、広告主と当社の基準で承認します。<br />
              承認・非承認の結果は、レポートで確認できます。
            </p>
          </div>

          {/* 02 質 — 積み上がる流れを図で示す */}
          <div className="fade-in-up group" style={{ transitionDelay: '0.2s' }}>
            <div className="neo-border border-white/20 mb-10 bg-black relative p-6 md:p-8 overflow-hidden">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-2 h-2 bg-[var(--blue)] rounded-full animate-ping"></div>
                <span className="font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase">成果が積み上がる流れ</span>
              </div>

              <div className="space-y-3">
                {[
                  { step: 'STEP 1', label: '自分に合う案件を選ぶ', note: '媒体に合わせて提案します' },
                  { step: 'STEP 2', label: '紹介・配信する', note: 'ブログ・SNS・広告で届ける' },
                  { step: 'STEP 3', label: '成果が承認される', note: '条件を満たした成果だけが報酬に' },
                  { step: 'STEP 4', label: '報酬が積み上がる', note: '月末締め・翌々月15日払い' },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex items-center gap-4 bg-white text-black p-4 md:p-5 border-2 border-white">
                      <span className="shrink-0 w-10 h-10 bg-[var(--blue)] text-white flex items-center justify-center font-black text-lg heading-brutal">
                        {i + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="font-black text-base md:text-lg leading-tight tracking-tighter">{item.label}</p>
                        <p className="font-bold text-xs md:text-sm text-gray-500 leading-relaxed">{item.note}</p>
                      </div>
                      <span className="ml-auto shrink-0 font-mono text-[9px] md:text-[10px] font-black tracking-widest text-[var(--blue)]">{item.step}</span>
                    </div>
                    {i < 3 && (
                      <div className="flex justify-center py-1" aria-hidden="true">
                        <span className="text-[var(--blue)] text-xl font-black leading-none">↓</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <p className="mt-6 text-center font-bold text-sm text-white/60">
                一回きりの数字で終わらせない。積み上がるから、資産になる。
              </p>
            </div>

            <div className="flex items-center gap-6 mb-6">
              <span className="text-5xl font-black heading-brutal italic text-[var(--blue)]/20">02</span>
              <h3 className="heading-brutal text-3xl md:text-5xl text-[var(--blue)] italic tracking-tighter">質</h3>
            </div>
            <p className="text-lg md:text-2xl font-black leading-relaxed max-w-lg border-l-2 border-[var(--blue)] pl-6 italic">
              案件の数ではなく、質で選びます。6つのジャンルから、媒体に合った案件を厳選して提案します。
            </p>
          </div>

          {/* 03 パートナーシップ */}
          <div className="fade-in-up group lg:col-span-2">
            <div className="neo-border border-white/20 bg-black relative p-6 md:p-10 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
                <div className="md:col-span-1">
                  <div className="flex items-center gap-6 mb-6">
                    <span className="text-5xl font-black heading-brutal italic text-white/10">03</span>
                    <h3 className="heading-brutal text-3xl md:text-4xl italic tracking-tighter">パートナーシップ</h3>
                  </div>
                  <p className="text-base md:text-lg font-black leading-relaxed border-l-2 border-[var(--blue)] pl-6 italic">
                    媒体を「掲載先」ではなく「事業パートナー」として扱います。
                  </p>
                </div>
                <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {[
                    { title: '媒体ごとの提案', desc: '媒体の内容や読者に合わせて、合う案件を提案します。' },
                    { title: '条件の交渉', desc: '報酬や条件について、広告主との交渉にも対応します。' },
                    { title: 'スピード対応', desc: '相談にはスピード感を持って返します。専任サポートが支えます。' },
                  ].map((item) => (
                    <div key={item.title} className="bg-white text-black p-5 md:p-6 border-2 border-white">
                      <h4 className="font-black text-base md:text-lg tracking-tighter mb-2">{item.title}</h4>
                      <p className="font-bold text-xs md:text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;
