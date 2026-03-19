export default function Reservation() {
  return (
    <main className="pt-24 pb-32">
      {/* Hero Section */}
      <section className="relative min-h-[60svh] md:h-[614px] flex items-center justify-center overflow-hidden mb-16 md:mb-24 px-6 md:px-8">
        <div className="absolute inset-0 z-0">
          <img
            alt=""
            className="w-full h-full object-cover opacity-60 scale-105"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBJ2aGDIF0ZC33Tf-3Lu8t3Xif2V2g0elwTlPCVFEeIcjQo6F6srey7Lx62w_eUW-vc4lfWupgOVjt8_QyHLChDoT2tRYj1qX6xTPcjgk_KXS2VbWJwJbI27Qs0CAB9HOiCGSxh83-j96zbjIF3VvF8gKKpKeSBjIcz1yldCYlFzSo2V-Zp_DIaSkZiXvVM0gjS_jC2khpwjHDYnEyjYMLxRVK0da7ujGYgwzkpxQ_nPGDZFfEZIZM-3QHCV_3c8jqTMoHEirM2ts"
          />
        </div>
        <div className="relative z-10 text-center space-y-8">
          <h1 className="text-4xl md:text-6xl font-serif tracking-[0.2em] leading-tight text-primary">
            新しい自分への扉を、今。
          </h1>
          <p className="text-sm md:text-base tracking-widest font-light text-secondary max-w-lg mx-auto leading-relaxed">
            本来の輝きを取り戻す、至福のひとときを。<br />
            あなたに寄り添う、パーソナルな美の提案をここから。
          </p>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="max-w-4xl mx-auto px-6 md:px-8 mb-16 md:mb-32">
        <div className="text-center mb-16">
          <span className="text-xs tracking-[0.4em] text-tertiary font-medium uppercase">Reservation</span>
          <h2 className="text-3xl font-serif mt-4 text-on-surface">カウンセリング予約フォーム</h2>
          <div className="w-12 h-[1px] bg-outline-variant/30 mx-auto mt-6"></div>
        </div>
        <div className="bg-surface-container-lowest p-6 md:p-16 rounded-lg shadow-[0_4px_40px_rgba(47,51,49,0.03)] border border-outline-variant/5">
          <form className="space-y-12">
            {/* Service Selection */}
            <div className="space-y-6">
              <label className="block text-xs tracking-widest text-secondary font-semibold">ご希望のメニュー</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="relative flex items-center p-4 border border-outline-variant/20 rounded cursor-pointer hover:bg-surface-container-low transition-all">
                  <input defaultChecked className="sr-only peer" name="menu" type="radio" />
                  <span className="w-3 h-3 border border-outline rounded-full mr-3 peer-checked:bg-primary peer-checked:border-primary"></span>
                  <span className="text-sm tracking-wide text-on-surface">初回カウンセリング（60分）</span>
                </label>
                <label className="relative flex items-center p-4 border border-outline-variant/20 rounded cursor-pointer hover:bg-surface-container-low transition-all">
                  <input className="sr-only peer" name="menu" type="radio" />
                  <span className="w-3 h-3 border border-outline rounded-full mr-3 peer-checked:bg-primary peer-checked:border-primary"></span>
                  <span className="text-sm tracking-wide text-on-surface">プレミアムトータルケア</span>
                </label>
              </div>
            </div>
            {/* Input Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              <div className="space-y-2 group">
                <label className="block text-xs tracking-widest text-secondary font-semibold">お名前</label>
                <input className="w-full bg-transparent border-b border-outline-variant/30 focus:border-primary focus:ring-0 py-3 px-0 transition-colors placeholder:text-outline-variant/50 text-sm outline-none" placeholder="姓名" type="text" />
              </div>
              <div className="space-y-2 group">
                <label className="block text-xs tracking-widest text-secondary font-semibold">メールアドレス</label>
                <input className="w-full bg-transparent border-b border-outline-variant/30 focus:border-primary focus:ring-0 py-3 px-0 transition-colors placeholder:text-outline-variant/50 text-sm outline-none" placeholder="example@mail.com" type="email" />
              </div>
              <div className="space-y-2 group">
                <label className="block text-xs tracking-widest text-secondary font-semibold">希望日時</label>
                <input className="w-full bg-transparent border-b border-outline-variant/30 focus:border-primary focus:ring-0 py-3 px-0 transition-colors text-sm outline-none" type="datetime-local" />
              </div>
              <div className="space-y-2 group">
                <label className="block text-xs tracking-widest text-secondary font-semibold">電話番号</label>
                <input className="w-full bg-transparent border-b border-outline-variant/30 focus:border-primary focus:ring-0 py-3 px-0 transition-colors placeholder:text-outline-variant/50 text-sm outline-none" placeholder="000-0000-0000" type="tel" />
              </div>
            </div>
            <div className="space-y-2 group">
              <label className="block text-xs tracking-widest text-secondary font-semibold">ご質問・ご要望</label>
              <textarea className="w-full bg-transparent border-b border-outline-variant/30 focus:border-primary focus:ring-0 py-3 px-0 transition-colors placeholder:text-outline-variant/50 text-sm resize-none outline-none" placeholder="特記事項があればご記入ください" rows={4}></textarea>
            </div>
            <div className="pt-8 text-center">
              <p className="text-[10px] text-outline mb-8 tracking-widest">
                <a className="underline underline-offset-4 hover:text-primary transition-colors" href="#">プライバシーポリシー</a>をご確認のうえ、送信してください。
              </p>
              <button className="bg-primary hover:bg-primary-dim text-on-primary px-16 py-5 rounded-lg text-sm tracking-[0.2em] font-medium transition-all duration-300 shadow-sm active:scale-95" type="submit">
                この内容で予約を確定する
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto px-6 md:px-8 mb-16 md:mb-32">
        <div className="text-center mb-16">
          <span className="text-xs tracking-[0.4em] text-tertiary font-medium uppercase">Frequently Asked Questions</span>
          <h2 className="text-3xl font-serif mt-4 text-on-surface">よくあるご質問</h2>
        </div>
        <div className="space-y-0">
          <div className="border-b border-outline-variant/10 group">
            <button className="w-full flex justify-between items-center py-8 text-left group-hover:bg-surface-container-low/30 px-4 transition-colors">
              <span className="text-sm md:text-base font-serif tracking-wide text-on-surface">カウンセリングにはどのくらいの時間がかかりますか？</span>
              <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">expand_more</span>
            </button>
            <div className="px-4 pb-8 hidden group-focus-within:block">
              <p className="text-sm leading-relaxed text-secondary tracking-widest bg-surface-container-low p-6 rounded">
                初回の方はカウンセリングに約60分、施術を含めて計90分〜120分ほどお時間をいただいております。お時間に余裕を持ってお越しください。
              </p>
            </div>
          </div>
          <div className="border-b border-outline-variant/10 group">
            <button className="w-full flex justify-between items-center py-8 text-left group-hover:bg-surface-container-low/30 px-4 transition-colors">
              <span className="text-sm md:text-base font-serif tracking-wide text-on-surface">当日予約は可能でしょうか？</span>
              <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">expand_more</span>
            </button>
            <div className="px-4 pb-8 hidden group-focus-within:block">
              <p className="text-sm leading-relaxed text-secondary tracking-widest bg-surface-container-low p-6 rounded">
                空き状況により可能ですが、お電話にて直接お問い合わせいただけますとスムーズです。
              </p>
            </div>
          </div>
          <div className="border-b border-outline-variant/10 group">
            <button className="w-full flex justify-between items-center py-8 text-left group-hover:bg-surface-container-low/30 px-4 transition-colors">
              <span className="text-sm md:text-base font-serif tracking-wide text-on-surface">男性でも利用できますか？</span>
              <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">expand_more</span>
            </button>
            <div className="px-4 pb-8 hidden group-focus-within:block">
              <p className="text-sm leading-relaxed text-secondary tracking-widest bg-surface-container-low p-6 rounded">
                はい、男性のお客様も多数ご利用いただいております。完全個室での対応となりますのでご安心ください。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Access Section */}
      <section className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-12">
            <div className="space-y-4">
              <span className="text-xs tracking-[0.4em] text-tertiary font-medium uppercase">Access</span>
              <h2 className="text-3xl font-serif text-on-surface">店舗情報</h2>
            </div>
            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <span className="material-symbols-outlined text-primary mt-1">location_on</span>
                <div className="space-y-2">
                  <h3 className="font-serif text-lg">表参道本店</h3>
                  <p className="text-sm text-secondary leading-relaxed tracking-widest">
                    〒150-0001 東京都渋谷区神宮前 0-0-0<br />
                    表参道ビル 3F (表参道駅 A1出口 徒歩3分)
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <span className="material-symbols-outlined text-primary mt-1">call</span>
                <div className="space-y-2">
                  <h3 className="font-serif text-lg">お問い合わせ</h3>
                  <p className="text-sm text-secondary leading-relaxed tracking-widest">
                    03-0000-0000<br />
                    平日 11:00 - 20:00 / 土日祝 10:00 - 19:00
                  </p>
                </div>
              </div>
            </div>
            <div className="pt-8">
              <img
                alt=""
                className="w-full h-64 object-cover rounded-lg grayscale hover:grayscale-0 transition-all duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsalmXWZKiB1ZTHdkQxbpqMkXS2AtMQC5lnbU9P352iDAsZeLoygxLBoGtKggCAZZ3Iuj5Vzd7omXgplO_GaSwhGQprKDNPHbgYj_47rBdhvCL1n4gSKEvHoxLIgNXT8oCGbkEL32NrO_b_orjzf4MKJ68WcNx1KywHac1Yaf4NXtn0kLRIhAj5xEiTnawIvO4UaFufYASkBK-jUH8MsAR7LXLNm3kezBelQ_suIzbkqhutvBzqM66UHYaLNKcSSWc4eRXcb4rLx8"
              />
            </div>
          </div>
          <div className="h-[300px] md:h-[500px] w-full bg-surface-container rounded-lg overflow-hidden shadow-sm">
            <div className="w-full h-full grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
              <iframe
                allowFullScreen
                height="100%"
                loading="lazy"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.747975468374!2d139.70932027582522!3d35.664723972591684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188ca02df59539%3A0x7000000000000000!2z6KGo5Y-C6YGT!5e0!3m2!1sja!2sjp!4v1714555555555!5m2!1sja!2sjp"
                style={{ border: 0 }}
                width="100%"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
