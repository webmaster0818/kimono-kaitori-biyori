import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SoubaNote from "../../components/SoubaNote";

export const metadata: Metadata = {
  title: "浴衣は買取できる？業者の公式の案内と落札データ",
  description: "浴衣を買い取るかどうかは業者や時期で変わります。オフハウス・たんす屋・ザ・ゴールドの公式の記載と、浴衣（女性）の公開オークションの落札データをまとめました。",
  alternates: { canonical: "https://kimonokaitori-biyori.com/articles/yukata/" },
  openGraph: {
    images: ["/og-default.png"],
    title: "浴衣は買取できる？業者の公式の案内と落札データ",
    description: "浴衣を買い取るかどうかは業者や時期で変わります。オフハウス・たんす屋・ザ・ゴールドの公式の記載と、浴衣（女性）の公開オークションの落札データをまとめました。",
    url: "https://kimonokaitori-biyori.com/articles/yukata/",
    siteName: "着物の買取びより",
    type: "article",
    locale: "ja_JP",
  },
};

const faqs: { question: string; answer: string }[] = [{"q": "浴衣は買い取ってもらえますか？", "a": "オフハウスやたんす屋は浴衣を対象に含めています。ザ・ゴールドは、日常的な浴衣は値段が付きづらく買取できない場合もあると案内しています（2026年12月6日確認）。"}, {"q": "浴衣はいくらで取引されていますか？", "a": "「浴衣 女性」の公開オークションの落札は直近30日に88件、平均約2,211円、最高52,800円でした（2026年10月30日集計）。買取店の査定額とは異なります。"}].map((f: { q: string; a: string }) => ({ question: f.q, answer: f.a }));

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "浴衣は買取できる？業者の公式の案内と落札データ",
  description: "浴衣を買い取るかどうかは業者や時期で変わります。オフハウス・たんす屋・ザ・ゴールドの公式の記載と、浴衣（女性）の公開オークションの落札データをまとめました。",
  datePublished: "2026-12-06",
  dateModified: "2026-12-06",
  author: { "@type": "Organization", name: "着物の買取びより 編集部", url: "https://kimonokaitori-biyori.com/author/" },
  publisher: { "@type": "Organization", name: "着物の買取びより", url: "https://kimonokaitori-biyori.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://kimonokaitori-biyori.com/articles/yukata/" },
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://kimonokaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "コラム", item: "https://kimonokaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "浴衣の買取", item: "https://kimonokaitori-biyori.com/articles/yukata/" },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "コラム", href: "/articles/" }, { label: "浴衣の買取" }]} />

      <section className="py-12 md:py-16 section-primary-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-4">
            <span className="text-gradient">浴衣の買取</span>
            <span className="block mt-2 text-lg md:text-2xl text-gray-700">業者の公式の案内と落札データ</span>
          </h1>
          <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">浴衣を売る前に、買取の対象になるか、どのくらいの価格で取引されているかを確認します。</p>
          <p className="mt-3 text-xs text-gray-500">最終更新：2026年12月6日</p>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="card">
            <h2 className="text-lg font-bold text-[#6b4c8a] mb-4">この記事の目次</h2>
            <nav>
              <ol className="space-y-2 text-sm">
                <li><a href="#answer" className="text-[#6b4c8a] hover:underline">1. 浴衣は買取できるか</a></li>
                <li><a href="#policy" className="text-[#6b4c8a] hover:underline">2. 業者ごとの公式の記載</a></li>
                <li><a href="#price" className="text-[#6b4c8a] hover:underline">3. 浴衣の落札データ</a></li>
                <li><a href="#season" className="text-[#6b4c8a] hover:underline">4. 時期と一緒に出すもの</a></li>
                <li><a href="#rest" className="text-[#6b4c8a] hover:underline">5. 売れなかった場合</a></li>
                <li><a href="#faq" className="text-[#6b4c8a] hover:underline">6. よくある質問</a></li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      <section id="answer" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />浴衣は買取できるか
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">浴衣は買取の対象にする業者がありますが、値段が付かない場合もあります。ザ・ゴールドの公式コラムは「日常的な浴衣は買取査定金額が付きづらく、お買取りできない場合もあります」と書いています。</p>
        </div>
      </section>

      <section id="policy" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />業者ごとの公式の記載
          </h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse text-sm">
              <thead><tr className="bg-[#6b4c8a] text-white"><th className="px-3 py-2 text-left font-semibold">業者</th><th className="px-3 py-2 text-left font-semibold">浴衣の扱い（公式の記載）</th></tr></thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className="px-3 py-2 text-gray-700">オフハウス（ハードオフグループ）</td><td className="px-3 py-2 text-gray-700">和服の取扱例に「浴衣」を挙げています（店頭買取）。</td></tr>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className="px-3 py-2 text-gray-700">たんす屋</td><td className="px-3 py-2 text-gray-700">「小物（帯締・帯揚）、長襦袢、浴衣もまとめてお買取りいたします。」</td></tr>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className="px-3 py-2 text-gray-700">ザ・ゴールド</td><td className="px-3 py-2 text-gray-700">日常的な浴衣は値段が付きづらく買取できない場合もあり、生地・産地・作家によっては高額になる場合もあると案内しています。</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mb-4 leading-relaxed">出典：<a href="https://www.hardoff.co.jp/shop/item/313/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">ハードオフグループ 和服・和装小物</a>／<a href="https://tansuya.jp/kimono-kaitori/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">たんす屋 着物の高価買取</a>／<a href="https://www.the-gold.jp/item/kimono/columns/9.html" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">ザ・ゴールド 浴衣や夏着物の買取価格の相場</a>（いずれも2026年12月6日確認）。ご利用前に、公式サイトにて最新情報をご確認ください。</p>
        </div>
      </section>

      <section id="price" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />浴衣の落札データ
          </h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse text-sm">
              <thead><tr className="bg-[#6b4c8a] text-white"><th className="px-3 py-2 text-left font-semibold">集計</th><th className="px-3 py-2 text-left font-semibold">件数</th><th className="px-3 py-2 text-left font-semibold">平均落札額</th><th className="px-3 py-2 text-left font-semibold">最高落札価格</th><th className="px-3 py-2 text-left font-semibold">集計日</th></tr></thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className="px-3 py-2 text-gray-700">浴衣（女性）</td><td className="px-3 py-2 text-gray-700">88件（直近30日）</td><td className="px-3 py-2 text-gray-700">約2,211円</td><td className="px-3 py-2 text-gray-700">52,800円（撫松庵の女性用浴衣・東レのセオアルファ素材・新品）</td><td className="px-3 py-2 text-gray-700">2026年10月30日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">「浴衣 女性」で集計しました。最高落札価格は、絵画・反物・まとめ売り・浴衣帯や草履の出品を除いた仕立て上がりの浴衣単品です。</p>
          <p className="text-xs text-gray-500 mb-4 leading-relaxed">出典：オークファン（aucfan.com）・Yahoo!オークション落札相場。集計の詳細と除外した出品は<Link href="/articles/kimono-market-price/" className="text-[#6b4c8a] underline">種類別の落札データ</Link>に掲載しています。落札価格は公開オークションで個人や業者が支払った価格で、買取店の査定額ではありません。買取価格は一般にこれより低くなります。</p>
        </div>
      </section>

      <section id="season" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />時期と一緒に出すもの
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-gray-700 mb-4">
            <li><strong>時期</strong>：ザ・ゴールドの公式コラムは、リサイクルショップでは浴衣を夏限定商品として扱うことが多く、シーズンオフには買取を行っていないこともあると書いています。</li>
            <li><strong>帯・小物</strong>：同じコラムは、浴衣に合わせた帯や帯締めは一緒に査定に出すよう勧めています。</li>
            <li><strong>絽・紗・麻の夏着物</strong>：浴衣と分けて<Link href="/articles/summer-kimono/" className="text-[#6b4c8a] underline">夏着物の買取相場</Link>にまとめています。</li>
          </ul>
        </div>
      </section>

      <section id="rest" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />売れなかった場合
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">値段が付かなかった浴衣は、<Link href="/articles/flea-vs-dealer/" className="text-[#6b4c8a] underline">フリマと買取業者の比較</Link>や<Link href="/articles/kimono-shobun/" className="text-[#6b4c8a] underline">着物の処分方法</Link>もご覧ください。</p>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">ほかの和装品の買取の扱いは<Link href="/articles/mofuku/" className="text-[#6b4c8a] underline">喪服の買取</Link>・<Link href="/articles/nagajuban/" className="text-[#6b4c8a] underline">長襦袢の買取</Link>にまとめています。</p>
        </div>
      </section>

      <section id="faq" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6">よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details key={index} className="bg-white border border-[#e8ddd0] rounded-xl overflow-hidden">
                <summary className="px-5 py-4 cursor-pointer font-semibold text-sm md:text-base">Q. {faq.question}</summary>
                <div className="px-5 pb-4 text-sm leading-relaxed text-gray-700 border-t border-[#e8ddd0] pt-4">A. {faq.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6">関連ページ</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Link href="/articles/summer-kimono/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">夏着物の買取相場</h3>
              <p className="text-xs text-gray-600">絽・紗・麻の着物の売り時を確認します。</p>
            </Link>
            <Link href="/articles/recycle-shop/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">リサイクルショップでの着物買取</h3>
              <p className="text-xs text-gray-600">4社の公式条件を比較します。</p>
            </Link>
            <Link href="/articles/kimono-market-price/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">種類別の落札データ</h3>
              <p className="text-xs text-gray-600">着物の種類ごとの件数・平均・最高を一覧にしています。</p>
            </Link>
          </div>
        </div>
      </section>

      <SoubaNote />
    </>
  );
}
