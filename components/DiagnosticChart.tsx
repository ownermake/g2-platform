import React, { useState } from 'react';
import { Link } from 'react-router-dom';

type ResultId = 'partner' | 'partner-start' | 'advertiser' | 'guide';

interface QuestionNode {
  id: string;
  text: string;
  yes: string;
  no: string;
}

interface ResultNode {
  id: ResultId;
  title: string;
  desc: string;
}

const questions: Record<string, QuestionNode> = {
  q1: {
    id: 'q1',
    text: '商品やサービスを紹介して、収益を得たいですか？',
    yes: 'q2',
    no: 'q5',
  },
  q2: {
    id: 'q2',
    text: 'ブログ・SNS・動画など、発信できる媒体はありますか？',
    yes: 'partner',
    no: 'q3',
  },
  q3: {
    id: 'q3',
    text: 'これから媒体を始める予定はありますか？',
    yes: 'partner-start',
    no: 'guide',
  },
  q5: {
    id: 'q5',
    text: '商品やサービスを広めたい事業者ですか？',
    yes: 'q6',
    no: 'guide',
  },
  q6: {
    id: 'q6',
    text: '成果が出た分だけ費用を払う広告に興味がありますか？',
    yes: 'advertiser',
    no: 'guide',
  },
};

const results: Record<ResultId, ResultNode> = {
  partner: {
    id: 'partner',
    title: 'パートナー登録が合っています',
    desc: '発信できる媒体があるなら、まずはパートナー登録へ。登録は無料で、審査後に媒体に合った案件をご提案します。',
  },
  'partner-start': {
    id: 'partner-start',
    title: 'パートナー登録が合っています',
    desc: '媒体の準備とあわせて、パートナー登録へ。登録は無料で、審査後に媒体に合った案件をご提案します。',
  },
  advertiser: {
    id: 'advertiser',
    title: '広告主としてのご相談が合っています',
    desc: '成果が出た分だけ費用が発生する広告をご検討なら、まずお問い合わせフォームからご相談ください。',
  },
  guide: {
    id: 'guide',
    title: 'まずは「アフィリエイトとは」を読むのがおすすめです',
    desc: '仕組みをもう少し知ってから、登録するか決めたい方へ。アフィリエイトの仕組みや、報酬の流れを詳しく説明しています。',
  },
};

const DiagnosticChart: React.FC = () => {
  const [currentId, setCurrentId] = useState<string>('q1');
  const [history, setHistory] = useState<string[]>([]);

  const isResult = currentId in results;
  const question = questions[currentId];
  const result = isResult ? results[currentId as ResultId] : null;

  const goTo = (nextId: string) => {
    setHistory((prev) => [...prev, currentId]);
    setCurrentId(nextId);
  };

  const goBack = () => {
    setHistory((prev) => {
      const next = [...prev];
      const last = next.pop();
      if (last) setCurrentId(last);
      return next;
    });
  };

  const restart = () => {
    setHistory([]);
    setCurrentId('q1');
  };

  return (
    <section id="diagnostic" className="py-20 md:py-32 px-6 md:px-10 bg-[#F2F2F2] border-t-4 border-black overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 md:mb-16 fade-in-up text-center">
          <div className="mb-4 inline-block px-4 py-2 bg-black text-white text-[10px] md:text-xs font-bold tracking-[0.1em] neo-shadow uppercase">
            Find Your Path
          </div>
          <h2 className="heading-brutal text-5xl md:text-7xl leading-none italic">
            あなたに合う<span className="text-[var(--blue)]">始め方</span>
          </h2>
          <p className="mt-6 text-base md:text-lg font-bold text-gray-500 leading-relaxed max-w-2xl mx-auto">
            「はい」「いいえ」で答えるだけ。あなたに合う始め方をご案内します。
          </p>
        </div>

        <div className="bg-white neo-border neo-shadow p-6 md:p-10 fade-in-up">
          {result ? (
            <div className="text-center">
              <div className="inline-block px-4 py-2 bg-[var(--blue)] text-white font-black text-xs tracking-widest uppercase mb-6">
                診断結果
              </div>
              <h3 className="heading-brutal text-3xl md:text-5xl italic leading-tight mb-4">{result.title}</h3>
              <p className="font-bold text-sm md:text-base text-gray-500 leading-relaxed max-w-xl mx-auto mb-10">
                {result.desc}
              </p>
              {result.id === 'partner' || result.id === 'partner-start' ? (
                <a
                  href="https://trident.catsys.jp/partner/register/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-button inline-block bg-[var(--blue)] text-white px-10 py-5 font-black uppercase tracking-tighter text-lg md:text-2xl italic hover:bg-black transition-colors"
                >
                  無料でパートナー登録する
                </a>
              ) : result.id === 'advertiser' ? (
                <Link
                  to="/contact"
                  className="neo-button inline-block bg-black text-white px-10 py-5 font-black uppercase tracking-tighter text-lg md:text-2xl italic hover:bg-[var(--blue)] transition-colors"
                >
                  広告主として相談する
                </Link>
              ) : (
                <Link
                  to="/guide"
                  className="neo-button inline-block bg-black text-white px-10 py-5 font-black uppercase tracking-tighter text-lg md:text-2xl italic hover:bg-[var(--blue)] transition-colors"
                >
                  アフィリエイトとはを読む
                </Link>
              )}
              <div className="mt-8">
                <button
                  onClick={restart}
                  className="font-black text-sm md:text-base text-gray-500 underline underline-offset-4 hover:text-[var(--blue)] transition-colors"
                >
                  はじめからやり直す
                </button>
              </div>
            </div>
          ) : (
            question && (
              <div className="text-center">
                <p className="font-black text-xs md:text-sm tracking-widest text-gray-400 mb-4">
                  質問 {history.length + 1}
                </p>
                <h3 className="heading-brutal text-2xl md:text-4xl italic leading-tight mb-10 max-w-2xl mx-auto">
                  {question.text}
                </h3>
                <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center">
                  <button
                    onClick={() => goTo(question.yes)}
                    className="neo-button bg-[var(--blue)] text-white px-10 py-5 font-black uppercase tracking-tighter text-xl md:text-2xl italic hover:bg-black transition-colors"
                  >
                    はい
                  </button>
                  <button
                    onClick={() => goTo(question.no)}
                    className="neo-button bg-white text-black px-10 py-5 font-black uppercase tracking-tighter text-xl md:text-2xl italic hover:bg-black hover:text-white transition-colors"
                  >
                    いいえ
                  </button>
                </div>
                {history.length > 0 && (
                  <div className="mt-8">
                    <button
                      onClick={goBack}
                      className="font-black text-sm md:text-base text-gray-500 underline underline-offset-4 hover:text-[var(--blue)] transition-colors"
                    >
                      前の質問に戻る
                    </button>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default DiagnosticChart;
