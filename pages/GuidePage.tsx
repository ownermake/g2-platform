
import React from 'react';
import { Link } from 'react-router-dom';

const GuidePage: React.FC = () => {
  return (
    <div className="pt-48 md:pt-64 pb-24 bg-[var(--bg)] overflow-x-clip">
      {/* Page Hero */}
      <section className="px-6 md:px-10 mb-20 md:mb-32 overflow-hidden">
        <div className="fade-in-up visible">
          <div className="inline-block px-4 py-2 bg-black text-white neo-border mb-8 font-black text-xs uppercase tracking-[0.3em] neo-shadow-blue">
            The Knowledge Base
          </div>
          <h1 className="heading-brutal text-6xl sm:text-8xl md:text-[10rem] lg:text-[12rem] leading-[0.8] mb-6 tracking-tighter uppercase whitespace-nowrap">
            AFFILIATE<span className="text-[var(--blue)]">.</span>
          </h1>
          <div className="mb-12">
            <span className="text-2xl md:text-5xl font-black italic tracking-tighter bg-black text-white px-6 py-2">
              アフィリエイトとは
            </span>
          </div>
          <div className="max-w-4xl border-l-8 border-black pl-8 py-4">
            <p className="text-xl md:text-3xl font-black italic leading-tight uppercase">
              UNDERSTAND THE SYSTEM.<br />
              MASTER THE PERFORMANCE.
            </p>
          </div>
        </div>
      </section>
      {/* ... (rest of the content remains the same) */}
      <section className="px-6 md:px-10 mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="p-8 md:p-12 bg-white neo-border neo-shadow">
              <h2 className="heading-brutal text-3xl md:text-5xl mb-8 italic">WHAT IS <span className="text-[var(--blue)]">AFFILIATE?</span></h2>
              <p className="text-xl md:text-2xl font-black mb-8 leading-tight italic">
                アフィリエイトとは、<br />
                「成果報酬型広告」のこと。
              </p>
              <div className="space-y-6 text-base md:text-lg font-bold text-gray-600 leading-relaxed">
                <p>
                  メディア運営者（パートナー）が商品やサービスを紹介し、ユーザーが購入や申込などの「成果」に至った場合のみ、広告主から報酬が支払われる仕組みです。表示されただけ、クリックされただけでは費用も報酬も発生しません。
                </p>
                <p>
                  広告主にとっては「成果が出た分だけ支払う広告」、パートナーにとっては「価値を収益に変える手段」となります。
                </p>
              </div>
            </div>
            
            <div className="flex flex-col gap-8">
              <div className="bg-[var(--blue)] text-white p-8 neo-border neo-shadow">
                <h3 className="heading-brutal text-xl mb-4 italic">FOR ADVERTISERS</h3>
                <p className="font-bold opacity-80 leading-relaxed text-sm md:text-base">
                  初期費用や掲載料ではなく、実際の売上や獲得に対してのみ費用が発生します。成果が出なければ広告費はかかりません。
                </p>
              </div>
              <div className="bg-black text-white p-8 neo-border neo-shadow">
                <h3 className="heading-brutal text-xl mb-4 italic">FOR PARTNERS</h3>
                <p className="font-bold opacity-80 leading-relaxed text-sm md:text-base">
                  自身のメディアやSNSの「影響力」を資本化。質の高い情報を発信し続けることで、成果を積み上げていくことができます。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 仕組みの流れ */}
      <section className="px-6 md:px-10 mb-32">
        <div className="max-w-7xl mx-auto">
          <h2 className="heading-brutal text-3xl md:text-5xl mb-4 italic">HOW IT <span className="text-[var(--blue)]">WORKS?</span></h2>
          <p className="text-lg md:text-xl font-black text-gray-600 mb-12 max-w-3xl leading-relaxed">
            アフィリエイトは、3者の関係で成り立ちます。G2は広告主とパートナーをつなぐ場所です。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { no: '01', title: '広告主', desc: '商品やサービスを広めたい事業者。成果が出た分だけ費用を支払います。', color: 'bg-white' },
              { no: '02', title: 'G2（ASP）', desc: '案件とパートナーをつなぎ、成果の計測と報酬の支払いを仲介します。', color: 'bg-[var(--blue)] text-white' },
              { no: '03', title: 'パートナー', desc: 'ブログやSNSで商品・サービスを紹介するメディア運営者。成果に応じて報酬を受け取ります。', color: 'bg-black text-white' },
            ].map((item) => (
              <div key={item.no} className={`p-8 md:p-10 neo-border neo-shadow ${item.color}`}>
                <span className="font-black text-sm tracking-[0.3em] opacity-50">{item.no}</span>
                <h3 className="heading-brutal text-2xl md:text-3xl mt-4 mb-4 italic">{item.title}</h3>
                <p className="font-bold text-sm md:text-base leading-relaxed opacity-80">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 bg-white neo-border neo-shadow p-8 md:p-10">
            <h3 className="heading-brutal text-xl md:text-2xl mb-6 italic">お金の流れは、こうなります</h3>
            <ol className="space-y-4">
              {[
                'パートナーが、自分のメディアで商品やサービスを紹介する',
                'ユーザーがリンクから商品を購入したり、サービスに申し込んだりする',
                'その「成果」が広告主と当社の基準で承認される',
                '承認された成果の報酬が、月末締め・翌々月15日にパートナーの口座へ振り込まれる',
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="shrink-0 w-8 h-8 bg-black text-white flex items-center justify-center font-black">{i + 1}</span>
                  <span className="font-bold text-base md:text-lg leading-relaxed pt-1">{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 font-bold text-sm text-gray-500 leading-relaxed">
              成果の「承認」か「非承認」かは、案件ごとに決められた成果条件・承認条件に基づきます。条件を満たさない成果には報酬は発生しません。振込手数料はパートナーの負担となります。
            </p>
          </div>
        </div>
      </section>

      {/* 他の広告との違い */}
      <section className="px-6 md:px-10 mb-32">
        <div className="max-w-7xl mx-auto">
          <h2 className="heading-brutal text-3xl md:text-5xl mb-4 italic">成果報酬型と、ほかの広告の違い</h2>
          <p className="text-lg md:text-xl font-black text-gray-600 mb-12 max-w-3xl leading-relaxed">
            費用が発生するタイミングが、広告の種類によって違います。
          </p>
          <div className="bg-white neo-border neo-shadow overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="bg-black text-white">
                  <th className="p-4 md:p-6 font-black text-sm md:text-base">広告の種類</th>
                  <th className="p-4 md:p-6 font-black text-sm md:text-base">費用が発生するタイミング</th>
                  <th className="p-4 md:p-6 font-black text-sm md:text-base">広告主の負担</th>
                </tr>
              </thead>
              <tbody className="font-bold text-sm md:text-base">
                <tr className="border-t-4 border-black">
                  <td className="p-4 md:p-6 font-black text-[var(--blue)]">成果報酬型（アフィリエイト）</td>
                  <td className="p-4 md:p-6">購入・申込などの成果が出たとき</td>
                  <td className="p-4 md:p-6">成果が出た分だけ</td>
                </tr>
                <tr className="border-t-2 border-black/10">
                  <td className="p-4 md:p-6 font-black">クリック課金型</td>
                  <td className="p-4 md:p-6">広告がクリックされたとき</td>
                  <td className="p-4 md:p-6">成果につながらなくても発生する</td>
                </tr>
                <tr className="border-t-2 border-black/10">
                  <td className="p-4 md:p-6 font-black">表示課金型</td>
                  <td className="p-4 md:p-6">広告が表示された回数に応じて</td>
                  <td className="p-4 md:p-6">見られた分だけ発生する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-6 font-bold text-sm text-gray-500 leading-relaxed">
            パートナー側から見ると、成果報酬型は「紹介した結果に対して報酬が決まる」仕組みです。紹介した商品が売れなければ報酬は発生しませんが、逆に紹介が成果につながれば、その分だけ報酬になります。
          </p>
        </div>
      </section>

      {/* 始める前に知っておくこと */}
      <section className="px-6 md:px-10 mb-32">
        <div className="max-w-7xl mx-auto">
          <h2 className="heading-brutal text-3xl md:text-5xl mb-12 italic">始める前に、知っておくこと</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="bg-white neo-border neo-shadow p-8 md:p-10">
              <h3 className="heading-brutal text-xl md:text-2xl mb-4 italic">登録には審査があります</h3>
              <p className="font-bold text-sm md:text-base text-gray-600 leading-relaxed">
                パートナー登録は無料ですが、審査があります。登録後、媒体に合った案件を提案します。案件ごとに掲載条件や成果条件が決まっているので、始める前に必ず確認してください。
              </p>
            </div>
            <div className="bg-white neo-border neo-shadow p-8 md:p-10">
              <h3 className="heading-brutal text-xl md:text-2xl mb-4 italic">ルールを守ることが前提です</h3>
              <p className="font-bold text-sm md:text-base text-gray-600 leading-relaxed">
                案件ごとのレギュレーションや広告主の指定条件、関連法令を守る必要があります。詳しくは利用規約をご確認ください。違反が判明した場合は、成果の承認取消やアカウント停止などの対応をすることがあります。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10 mb-32 bg-black py-24 md:py-40 text-white relative overflow-hidden">
        <div className="absolute inset-0 earth-grid opacity-10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="heading-brutal text-4xl md:text-7xl mb-16 italic text-center">POST ON <span className="text-[var(--blue)]">ANYWHERE.</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                title: 'WEB / BLOG',
                icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" strokeLinejoin="bevel"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>,
                desc: '個人のブログや特化型レビューサイト。SEO（検索エンジン）を活用した、最も王道で深い訴求が可能なプラットフォーム。',
                color: 'border-white/20'
              },
              {
                title: 'INSTAGRAM',
                icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" strokeLinejoin="bevel"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>,
                desc: 'フィード投稿、ストーリーズ、リール動画。視覚的なインパクトと、フォロワーとの距離の近さを活かしたトレンド訴求。',
                color: 'border-[var(--blue)]'
              },
              {
                title: 'YOUTUBE',
                icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" strokeLinejoin="bevel"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>,
                desc: '実際の使用感を伝える動画レビュー。ショート動画での認知拡大から、長尺動画での確実な理解促進まで。',
                color: 'border-white/20'
              }
            ].map((item, i) => (
              <div key={i} className={`p-10 neo-border ${item.color} bg-white/5 flex flex-col items-center text-center group hover:bg-white hover:text-black transition-all duration-500`}>
                <div className="mb-8 p-6 bg-white text-black group-hover:bg-[var(--blue)] group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h3 className="heading-brutal text-2xl mb-6">{item.title}</h3>
                <p className="font-bold text-sm leading-relaxed opacity-60 group-hover:opacity-100">{item.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-center font-bold text-sm md:text-base text-white/60 leading-relaxed">
            そのほか、TikTok や X など、SNS広告での配信にも対応しています。G2はSNS広告での配信を得意としています。
          </p>
        </div>
      </section>
      {/* 関連記事 */}
      <section className="px-6 md:px-10 mb-32">
        <div className="max-w-7xl mx-auto">
          <h2 className="heading-brutal text-3xl md:text-5xl mb-12 italic">関連記事</h2>
          <Link
            to="/column/affiliate-toha"
            className="block bg-white neo-border neo-shadow p-8 md:p-10 hover:-translate-y-2 transition-transform duration-300"
          >
            <span className="font-black text-sm text-gray-400">コラム</span>
            <h3 className="heading-brutal text-2xl md:text-3xl mt-4 mb-4 italic leading-tight">
              アフィリエイトとは？仕組みと始め方をわかりやすく解説
            </h3>
            <p className="font-bold text-sm md:text-base text-gray-600 leading-relaxed">
              アフィリエイト（成果報酬型広告）の仕組みをわかりやすく解説。広告主・ASP・パートナーの役割、成果と報酬の流れ、ほかの広告との違い、始め方4ステップ。
            </p>
            <span className="inline-block mt-6 font-black text-base text-[var(--blue)]">
              記事を読む →
            </span>
          </Link>
        </div>
      </section>
      <div className="marquee-container -rotate-2">
        <div className="marquee-content text-[15vw] md:text-[8vw]">
          &nbsp;AFFILIATE MARKETING * PERFORMANCE BASED ADVERTISING * G2 GUIDE *&nbsp;
        </div>
      </div>
    </div>
  );
};

export default GuidePage;
