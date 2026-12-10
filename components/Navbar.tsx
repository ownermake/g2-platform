
import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

interface NavbarProps {
  onJoinClick?: () => void;
}

const Navbar: React.FC<NavbarProps> = () => {
  const location = useLocation();
  const navItems: { label: string; to: string }[] = [
    { label: 'ホーム', to: '/' },
    { label: 'アフィリエイト', to: '/guide' },
    { label: 'コラム', to: '/column' },
    { label: 'ビジョン', to: '/vision' },
    { label: '会社概要', to: '/company' },
    { label: 'お問い合わせ', to: '/contact' },
  ];

  // 同じページのリンクを押したときはトップへスクロールする
  const scrollTopIfCurrent = (to: string) => {
    if (location.pathname === to) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  };

  return (
    <nav className="fixed top-12 md:top-16 left-0 w-full z-[60] py-2 md:py-4 px-3 md:px-12 bg-white border-b-4 border-black flex justify-between items-center gap-2 transition-all duration-300">
      {/* Logo */}
      <Link
        to="/"
        onClick={() => scrollTopIfCurrent('/')}
        className="text-xl sm:text-2xl md:text-3xl font-black italic tracking-tighter heading-brutal cursor-pointer flex items-center shrink-0"
      >
        G2<span className="text-[var(--blue)]">.</span>
      </Link>

      {/* Direct Navigation Links (One-Click Access) */}
      <div className="flex gap-2 sm:gap-4 md:gap-6 lg:gap-8 xl:gap-12 text-[10px] sm:text-[14px] md:text-[16px] font-black uppercase tracking-[0.02em] sm:tracking-[0.05em] items-center overflow-x-auto min-w-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => scrollTopIfCurrent(item.to)}
            className={({ isActive }) =>
              `whitespace-nowrap transition-all relative py-1 ${
                isActive
                  ? 'text-[var(--blue)]'
                  : 'hover:text-[var(--blue)]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {item.label}
                {isActive && (
                  <span className="absolute bottom-[-6px] md:bottom-[-10px] left-0 w-full h-[3px] md:h-[5px] bg-[var(--blue)]"></span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>

      {/* Status Dot */}
      <div className="hidden xl:flex items-center gap-3 bg-black text-white px-3 py-1.5 md:px-4 md:py-2 font-black text-[8px] md:text-xs tracking-widest italic border-2 border-black shrink-0">
        <span className="relative flex h-1.5 w-1.5 md:h-2 md:w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--blue)] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 md:h-2 md:w-2 bg-[var(--blue)]"></span>
        </span>
        <span className="hidden md:inline">SYSTEM_ACTIVE</span>
        <span className="md:hidden">ACTIVE</span>
      </div>
    </nav>
  );
};

export default Navbar;
