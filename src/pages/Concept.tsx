import { Link } from 'react-router-dom';

export default function Concept() {
  return (
    <main className="pt-24 pb-32">
      {/* Hero Section */}
      <section className="relative min-h-[100svh] md:min-h-[921px] flex items-center px-6 md:px-24 mb-16 md:mb-32 overflow-hidden">
        <div className="z-10 max-w-2xl">
          <span className="block text-primary tracking-[0.4em] text-xs mb-8 font-label">CONCEPT</span>
          <h1 className="text-4xl md:text-6xl leading-[1.4] mb-12 tracking-widest font-headline">時を止めるのではなく、<br />時を味方につける美しさ。</h1>
          <p className="text-secondary leading-[2] tracking-widest max-w-lg font-body">私たちの追求するのは、一時的な変化ではなく、<br />本質的な美の再生。</p>
        </div>
        <div className="absolute right-0 top-0 w-full md:w-3/5 h-full -z-10">
          <div className="relative w-full h-full overflow-hidden">
            <img
              alt="ブランドコンセプトヒーロー画像"
              className="w-full h-full object-cover opacity-80"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQQMe2Vs0fQYv5jvGUIwAGqFXo6ypA2mLDJib2nPmtf5SNnz_K60ZIa82PlOhgK7GxTwGm9S5A6Ek4pw1pdWXnVt5oO1lXnF7UJ246QcVzo1xMwgsx1rRAwhSQlMspvGygLSeBZknNAXtW85VHU9dIy3Io1z1guxCm8Ks9HdRNGrsJPzeydT5_rOT2sfN-GTZwQToV4hFciTb33l4JXzqgqjsLqB6hNkyZOIOXhsZY5Gg7Ewdt4eXbLnmHbZ9xdHgU7bp95iiUFww"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-background/0 via-background/40 to-background"></div>
          </div>
        </div>
        {/* Decorative Vertical Text */}
        <div className="absolute right-12 bottom-12 hidden lg:block">
          <p className="writing-vertical text-outline-variant/40 tracking-[1em] text-sm font-headline">静かなる贅沢と美の再生</p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="px-6 md:px-24 mb-24 md:mb-48">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="aspect-[4/5] bg-surface-container-low overflow-hidden rounded-lg">
              <img
                alt="美しさへの哲学イメージ"
                className="w-full h-full object-cover grayscale-[20%] mix-blend-multiply opacity-90"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCi-iN0b2sAI_k7Zw3sitE7g08ZGTHxUXluV7nTJcORTwttZECaUwjYiGNhjhvQLVk_tp6JlOXZ6gY1szXpFmWNQRNaAlSjG3peF8KApYO1htdrtbFv9ZVhFmsTq_bT2LbtlxldU_eXA8ORzougXz3I1kVzJsBMuW8eB58J9lpBmNd73xzwBiAg7HwrOsqhp8oTYzlSw2UsvB09oUqUjHoV0JxCwW0di5_CdZyyng9zPECQr7T-4maBmMBXgLaORPoM3Bbpn6JUUPU"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-primary/5 rounded-full blur-3xl -z-10"></div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-2xl md:text-3xl tracking-[0.2em] mb-10 font-headline relative inline-block">
              美しさへの哲学
              <span className="absolute -bottom-4 left-0 w-12 h-[1px] bg-tertiary"></span>
            </h2>
            <div className="space-y-8 text-secondary font-body leading-[2] tracking-widest">
              <p>私たちは、美しさを「外見を整えること」だけとは捉えていません。それは、積み重ねてきた歳月を誇り、内側から溢れ出す生命力と向き合うこと。植物が季節を経てその姿を変えるように、人もまた、刻一刻と美しく変化し続けます。</p>
              <p>「美の再生」は、過剰な装飾を剥ぎ取り、本来の自分が持っている「整う力」を呼び覚ますための場所です。研ぎ澄まされた静寂の中で、あなたの肌と心に、深く静かな呼吸を取り戻します。</p>
            </div>
          </div>
        </div>
      </section>

      {/* Three Promises Section */}
      <section className="bg-surface-container-low py-16 md:py-32 px-6 md:px-24 mb-24 md:mb-48">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-3xl tracking-[0.3em] font-headline">三つのこだわり</h2>
            <p className="text-sm text-outline tracking-[0.2em] mt-4 font-label">THREE PROMISES</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {/* Promise 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full border border-primary/20 flex items-center justify-center mb-10">
                <span className="material-symbols-outlined text-primary" data-icon="spa">spa</span>
              </div>
              <h3 className="text-lg tracking-widest font-headline mb-6">厳選された素材</h3>
              <p className="text-sm leading-loose text-on-surface-variant font-body px-4">
                大地の恵みをそのままに。世界中から厳選したオーガニック成分と、最新の皮膚科学を融合させた、独自の処方のみを使用します。
              </p>
            </div>
            {/* Promise 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full border border-primary/20 flex items-center justify-center mb-10">
                <span className="material-symbols-outlined text-primary" data-icon="self_improvement">self_improvement</span>
              </div>
              <h3 className="text-lg tracking-widest font-headline mb-6">パーソナルな技術</h3>
              <p className="text-sm leading-loose text-on-surface-variant font-body px-4">
                機械的な施術は行いません。その日のあなたの呼吸、肌の僅かな変化を指先で感じ取り、最適な圧とリズムで美しさを引き出します。
              </p>
            </div>
            {/* Promise 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full border border-primary/20 flex items-center justify-center mb-10">
                <span className="material-symbols-outlined text-primary" data-icon="chair_alt">chair_alt</span>
              </div>
              <h3 className="text-lg tracking-widest font-headline mb-6">静寂に包まれる空間</h3>
              <p className="text-sm leading-loose text-on-surface-variant font-body px-4">
                外界の喧騒を忘れ、自分自身へと還る場所。光、香り、音。五感のすべてを調和させた、プライベートな癒やしの時間を提供します。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder's Message */}
      <section className="px-6 md:px-24 max-w-7xl mx-auto mb-24 md:mb-48">
        <div className="bg-surface-container-lowest p-8 md:p-24 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-5">
              <div className="aspect-[3/4] overflow-hidden rounded-lg">
                <img
                  alt="創設者のポートレート"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfyS13b9Op3zjHqvfCgRYz8UqSVl5Jv6xY60wtviV4iD9c7wBL9qckopyKJo3BjD3Sulm6TQZKikGqUeDaaRQMDMKlVSspKAq2eQpoJv8K_F8xWiZoMZwrkqrxzcfBogCKe1zLKdpVuhkhT6uJJZG4ZVlGsQJUeM3Uqqvf4nuPGQjut3snakqMRY8z8Gtk6e-TZm_pH6_TuxIZjbV7ar_cyIH7Ri5f2VQmbFwYhKyaYV5StNRiHkqd-2jyUgfElA1EralycJz0a4c"
                />
              </div>
            </div>
            <div className="lg:col-span-7 flex flex-col justify-center h-full">
              <span className="text-tertiary tracking-[0.2em] text-xs font-label mb-6">FOUNDER'S MESSAGE</span>
              <h2 className="text-2xl font-headline mb-10 tracking-widest">
                「整うこと」が、<br />日常を輝かせる。
              </h2>
              <div className="space-y-6 text-on-surface-variant leading-relaxed tracking-widest font-body text-sm md:text-base">
                <p>長年、美容の現場で多くの方と向き合ってきました。そこで気づいたのは、本当の美しさは「足す」ことではなく「整える」ことから始まるということです。</p>
                <p>日々を忙しく過ごす現代の女性たちに、ほんの少しの余白を。その余白こそが、次の自分へと踏み出す活力になると信じています。私たちのサロンが、あなたの人生という物語に、美しい一ページを加えることができれば幸いです。</p>
              </div>
              <div className="mt-12 pt-12 border-t border-outline-variant/10">
                <p className="font-headline tracking-widest text-lg">美の再生 創設者　佐藤 栞</p>
              </div>
            </div>
          </div>
          {/* Abstract Texture Pattern */}
          <div className="absolute top-0 right-0 w-64 h-64 opacity-5 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <path d="M0,50 Q25,0 50,50 T100,50" fill="none" stroke="currentColor" strokeWidth="0.5"></path>
              <path d="M0,60 Q25,10 50,60 T100,60" fill="none" stroke="currentColor" strokeWidth="0.5"></path>
            </svg>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-8 text-center mb-16">
        <div className="inline-block relative">
          <h2 className="text-xl md:text-2xl font-headline tracking-widest mb-10">至福のひとときを、あなたに。</h2>
          <Link
            className="inline-flex items-center justify-center bg-primary text-on-primary px-12 py-5 tracking-[0.2em] font-headline text-sm hover:opacity-90 transition-all rounded-lg"
            to="/reservation"
          >
            空席確認・ご予約
            <span className="material-symbols-outlined ml-4 text-xs" data-icon="chevron_right">chevron_right</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
