import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const navItems = [
    { path: '/concept', label: 'ブランドコンセプト' },
    { path: '/menu', label: 'メニュー・商品' },
    { path: '/results', label: '実績・お客様の声' },
    { path: '/reservation', label: 'ご予約・お問い合わせ' },
  ];

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-[#faf9f7]/70 dark:bg-stone-900/70 backdrop-blur-md border-none flex justify-between items-center px-8 py-6 max-w-full mx-auto">
        <Link to="/" className="text-xl font-headline font-bold text-[#705a4a] dark:text-stone-100 tracking-[0.2em] relative z-[60]">
          美の再生
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-12">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`font-headline tracking-widest text-sm transition-colors hover:text-[#705a4a] ${
                  isActive ? 'text-[#705a4a] border-b border-[#705a4a]/30 pb-1' : 'text-[#655e54]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        
        <div className="flex items-center relative z-[60]">
          <Link
            to="/reservation"
            className="hidden md:inline-block bg-primary text-on-primary px-6 py-2.5 text-xs font-headline tracking-widest rounded-lg hover:opacity-80 transition-opacity active:opacity-70 duration-300"
          >
            ご予約・お問い合わせ
          </Link>
          <button 
            className="md:hidden text-primary p-2 -mr-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "メニューを閉じる" : "メニューを開く"}
          >
            <span className="material-symbols-outlined">
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-background/95 backdrop-blur-sm z-[55] md:hidden transition-all duration-300 ease-in-out flex flex-col justify-center items-center ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <nav className="flex flex-col items-center space-y-8 w-full px-8">
          <Link 
            to="/"
            className={`font-headline tracking-widest text-lg transition-colors ${
              location.pathname === '/' ? 'text-primary' : 'text-secondary'
            }`}
          >
            ホーム
          </Link>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`font-headline tracking-widest text-lg transition-colors ${
                  isActive ? 'text-primary' : 'text-secondary'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        
        <div className="mt-16 text-center">
          <p className="font-headline text-xs tracking-widest text-outline mb-4">お問い合わせ</p>
          <p className="font-serif text-lg text-primary tracking-widest">03-0000-0000</p>
        </div>
      </div>
    </>
  );
}
