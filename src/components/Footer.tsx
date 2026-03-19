import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full py-16 pb-28 md:pb-16 px-6 md:px-8 bg-[#f3f4f1] dark:bg-stone-950 border-t border-[#afb3b0]/10 flex flex-col items-center text-center space-y-8 font-serif text-xs tracking-widest leading-loose text-[#655e54]">
      <div className="text-lg font-headline mb-4 text-[#705a4a] dark:text-stone-200 tracking-[0.2em]">美の再生</div>
      <div className="flex flex-wrap justify-center gap-8 md:gap-12">
        <Link to="#" className="font-headline text-xs tracking-widest leading-loose text-[#655e54] hover:text-[#745c00] transition-colors">利用規約</Link>
        <Link to="#" className="font-headline text-xs tracking-widest leading-loose text-[#655e54] hover:text-[#745c00] transition-colors">プライバシーポリシー</Link>
        <Link to="#" className="font-headline text-xs tracking-widest leading-loose text-[#655e54] hover:text-[#745c00] transition-colors">特定商取引法に基づく表記</Link>
        <Link to="/reservation" className="font-headline text-xs tracking-widest leading-loose text-[#655e54] hover:text-[#745c00] transition-colors">お問い合わせ</Link>
      </div>
      <div className="pt-8 opacity-60 font-headline text-xs tracking-widest leading-loose text-[#655e54] dark:text-stone-400 mt-8">
        © 2024 美の再生 All Rights Reserved.
      </div>
    </footer>
  );
}
