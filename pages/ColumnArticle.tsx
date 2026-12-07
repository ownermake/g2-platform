import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { getColumnArticle } from '../components/columnArticles';

const PARTNER_REGISTER_URL = 'https://trident.catsys.jp/partner/register/';

const FLOW_STEPS = [
  {
    no: '01',
    title: '広告主が、商品・サービスを広めたいと思う',
    desc: '広告主は、自分の商品やサービスを知ってもらいたい、買ってもらいたいと考えています。',
  },
  {
    no: '02',
    title: 'G2（ASP）が、案件とパートナーをつなぐ',
    desc: 'G2は広告主の案件を集め、パートナーの媒体に合った案件を提案します。成果の計測と報酬の支払いも仲介します。',
  },
  {
    no: '03',
    title: 'パートナーが、自分のメディアで紹介する',
    desc: 'ブログやSNS、動画などで、商品やサービスの良さを自分の言葉で紹介します。',
  },
  {
    no: '04',
    title: 'ユーザーが、リンクから購入・申込する',
    desc: '紹介を見たユーザーが、リンクから商品を購入したり、サービスに申し込んだりします。これが「成果」です。',
  },
  {
    no: '05',
    title: '成果が、広告主と当社の基準で承認される',
    desc: '案件ごとに決められた成果条件・承認条件を満たした成果だけが承認されます。条件を満たさない成果には報酬は発生しません。',
  },
  {
    no: '06',
    title: '報酬が、月末締め・翌々月15日に振り込まれる',
    desc: '承認された成果の報酬は、月末で締めて、翌々月の15日に指定口座へ振り込みます。振込手数料はパートナーの負担となります。',
  },
];

const START_STEPS = [
  {
    no: '01',
    title: '無料登録',
    desc: 'パートナー登録は無料です。登録フォームから申し込みます。',
  },
  {
    no: '02',
    title: '審査',
    desc: '登録した媒体の内容を、掲載前に確認させていただきます。',
  },
  {
    no: '03',
    title: '案件提案',
    desc: '審査のあと、媒体に合った案件をご提案します。',
  },
  {
    no: '04',
    title: '配信開始',
    desc: '広告素材を使って、自分のメディアで紹介を開始します。成果はレポートで確認できます。',
  },
];

