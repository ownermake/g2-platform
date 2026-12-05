import React from 'react';

type Block = { type: 'p'; text: string } | { type: 'list'; items: string[] } | { type: 'email'; text: string };

const sections: { heading: string; blocks: Block[] }[] = [
  {
    heading: "1. 事業者の名称",
    blocks: [
      { type: 'p', text: "株式会社G2" }
    ]
  },
  {
    heading: "2. 個人情報の利用目的",
    blocks: [
      { type: 'p', text: "当社は、取得した個人情報を以下の目的のために利用し、目的外の利用は行いません。" },
      { type: 'list', items: [
        "本サービスのアカウント登録審査、およびパートナーの管理のため",
        "アフィリエイト成果報酬の振込手続き（金融機関への口座情報提供を含む）のため",
        "本サービスに関するご案内、お問い合わせ等への対応のため",
        "特別単価（特単）のオファーや、新着案件等のメールマガジン配信のため",
        "利用規約に違反する行為（不正アフィリエイト、スパム行為等）の監視、調査、および防止のため",
        "本サービスの改善、新機能の企画・開発のためのデータ分析のため"
      ] }
    ]
  },
  {
    heading: "3. 個人情報の第三者への提供",
    blocks: [
      { type: 'p', text: "当社は、以下の場合を除き、あらかじめ本人の同意を得ることなく、第三者に個人情報を提供することはありません。" },
      { type: 'list', items: [
        "法令に基づく場合",
        "人の生命、身体または財産の保護のために必要があり、本人の同意を得ることが困難である場合",
        "報酬の支払い業務等のため、当社が信頼できると判断した業務委託先（金融機関等）に必要な範囲で情報を提供する場合"
      ] }
    ]
  },
  {
    heading: "4. 個人情報の開示・訂正・利用停止等",
    blocks: [
      { type: 'p', text: "当社は、本人から個人情報の開示、訂正、追加、削除、利用停止等のご請求があった場合には、ご本人であることを確認させていただいた上で、法令の定めに従い速やかに対応いたします。" }
    ]
  },
  {
    heading: "5. お問い合わせ窓口",
    blocks: [
      { type: 'p', text: "本ポリシーに関するお問い合わせ、または個人情報の取り扱いに関するご相談は、下記の窓口までお願いいたします。" },
      { type: 'p', text: "【担当窓口】株式会社G2 カスタマーサポート" },
      { type: 'email', text: "info@g2-platform.com" }
    ]
  }
];

const PrivacyPage: React.FC = () => {
  return (
    <div className="pt-48 md:pt-64 pb-24 bg-[var(--bg)]">
      <section className="px-6 md:px-10 mb-20 md:mb-32 overflow-hidden">
        <div className="fade-in-up visible">
          <h1 className="heading-brutal text-6xl sm:text-8xl md:text-[10rem] lg:text-[12rem] leading-[0.8] mb-6 tracking-tighter uppercase">
            PRIVACY<span className="text-[var(--blue)]">.</span>
          </h1>
          <div className="mb-12">
            <span className="text-2xl md:text-5xl font-black italic tracking-tighter bg-black text-white px-6 py-2">
              個人情報の取り扱いについて（プライバシーポリシー）
            </span>
          </div>
          <div className="max-w-4xl border-l-8 border-black pl-8 py-4">
            <p className="text-base md:text-xl font-bold text-gray-700 leading-loose">株式会社G2（以下「当社」）は、当社が運営するアフィリエイトサービス「G2」（以下「本サービス」）において、ユーザー（アフィリエイトパートナーを含みます）の個人情報の取り扱いについて、以下のとおり公表事項を定め、個人情報保護の仕組みを構築し、適切な保護に努めます。</p>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10">
        <div className="max-w-4xl mx-auto flex flex-col gap-10">
          {sections.map((section) => (
            <article key={section.heading} className="bg-white neo-border neo-shadow p-6 md:p-10">
              <h2 className="heading-brutal text-2xl md:text-3xl mb-6 italic">{section.heading}</h2>
              <div className="flex flex-col gap-5">
                {section.blocks.map((block, i) =>
                  block.type === 'p' ? (
                    <p key={i} className="font-bold text-gray-700 leading-loose">{block.text}</p>
                  ) : block.type === 'email' ? (
                    <p key={i} className="font-bold text-gray-700 leading-loose">
                      【メールアドレス】<a href={`mailto:${block.text}`} className="text-[var(--blue)] hover:underline">{block.text}</a>
                    </p>
                  ) : (
                    <ul key={i} className="flex flex-col gap-3">
                      {block.items.map((item) => (
                        <li key={item} className="flex gap-3 font-bold text-gray-700 leading-relaxed">
                          <span className="mt-[0.55em] w-2.5 h-2.5 shrink-0 bg-[var(--blue)]"></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )
                )}
              </div>
            </article>
          ))}

          <div className="font-bold text-gray-700 leading-loose">
            <p>附則 2026年3月3日 制定・施行</p>
            <p className="mt-4">株式会社G2</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPage;
