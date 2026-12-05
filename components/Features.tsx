import React from 'react';

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 md:py-32 bg-[var(--black)] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="mb-16 md:mb-24 fade-in-up">
          <h2 className="heading-brutal text-5xl sm:text-7xl md:text-9xl mb-8 leading-none">
            真の<br /><span className="text-[var(--blue)]">推進力。</span>
          </h2>
          <p className="text-lg md:text-2xl font-black text-white/70 max-w-3xl leading-relaxed">
            G2が大事にするのは、派手な数字ではなく「積み上がる仕組み」と「見える化」です。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">

          {/* Feature 01: Asset Design — 積み上がる流れを図で示す */}
          <div className="fade-in-up group">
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
              <span className="text-5xl font-black heading-brutal italic text-white/10">01</span>
              <h3 className="heading-brutal text-3xl md:text-5xl italic tracking-tighter">資産化設計</h3>
            </div>
            <p className="text-lg md:text-2xl font-black leading-relaxed max-w-lg border-l-2 border-[var(--blue)] pl-6 italic">
              積み上がる成果、揺るぎない構造。<br />
              一過性の数字を、永続的な資産へと変換する設計思想。
            </p>
          </div>

          {/* Feature 02: Absolute Transparency — レポートの見本で示す */}
          <div className="fade-in-up group" style={{ transitionDelay: '0.2s' }}>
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

              <div className="mt-4 flex items-start gap-3 bg-[var(--blue)] text-white p-4 md:p-5 border-2 border-white">
                <span className="shrink-0 w-8 h-8 bg-white text-[var(--blue)] flex items-center justify-center font-black text-lg">✓</span>
                <p className="font-bold text-sm md:text-base leading-relaxed">
                  不正なクリックや条件外の成果は、検知して除外。疑わしい数字が報酬に混ざりません。
                </p>
              </div>

              <p className="mt-6 text-center font-bold text-sm text-white/60">
                何が、いくら、どうなったか。全部が見えるから、安心して続けられます。
              </p>
            </div>

            <div className="flex items-center gap-6 mb-6">
              <span className="text-5xl font-black heading-brutal italic text-[var(--blue)]/20">02</span>
              <h3 className="heading-brutal text-3xl md:text-5xl text-[var(--blue)] italic tracking-tighter">絶対的透明性</h3>
            </div>
            <p className="text-lg md:text-2xl font-black leading-relaxed max-w-lg border-l-2 border-[var(--blue)] pl-6 italic">
              ノイズを排し、真実だけを抽出する。<br />
              すべてのトラフィックに、改ざん不能な証明を。
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;
