import { Link, useLocation } from 'react-router-dom';

export default function BottomNavBar() {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: 'home', label: 'ホーム' },
    { path: '/concept', icon: 'spa', label: 'コンセプト' },
    { path: '/menu', icon: 'auto_awesome', label: 'メニュー' },
    { path: '/reservation', icon: 'calendar_month', label: 'ご予約' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-safe pt-3 bg-[#faf9f7]/90 dark:bg-stone-900/90 backdrop-blur-lg border-t border-[#f3f4f1] dark:border-stone-800 shadow-[0_-4px_20px_rgba(47,51,49,0.04)] rounded-t-xl">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center justify-center transition-all ${
              isActive
                ? 'text-[#705a4a] dark:text-stone-100 font-bold scale-105'
                : 'text-[#655e54] dark:text-stone-400 opacity-60 hover:opacity-100'
            }`}
          >
            <span
              className="material-symbols-outlined mb-1 text-[20px]"
              style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
            >
              {item.icon}
            </span>
            <span className="font-sans text-[10px] tracking-tighter leading-relaxed">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