const ColumnArticle: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getColumnArticle(slug) : undefined;

  if (!article) {
    return <Navigate to="/column" replace />;
  }

  return (
    <div className="pt-48 md:pt-64 pb-24 bg-[var(--bg)] overflow-x-clip">
      {/* Article Hero */}
      <section className="px-6 md:px-10 mb-16 md:mb-24">
        <div className="max-w-4xl mx-auto">
          <div className="fade-in-up visible">
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <span className="inline-block px-4 py-2 bg-black text-white neo-border font-black text-xs uppercase tracking-[0.3em] neo-shadow-blue">
                Column
              </span>
              <span className="font-black text-sm text-gray-500">{article.datePublished} 公開</span>
            </div>
            <h1 className="heading-brutal text-4xl sm:text-6xl md:text-7xl leading-[1.1] mb-8 tracking-tighter">
              アフィリエイトとは？<br />
              仕組みと始め方を<br />
              わかりやすく解説
            </h1>
            <p className="text-lg md:text-xl font-bold text-gray-600 leading-relaxed">
              「アフィリエイトで稼げるって聞いたけど、そもそもアフィリエイトって何？」「どうやってお金になるの？」——そんな疑問に、仕組みから始め方まで順番に答えます。
            </p>
          </div>
        </div>
      </section>

      <div className="px-6 md:px-10">
        <div className="max-w-4xl mx-auto">
          {/* 結論 */}
          <section className="mb-20 md:mb-28">
            <div className="p-8 md:p-12 bg-white neo-border neo-shadow">
              <h2 className="heading-brutal text-2xl md:text-4xl mb-6 italic">
                結論：アフィリエイトとは、「成果報酬型広告」のこと
              </h2>
              <div className="space-y-6 text-base md:text-lg font-bold text-gray-600 leading-relaxed">
                <p>
                  メディア運営者（パートナー）が商品やサービスを紹介し、ユーザーが購入や申込などの「成果」に至った場合のみ、広告主から報酬が支払われる仕組みです。表示されただけ、クリックされただけでは費用も報酬も発生しません。
                </p>
                <p>
                  広告主にとっては「成果が出た分だけ支払う広告」、パートナーにとっては「価値を収益に変える手段」となります。
                </p>
              </div>
            </div>
          </section>

          {/* 仕組み */}
          <section className="mb-20 md:mb-28">
            <h2 className="heading-brutal text-3xl md:text-5xl mb-4 italic">
              アフィリエイトの仕組み
            </h2>
            <p className="text-lg md:text-xl font-black text-gray-600 mb-12 leading-relaxed">
              アフィリエイトは、広告主・ASP・パートナーの3者で成り立ちます。G2はそのあいだをつなぐ場所です。
            </p>
            <div className="space-y-6">
              {FLOW_STEPS.map((step) => (
                <div key={step.no} className="flex flex-col sm:flex-row gap-4 sm:gap-6 p-6 md:p-8 bg-white neo-border neo-shadow">
                  <span className="shrink-0 w-12 h-12 bg-black text-white flex items-center justify-center font-black text-lg">
                    {step.no}
                  </span>
                  <div>
                    <h3 className="heading-brutal text-xl md:text-2xl mb-2 italic">{step.title}</h3>
                    <p className="font-bold text-sm md:text-base text-gray-600 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 font-bold text-sm md:text-base text-gray-500 leading-relaxed">
              3者の役割について、もっと詳しく知りたい方は、<Link to="/guide" className="text-[var(--blue)] underline">アフィリエイトのガイド</Link>もご覧ください。
            </p>
          </section>

          {/* 他の広告との違い */}
          <section className="mb-20 md:mb-28">
            <h2 className="heading-brutal text-3xl md:text-5xl mb-4 italic">
              成果報酬型と、ほかの広告の違い
            </h2>
            <p className="text-lg md:text-xl font-black text-gray-600 mb-12 leading-relaxed">
              費用が発生するタイミングが、広告の種類によって違います。
            </p>
            <div className="bg-white neo-border neo-shadow overflow-x-auto">
              <table className="w-full min-w-[560px] text-left">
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
            <p className="mt-6 font-bold text-sm md:text-base text-gray-500 leading-relaxed">
              パートナー側から見ると、成果報酬型は「紹介した結果に対して報酬が決まる」仕組みです。紹介した商品が売れなければ報酬は発生しませんが、逆に紹介が成果につながれば、その分だけ報酬になります。
            </p>
          </section>

          {/* 始め方 */}
          <section className="mb-20 md:mb-28">
            <h2 className="heading-brutal text-3xl md:text-5xl mb-4 italic">
              アフィリエイトの始め方：4ステップ
            </h2>
            <p className="text-lg md:text-xl font-black text-gray-600 mb-12 leading-relaxed">
              G2でアフィリエイトを始める流れは、次の4ステップです。
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
              {START_STEPS.map((step) => (
                <div key={step.no} className="p-8 bg-white neo-border neo-shadow">
                  <span className="font-black text-sm tracking-[0.3em] text-gray-400">{step.no}</span>
                  <h3 className="heading-brutal text-2xl mt-4 mb-3 italic">{step.title}</h3>
                  <p className="font-bold text-sm md:text-base text-gray-600 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 font-bold text-sm md:text-base text-gray-500 leading-relaxed">
              媒体は、ブログやサイト、Instagram、YouTube、TikTokなど、さまざまな形があります。G2はSNS広告での配信を得意としており、媒体ごとに合った案件を提案します。
            </p>
          </section>

          {/* どんな媒体で紹介できる？ */}
          <section className="mb-20 md:mb-28">
            <h2 className="heading-brutal text-3xl md:text-5xl mb-4 italic">
              どんな媒体で紹介できる？
            </h2>
            <div className="space-y-6 text-base md:text-lg font-bold text-gray-600 leading-relaxed">
              <p>
                アフィリエイトは、ブログやサイトだけでなく、InstagramやYouTube、TikTokなどのSNSでも始められます。自分の得意な形、ふだん使っている媒体から始めるのがおすすめです。
              </p>
              <p>
                G2は、Meta広告やTikTok広告など、SNS広告での配信を得意としています。媒体の種類やフォロワーの属性に合った案件を提案し、報酬や条件の交渉にも対応します。ただし、SNSで商品やサービスを紹介するときは、広告であることがわかる表記（PR表記など）が必要です。案件ごとのレギュレーションを確認して、ルールを守って配信しましょう。
              </p>
              <p>
                対応ジャンルは、金融・美容・健康・EC・通販・エンタメ・教育・アプリの6つです。案件の数ではなく、媒体に合ったものを厳選して提案します。
              </p>
            </div>
          </section>

          {/* 注意点 */}
          <section className="mb-20 md:mb-28">
            <h2 className="heading-brutal text-3xl md:text-5xl mb-12 italic">
              始める前に、知っておくこと
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              <div className="bg-white neo-border neo-shadow p-8 md:p-10">
                <h3 className="heading-brutal text-xl md:text-2xl mb-4 italic">案件ごとに条件を確認する</h3>
                <p className="font-bold text-sm md:text-base text-gray-600 leading-relaxed">
                  案件ごとに掲載条件や成果条件が決まっています。何が「成果」になるのか、承認される条件は何か、始める前に必ず確認してください。条件を満たさない成果には報酬は発生しません。
                </p>
              </div>
              <div className="bg-white neo-border neo-shadow p-8 md:p-10">
                <h3 className="heading-brutal text-xl md:text-2xl mb-4 italic">ルールを守ることが前提です</h3>
                <p className="font-bold text-sm md:text-base text-gray-600 leading-relaxed">
                  案件ごとのレギュレーションや広告主の指定条件、関連法令を守る必要があります。詳しくは<Link to="/terms" className="text-[var(--blue)] underline">利用規約</Link>をご確認ください。違反が判明した場合は、成果の承認取消やアカウント停止などの対応をすることがあります。
                </p>
              </div>
            </div>
          </section>

          {/* まとめ */}
          <section className="mb-20 md:mb-28">
            <div className="p-8 md:p-12 bg-black text-white neo-border neo-shadow">
              <h2 className="heading-brutal text-2xl md:text-4xl mb-6 italic">まとめ</h2>
              <div className="space-y-6 text-base md:text-lg font-bold leading-relaxed opacity-90">
                <p>
                  アフィリエイトは、紹介した商品やサービスが購入・申込などの「成果」につながった場合のみ、報酬が発生する仕組みです。成果が出なければ報酬は発生しませんが、紹介が成果につながれば、その分だけ報酬になります。
                </p>
                <p>
                  始めるには、まずパートナー登録（無料・審査あり）から。G2では媒体に合った案件を提案し、条件の交渉にも対応します。対応ジャンルは金融・美容・健康・EC・通販・エンタメ・教育・アプリの6つです。
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="mb-20 md:mb-28">
            <div className="p-8 md:p-12 bg-[var(--blue)] text-white neo-border neo-shadow text-center">
              <h2 className="heading-brutal text-3xl md:text-5xl mb-6 italic">
                まずは、パートナー登録から。
              </h2>
              <p className="font-bold text-base md:text-lg mb-10 leading-relaxed opacity-90">
                パートナー登録は無料です。登録後に審査があり、審査を通過した媒体に案件を提案します。
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={PARTNER_REGISTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-white text-black px-8 py-4 heading-brutal text-xl md:text-2xl italic neo-border hover:bg-black hover:text-white transition-colors"
                >
                  パートナー登録はこちら
                </a>
                <Link
                  to="/contact"
                  className="inline-block bg-black text-white px-8 py-4 heading-brutal text-xl md:text-2xl italic neo-border hover:bg-white hover:text-black transition-colors"
                >
                  広告主の方はこちら
                </Link>
              </div>
            </div>
          </section>

          {/* 関連リンク */}
          <section className="mb-8">
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
              <Link to="/column" className="font-black text-base md:text-lg underline">
                ← コラム一覧に戻る
              </Link>
              <Link to="/guide" className="font-black text-base md:text-lg underline">
                アフィリエイトのガイドを見る →
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ColumnArticle;
