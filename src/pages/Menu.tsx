import { Link } from 'react-router-dom';

export default function Menu() {
  return (
    <main className="pt-24 pb-32">
      {/* Hero Section */}
      <section className="relative min-h-[100svh] md:h-[819px] flex items-center justify-center overflow-hidden px-6 md:px-8">
        <div className="absolute inset-0 z-0">
          <img
            alt="Serene treatment room with natural light"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAX2mRzWNfmJ_fxhFinvpA2Mh4w8CIeIwmOEL1uRbxr-Bx1jbYGcsFv8u7xbVAS0xITVJd8fBiwgnonZp6YSrszJJXMFNsX9JG63ra736qWG7Ck2Pt51NL6O7UjA9WLxNRMzm6E79HqAIsAZzawm9GkdTfLjC3TYUNfzPhTktToAVIja0Sos5ExzekIGcN0JAG9EvuKeUxjhQgsYGe9KYS_C1TsX806mvMmNXVU4WXYFUaO8EA8O16D3CUlXfdARn9a2BHP7XUgrM"
          />
          <div className="absolute inset-0 bg-on-surface/5"></div>
        </div>
        <div className="relative z-10 text-center space-y-8">
          <h1 className="font-headline text-4xl md:text-6xl text-on-surface leading-tight tracking-[0.15em]">
            肌に、心に、<br className="md:hidden" />至極の休息を。
          </h1>
          <p className="font-serif text-secondary tracking-[0.2em] text-sm md:text-base">
            THE ART OF REJUVENATION
          </p>
        </div>
        <div className="absolute bottom-12 right-12 hidden md:block">
          <div className="writing-vertical font-serif text-secondary/60 text-xs tracking-[0.5em]">
            SCROLL TO DISCOVER
          </div>
        </div>
      </section>

      {/* Treatment Menu */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 space-y-4 md:space-y-0">
          <div>
            <span className="font-serif text-tertiary tracking-widest text-xs block mb-4 uppercase">Treatments</span>
            <h2 className="font-headline text-3xl text-on-surface tracking-widest">至福の施術メニュー</h2>
          </div>
          <p className="text-secondary max-w-md leading-relaxed font-serif text-sm">
            熟練のセラピストが、お客様一人ひとりのコンディションに合わせた特別な手技で、心身の調和を取り戻します。
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Treatment Card 1 */}
          <div className="group relative space-y-6">
            <div className="aspect-[4/5] overflow-hidden rounded-lg">
              <img
                alt="Facial treatment close up"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdB-L2PC5Q7yt7uV9w_bmTgYejP-2Qw3L_SInaJu46M349ZYuAHUK2LnKgkQE7xwezNeEa9P5uOKCphN6LOKA346chPKTX69SLsB35372DO0Lno4RzssWFY9BSoZ67UsBfmJeyboud08OqYPJjJIVQYtqav0ubAejhc5XP9DCSHHQ-T9waF2ja31l-KwTCL32TRfMC_7CHfcejEThMx4cRMH8v1awiiVSGWT-3PYOFuUJZ4o5nreQFmuJk55TNe6ET2X_Tcgw9B44"
              />
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-baseline border-b border-outline-variant/20 pb-2">
                <h3 className="font-headline text-xl text-primary">再生フェイシャル</h3>
                <span className="font-serif text-secondary text-sm">90 min / ¥28,000</span>
              </div>
              <p className="text-sm text-secondary leading-loose">
                肌本来の再生力を呼び覚ます、独自のトリートメント。厳選された幹細胞成分と高浸透技術で、内側から押し返すようなハリと輝きを与えます。
              </p>
              <button className="text-xs font-serif tracking-widest border-b border-outline-variant pb-1 text-secondary hover:text-primary transition-colors">DETAILS VIEW</button>
            </div>
          </div>
          {/* Treatment Card 2 */}
          <div className="group relative space-y-6 md:mt-24">
            <div className="aspect-[4/5] overflow-hidden rounded-lg">
              <img
                alt="Body care treatment"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD99xCq_Dc3oK3Y4c83uc5tCxGTmo1xl1d7I4UMTdtMyxBI2KBdZWClfdW_vYjDZhJWwaTiMzTSi68LXgB3gDQs9HKAhrGmbdAMKBRv2XL0tsCubxRBpZMynVoEtNMwzSrPZKE2vp1BNkuKB2dK23TiEKb-t2IeBW2X3-4ca-xUgBqlcL6bXR_6ngJcPF75LH3LzTCgT6sgqih4Atay3TO51Bk3B-0JOlSSWf3xrvp39jaflIFfBN0UqxvOgMD3_wcfw6tInntz3_Q"
              />
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-baseline border-b border-outline-variant/20 pb-2">
                <h3 className="font-headline text-xl text-primary">深層ボディケア</h3>
                <span className="font-serif text-secondary text-sm">120 min / ¥35,000</span>
              </div>
              <p className="text-sm text-secondary leading-loose">
                リンパの滞りを整え、深部の筋肉を解きほぐします。静寂の中で行われるマッサージは、究極のリラクゼーションとデトックスを同時にもたらします。
              </p>
              <button className="text-xs font-serif tracking-widest border-b border-outline-variant pb-1 text-secondary hover:text-primary transition-colors">DETAILS VIEW</button>
            </div>
          </div>
        </div>
      </section>

      {/* Skincare Lineup */}
      <section className="bg-surface-container-low py-16 md:py-32 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <span className="font-serif text-tertiary tracking-widest text-xs block mb-4 uppercase">Products</span>
            <h2 className="font-headline text-3xl text-on-surface tracking-widest mb-6">至高のスキンケアライン</h2>
            <div className="w-12 h-[1px] bg-primary mx-auto"></div>
          </div>
          {/* Bento Grid Products */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:h-[900px]">
            {/* Featured Product */}
            <div className="md:col-span-7 bg-surface p-12 flex flex-col justify-between rounded-lg">
              <div className="space-y-6">
                <span className="text-xs font-serif tracking-[0.3em] text-secondary/60">ESSENCE NO.1</span>
                <h3 className="font-headline text-2xl text-primary">リバイタライジング・エッセンス</h3>
                <p className="text-sm text-secondary leading-loose max-w-sm">
                  一滴に凝縮された生命の雫。肌の基盤を整え、時の流れを忘れさせる至福の浸透感。
                </p>
                <div className="font-serif text-on-surface-variant">30ml / ¥19,800 (tax incl.)</div>
              </div>
              <div className="mt-8 flex justify-center">
                <img
                  alt="Minimalistic skincare serum bottle"
                  className="w-3/4 object-contain"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfwdFt9ozv_X56IP_aBnXQLrqRkBm1Q-RPC6DPRe6_pOMIlyoRWEbA-sbMwE7xjplR3fZDdbz_0mtzqLNZXvgtf-Rd798FfNR2Dxi-Rw6FdeTv1yFqwV1bt1vsBWQnV89JzHzqSZSPp5Y_MzN5yR1RBCS_LWyeVXiH65l8W35meyNu-Mrkf2QIDqHpezcwe61AmjQcvB9928OsO1FR9TEedUYqodwQuy0ABWyDCU2MvgP68p6oTH9-EdbgknR4QgdZF8AzMEFkgPo"
                />
              </div>
            </div>
            <div className="md:col-span-5 grid grid-rows-2 gap-6">
              {/* Product 2 */}
              <div className="bg-surface p-8 rounded-lg flex gap-6">
                <div className="w-1/3 overflow-hidden rounded">
                  <img
                    alt="Facial cream jar"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0hm38ltoNxlxLWGbT5Nny0BTh4I0aZELHpAWjvhEt_EWO1-xxAaLWnA_AiyK796QXwyMt6kEI_Hy4o98vC-TaXofBQFTv2epQ8tYvsh6UvOXQ1hYbV-xCltpPVXk-tFST5yMmjyQMnLTvDWW6BxHRZoK1EgWK0RhVNaJ5YcGsVfw4wpDnBO-pKCxXzgFW8miDTql38ZS1vwFIFpt6fuujtlFP51Ymq6k3GRKF3XlcbBY--DI9Kx9tvTeC8G8YFiPopOcfnu_Bx8E"
                  />
                </div>
                <div className="w-2/3 flex flex-col justify-center space-y-4">
                  <h4 className="font-headline text-lg text-primary">ナイト・リカバリークリーム</h4>
                  <p className="text-xs text-secondary leading-relaxed">
                    眠っている間に肌を包み込み、翌朝の密度を変える高機能クリーム。
                  </p>
                  <div className="font-serif text-sm">50g / ¥15,400</div>
                </div>
              </div>
              {/* Product 3 */}
              <div className="bg-surface p-8 rounded-lg flex gap-6">
                <div className="w-1/3 overflow-hidden rounded">
                  <img
                    alt="Cleansing oil"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3OEJDfojkO33ueJb1EyynO3SAa80opcMz7v5-75tPW4sAGL2nTYFQRQB-b4HPJ5AkMuj4i3WC3GCQ_TY9XIF0DQYdEItJLAElTG_-H6G_P9G1vfIEyg6DWzyU4VbCtOZTxNI02IDpZLPJNK7hy61anF_YM8D2bAX0f1z9xflPpef9bqJgvXb5uDeCJGOVZ32xqD32b0qAsPlP-ZDF1defIdSLkjI7AwnK4Oh4kMQgeszlFKZvC4uxyea7ekswZ52XHx2dmKTk_5Q"
                  />
                </div>
                <div className="w-2/3 flex flex-col justify-center space-y-4">
                  <h4 className="font-headline text-lg text-primary">バランシング・クレンジング</h4>
                  <p className="text-xs text-secondary leading-relaxed">
                    摩擦を抑え、汚れだけを浮かせる。洗い流した瞬間、潤いのヴェールを感じます。
                  </p>
                  <div className="font-serif text-sm">150ml / ¥8,800</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ingredients/Technology */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-32 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
        <div className="order-2 md:order-1 space-y-12">
          <div className="space-y-4">
            <span className="font-serif text-tertiary tracking-widest text-xs uppercase">The Technology</span>
            <h2 className="font-headline text-3xl text-on-surface leading-snug">
              科学と自然が、<br />静かに共鳴する。
            </h2>
          </div>
          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <span className="text-primary-dim font-serif text-2xl pt-1">01</span>
              <div className="space-y-2">
                <h4 className="font-bold text-on-surface">ヒト幹細胞順化培養液</h4>
                <p className="text-sm text-secondary leading-relaxed">
                  厳選されたドナーから抽出された、高純度のエイジングケア成分。肌細胞の活性化を強力にサポートします。
                </p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <span className="text-primary-dim font-serif text-2xl pt-1">02</span>
              <div className="space-y-2">
                <h4 className="font-bold text-on-surface">ナノリポソームカプセル</h4>
                <p className="text-sm text-secondary leading-relaxed">
                  有効成分を肌の深部まで届ける、独自のデリバリーシステムを採用。持続的な潤いを実現します。
                </p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <span className="text-primary-dim font-serif text-2xl pt-1">03</span>
              <div className="space-y-2">
                <h4 className="font-bold text-on-surface">ボタニカル・プレシャスオイル</h4>
                <p className="text-sm text-secondary leading-relaxed">
                  世界中から集められた希少な植物オイル。肌を柔らかく整え、五感を癒す香りで満たします。
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="order-1 md:order-2">
          <div className="relative">
            <img
              alt="Science and beauty concept"
              className="rounded-lg shadow-2xl"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgftY_i-pB5rtkL92J6tAB7B5lnF51sSLYiXDMRC7FUHRXjUnm423vtgO5wyRqvwZ7HGlNj2cVfnQWAHFjSd3Wt5E1kLSaUeDxUs2oN1fv57NSEzn8X1KOfWnawHywNm905oG_BctvL4M5VFuxVo3etDMls4uzbIdTDWQAjciXtLyXQ8whzpPK44p8EOxDF3_cVefNmEdnmDTbLZD0Qjea0JROKkKJu_QYgxfvZuP72Yy0NxD4gPfB-19WJBqH_RRx5xr-6kYoZCw"
            />
            <div className="absolute -bottom-8 -left-8 bg-surface-container-highest p-8 max-w-[240px] hidden md:block">
              <p className="text-xs italic font-serif leading-loose text-primary-dim">
                「私たちは、目に見える美しさだけでなく、その奥に潜む健やかさを追求しています。」
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Global CTA */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 mb-16 md:mb-32">
        <div className="bg-primary text-on-primary py-16 md:py-24 px-6 md:px-8 text-center space-y-12 rounded-lg">
          <h2 className="font-headline text-3xl md:text-4xl tracking-[0.2em]">あなたの美しさを、再定義する。</h2>
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <Link
              to="/reservation"
              className="inline-flex items-center justify-center border border-on-primary/30 px-10 py-4 font-serif tracking-widest hover:bg-on-primary hover:text-primary transition-all duration-300"
            >
              施術メニューを予約する
            </Link>
            <Link
              to="#"
              className="inline-flex items-center justify-center border border-on-primary/30 px-10 py-4 font-serif tracking-widest hover:bg-on-primary hover:text-primary transition-all duration-300"
            >
              オンラインショップで購入
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
