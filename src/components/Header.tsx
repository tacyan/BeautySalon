import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();

  const navItems = [
    { path: '/concept', label: 'ブランドコンセプト' },
    { path: '/menu', label: 'メニュー・商品' },
    { path: '/results', label: '実績・お客様の声' },
    { path: '/reservation', label: 'ご予約・お問い合わせ' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-[#faf9f7]/70 dark:bg-stone-900/70 backdrop-blur-md border-none flex justify-between items-center px-8 py-6 max-w-full mx-auto">
      <Link to="/" className="text-xl font-headline font-bold text-[#705a4a] dark:text-stone-100 tracking-[0.2em]">
        美の再生
      </Link>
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
      <div className="flex items-center">
        <Link
          to="/reservation"
          className="hidden md:inline-block bg-primary text-on-primary px-6 py-2.5 text-xs font-headline tracking-widest rounded-lg hover:opacity-80 transition-opacity active:opacity-70 duration-300"
        >
          ご予約・お問い合わせ
        </Link>
        <button className="md:hidden text-primary">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </header>
  );
}
