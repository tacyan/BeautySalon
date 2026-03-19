import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="pt-24 pb-20 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[100svh] md:min-h-[921px] flex items-center px-6 md:px-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Sophisticated Japanese woman with natural glowing skin in natural light"
            className="w-full h-full object-cover object-center"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCN6iDgK58gQ3rkB51MeibncB866LKchx5ghDqGF3cXSV_qE7H8eZPW9628nbiH2yPSfN3JHv6pjDzXiqjlmMqLDI-6q4ojf-BA_fe4CSCdzMnWo1qhcZi7INw34imxShoP8b9sZFAXUWCHSJQz4Ua4O_7r1GOZ8fbItGPJP8HLz1T61CpRfaTopVnmZQzEq81Bn8qoZHy9IH5rpyzsFwlhofJNyjaJ-rWjfdpsH6NDWYCrOJ7J0y3o35CTu-pZyFa5jRkvldurpq8"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/40 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-block py-1 mb-8">
            <span className="text-tertiary font-headline tracking-[0.4em] text-xs uppercase">Omotesando Tokyo</span>
          </div>
          <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl leading-tight text-on-surface mb-8 tracking-widest">
            静かな贅沢で、<br />美しさを整える
          </h1>
          <p className="font-body text-secondary text-lg leading-[2] mb-12 max-w-lg">
            表参道の静寂に佇む、大人のための隠れ家サロン。本来の美しさを引き出し、日常を一段上の心地よさへ。
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Link to="/reservation" className="bg-primary text-on-primary px-10 py-5 rounded-lg font-headline tracking-widest shadow-sm hover:opacity-90 transition-all active:scale-[0.98] text-center">
              今すぐ予約する
            </Link>
            <Link to="/reservation" className="border-b border-outline-variant py-4 px-2 text-on-surface-variant font-headline tracking-widest hover:text-primary transition-colors text-center">
              無料カウンセリング予約
            </Link>
          </div>
        </div>
        {/* Vertical Text Ornament */}
        <div className="hidden lg:block absolute right-20 top-1/2 -translate-y-1/2 writing-vertical">
          <span className="font-headline text-outline-variant/40 tracking-[1em] text-sm">REGENERATION OF BEAUTY</span>
        </div>
      </section>

      {/* Philisophy / Bento Grid Section */}
      <section className="py-16 md:py-32 px-6 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-headline text-3xl text-on-surface mb-4 tracking-widest">静寂の中での再生</h2>
          <div className="w-12 h-[1px] bg-tertiary mx-auto mb-8"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-auto md:h-[700px]">
          {/* Main Feature */}
          <div className="md:col-span-8 relative overflow-hidden group bg-surface-container-low rounded-lg">
            <img
              alt="Luxury spa treatment room"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgcUEXzQkITI0ylyHHIb8r1PL4F4rVghFJrdk2Mb4_nJMzvXxWxYtfnJXzXR_bPoppNXyewht3CBWAp1Or-AeSfwYMPUF45EhexTdHQkmprNxD3QUY905YKtZgimtBxcc-MfG25mPIqdV4rXWf0zorPGKtEy9V3q6XUP06kv3rN4WyZ8MPYjJwtJzJ7fFOEAI3cHiffTPofUTsmQRuBX8GZPYORWrY8pgM0R9kMO8DoJnXZ1m-m1MXWFdwipKrFiRmQ8pj1mALX9I"
            />
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="absolute bottom-10 left-10 text-white">
              <h3 className="font-headline text-2xl tracking-widest mb-2">五感を研ぎ澄ます空間</h3>
              <p className="font-body text-sm opacity-90">都会の喧騒を忘れ、自分と向き合う時間</p>
            </div>
          </div>
          {/* Vertical Accent */}
          <div className="md:col-span-4 grid grid-rows-2 gap-8">
            <div className="bg-secondary-container p-8 flex flex-col justify-end rounded-lg">
              <span className="material-symbols-outlined text-primary mb-4" data-icon="auto_awesome">auto_awesome</span>
              <h3 className="font-headline text-xl text-on-secondary-container mb-4 tracking-widest">至高の技術</h3>
              <p className="font-body text-sm text-on-secondary-container leading-relaxed">厳選された素材と、磨き抜かれた技術が織りなす極上のトリートメント。</p>
            </div>
            <div className="relative overflow-hidden group rounded-lg">
              <img
                alt="Premium skincare products"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDokKnChEDr_PeGA0wiAfpuN6J3h7dsh6342Uy_aRCwbkoAFaRysjrw3xPen4rTGFlVyDjVJL_Uf8UNUDO-kP71w5zhCM8m2jztkhtSQmKOzNbTSNmGmqGHbpSbmiH39pxIiFXG6__CigiOB21WAa-aYc_X5ZCJxadmuBsj3DGpv2FaLdZiCrhkwlVbPTnOf0c3u_A8KueHAXOtmoeEcqGLx1qbNQgLSfBk6eNMyczn8aZ-9LbFKVWekxb9GtYZt7J9wXkeovqqONY"
              />
              <div className="absolute inset-0 bg-primary-dim/20 backdrop-blur-[2px]"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Link to="/menu" className="bg-white/80 backdrop-blur-md text-primary px-6 py-3 rounded-lg font-headline text-sm tracking-widest">
                  商品ラインナップを見る
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services / Layered Layout */}
      <section className="bg-surface-container-low py-16 md:py-32 px-6 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-32">
          <div className="relative w-full md:w-1/2">
            <div className="absolute -top-10 -left-10 w-64 h-80 bg-surface-container-highest z-0"></div>
            <img
              alt="Facial treatment"
              className="relative z-10 w-full aspect-[3/4] object-cover rounded-lg"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbXVm2lbOSBA1EWw7bIHasjvkfIXsENmX1Kl2VKMRy-XQ-kbhnjd-Ox-ddF-ZW_CzWMgI0oLnzeK0fVaxjcMtenjtLao6LYD53oODOW2hROZOKXkQoBMexYoPsPIfJ_m8wJEzyIyZqM6mUukhM3Op8KwQlm8u7v3Nuw6H-uxf83EWMK8Y37XufhOSN2cud-iczkytod2_ZCijJ6JbgrIBLsmP37uBYRkMV38SL8FHGtVs0cAWFm_uE2SJTRL3plccnwfOZBfyBVpM"
            />
          </div>
          <div className="w-full md:w-1/2">
            <h2 className="font-headline text-4xl text-on-surface mb-10 tracking-[0.2em] leading-relaxed">
              本来の輝きを<br />取り戻すメニュー
            </h2>
            <div className="space-y-12">
              <Link to="/menu" className="group cursor-pointer block">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-headline text-lg text-primary tracking-widest">フェイシャルケア</span>
                  <span className="material-symbols-outlined text-outline-variant group-hover:translate-x-2 transition-transform" data-icon="arrow_forward">arrow_forward</span>
                </div>
                <p className="font-body text-secondary text-sm leading-relaxed pb-6 border-b border-outline-variant/20">
                  肌の深層部へ働きかけ、内側から発光するような透明感を実現します。
                </p>
              </Link>
              <Link to="/menu" className="group cursor-pointer block">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-headline text-lg text-primary tracking-widest">ボディリカバリー</span>
                  <span className="material-symbols-outlined text-outline-variant group-hover:translate-x-2 transition-transform" data-icon="arrow_forward">arrow_forward</span>
                </div>
                <p className="font-body text-secondary text-sm leading-relaxed pb-6 border-b border-outline-variant/20">
                  蓄積された疲労を解き放ち、全身の巡りを整えるオールハンドの施術。
                </p>
              </Link>
              <Link to="/menu" className="group cursor-pointer block">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-headline text-lg text-primary tracking-widest">ヘッドスパ</span>
                  <span className="material-symbols-outlined text-outline-variant group-hover:translate-x-2 transition-transform" data-icon="arrow_forward">arrow_forward</span>
                </div>
                <p className="font-body text-secondary text-sm leading-relaxed">
                  深いリラクゼーションとともに、表情筋までもリフトアップさせます。
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-32 px-6 md:px-8">
        <div className="max-w-4xl mx-auto bg-surface p-8 md:p-24 border border-outline-variant/10 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <span className="material-symbols-outlined text-[120px]" data-icon="spa">spa</span>
          </div>
          <h2 className="font-headline text-3xl text-on-surface mb-8 tracking-widest leading-loose">
            日常から離れ、<br />心と体を整えるひとときを。
          </h2>
          <p className="font-body text-secondary mb-12">
            まずは無料カウンセリングで、あなただけのプランをご提案いたします。
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/reservation" className="bg-primary text-on-primary px-12 py-5 rounded-lg font-headline tracking-widest hover:opacity-90 transition-all text-center">
              今すぐ予約する
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
