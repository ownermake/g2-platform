import React from 'react';

interface CtaBannerProps {
  onAdvertiserClick: () => void;
  dark?: boolean;
  heading: string;
}

const CtaBanner: React.FC<CtaBannerProps> = ({ onAdvertiserClick, dark = false, heading }) => {
  return (
    <section className={`py-16 md:py-24 px-6 md:px-10 border-t-4 border-black overflow-hidden ${dark ? 'bg-black text-white' : 'bg-[var(--blue)] text-white'}`}>
      <div className="max-w-7xl mx-auto text-center fade-in-up">
        <h2 className="heading-brutal text-4xl md:text-6xl italic leading-tight mb-4">{heading}</h2>
        <p className="font-bold text-base md:text-lg opacity-80 leading-relaxed mb-10 max-w-2xl mx-auto">
          パートナー登録は無料（審査制）です。広告主の方は、まずお問い合わせフォームからご相談ください。
        </p>
        <div className="flex flex-col sm:flex-row gap-5 md:gap-6 justify-center">
          <a
            href="https://trident.catsys.jp/partner/register/"
            target="_blank"
            rel="noopener noreferrer"
            className="neo-button inline-block text-center bg-white text-black px-8 md:px-10 py-5 font-black uppercase tracking-tighter text-lg md:text-2xl italic hover:bg-black hover:text-white transition-colors"
          >
            パートナー登録（無料）
          </a>
          <button
            onClick={onAdvertiserClick}
            className="neo-button inline-block text-center bg-black text-white px-8 md:px-10 py-5 font-black uppercase tracking-tighter text-lg md:text-2xl italic hover:bg-[var(--blue)] transition-colors"
          >
            広告主として相談する
          </button>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;
