import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SoubaNote from "../../components/SoubaNote";

export const metadata: Metadata = {
  title: "喪服（着物）は買取できる？業者ごとの対応と落札データ",
  description: "着物の喪服を買い取るかどうかは業者で分かれます。対応を案内する業者・対象外とする業者の公式の記載と、喪服の公開オークションの落札データ（件数・平均・最高）をまとめました。",
  alternates: { canonical: "https://kimonokaitori-biyori.com/articles/mofuku/" },
  openGraph: {
    images: ["/og-default.png"],
    title: "喪服（着物）は買取できる？業者ごとの対応と落札データ",
    description: "着物の喪服を買い取るかどうかは業者で分かれます。対応を案内する業者・対象外とする業者の公式の記載と、喪服の公開オークションの落札データ（件数・平均・最高）をまとめました。",
    url: "https://kimonokaitori-biyori.com/articles/mofuku/",
    siteName: "着物の買取びより",
    type: "article",
    locale: "ja_JP",
  },
};

const faqs: { question: string; answer: string }[] = [{"q": "喪服の着物はどこでも買い取ってもらえますか？", "a": "業者によって分かれます。トレファク出張買取とたんす屋は喪服を対象外とし、おたからやは着物の喪服を含めて買取に対応すると案内しています（2026年12月6日確認）。"}, {"q": "喪服の着物はいくらで取引されていますか？", "a": "公開オークションの落札データでは、直近30日に10件、平均約2,203円、最高10,900円でした（2026年10月27日集計）。件数が少ないため平均は参考値で、買取店の査定額とは異なります。"}].map((f: { q: string; a: string }) => ({ question: f.q, answer: f.a }));

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "喪服（着物）は買取できる？業者ごとの対応と落札データ",
  description: "着物の喪服を買い取るかどうかは業者で分かれます。対応を案内する業者・対象外とする業者の公式の記載と、喪服の公開オークションの落札データ（件数・平均・最高）をまとめました。",
  datePublished: "2026-12-06",
  dateModified: "2026-12-06",
  author: { "@type": "Organization", name: "着物の買取びより 編集部", url: "https://kimonokaitori-biyori.com/author/" },
  publisher: { "@type": "Organization", name: "着物の買取びより", url: "https://kimonokaitori-biyori.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://kimonokaitori-biyori.com/articles/mofuku/" },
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
    { "@type": "ListItem", position: 3, name: "喪服の買取", item: "https://kimonokaitori-biyori.com/articles/mofuku/" },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "コラム", href: "/articles/" }, { label: "喪服の買取" }]} />

      <section className="py-12 md:py-16 section-primary-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-4">
            <span className="text-gradient">喪服（着物）の買取</span>
            <span className="block mt-2 text-lg md:text-2xl text-gray-700">業者ごとの対応と落札データ</span>
          </h1>
          <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">着物の喪服を売る前に、業者ごとの対応の違いと、公開オークションで取引された価格の水準を確認します。</p>
          <p className="mt-3 text-xs text-gray-500">最終更新：2026年12月6日</p>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="card">
            <h2 className="text-lg font-bold text-[#6b4c8a] mb-4">この記事の目次</h2>
            <nav>
              <ol className="space-y-2 text-sm">
                <li><a href="#answer" className="text-[#6b4c8a] hover:underline">1. 喪服は買取できるか</a></li>
                <li><a href="#policy" className="text-[#6b4c8a] hover:underline">2. 業者ごとの公式の記載</a></li>
                <li><a href="#price" className="text-[#6b4c8a] hover:underline">3. 喪服の落札データ</a></li>
                <li><a href="#check" className="text-[#6b4c8a] hover:underline">4. 申し込む前に確認すること</a></li>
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
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />喪服は買取できるか
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">着物の喪服は、買い取る業者と対象外とする業者に分かれます。バイセルの公式コラムも「「喪服は買取不可」とあらかじめ断っている買取業者もあります。」と書いています。申し込む前に、喪服を扱うかどうかを公式サイトで確かめるのが確実です。</p>
        </div>
      </section>

      <section id="policy" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />業者ごとの公式の記載
          </h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse text-sm">
              <thead><tr className="bg-[#6b4c8a] text-white"><th className="px-3 py-2 text-left font-semibold">業者</th><th className="px-3 py-2 text-left font-semibold">喪服の扱い（公式の記載）</th></tr></thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className="px-3 py-2 text-gray-700">おたからや</td><td className="px-3 py-2 text-gray-700">「着物の喪服を含む幅広い品目の買取に対応しています。」（家紋入りの喪服も無料査定で相談可能と案内）</td></tr>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className="px-3 py-2 text-gray-700">トレファク出張買取</td><td className="px-3 py-2 text-gray-700">「喪服はお買取対象外となりますが、黒留袖などの一部紋付は拝見いたします。」</td></tr>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className="px-3 py-2 text-gray-700">たんす屋</td><td className="px-3 py-2 text-gray-700">「ウール素材の着物・帯、黒喪服・色喪服を含む、喪の着付け関連一式は査定対象外となっております。」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mb-4 leading-relaxed">出典：<a href="https://www.otakaraya.jp/contents/brand/brand-kaitori/mourning-clothes-purchase/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">おたからや 喪服の買取</a>／<a href="https://www.trefac-shuccho.com/campaign/kimono/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">トレファク出張買取 着物</a>／<a href="https://tansuya.jp/kimono-kaitori/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">たんす屋 着物の高価買取</a>／<a href="https://buysell-kaitori.com/column/kimono-mohuku/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">バイセル 喪服着物は買取可能？</a>（いずれも2026年12月6日確認）。記載は変わることがあります。ご利用前に、公式サイトにて最新情報をご確認ください。</p>
        </div>
      </section>

      <section id="price" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />喪服の落札データ
          </h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse text-sm">
              <thead><tr className="bg-[#6b4c8a] text-white"><th className="px-3 py-2 text-left font-semibold">集計</th><th className="px-3 py-2 text-left font-semibold">件数</th><th className="px-3 py-2 text-left font-semibold">平均落札額</th><th className="px-3 py-2 text-left font-semibold">最高落札価格</th><th className="px-3 py-2 text-left font-semibold">集計日</th></tr></thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className="px-3 py-2 text-gray-700">喪服</td><td className="px-3 py-2 text-gray-700">10件（直近30日）</td><td className="px-3 py-2 text-gray-700">約2,203円</td><td className="px-3 py-2 text-gray-700">10,900円（五つ紋付の黒喪服）</td><td className="px-3 py-2 text-gray-700">2026年10月27日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">直近30日の落札は10件と少なく、平均は参考値です。最高落札価格は、まとめ売りと「色喪服にも」と書かれた色無地を除いた喪服単品です。</p>
          <p className="text-xs text-gray-500 mb-4 leading-relaxed">出典：オークファン（aucfan.com）・Yahoo!オークション落札相場。集計の詳細と除外した出品は<Link href="/articles/kimono-market-price/" className="text-[#6b4c8a] underline">種類別の落札データ</Link>に掲載しています。落札価格は公開オークションで個人や業者が支払った価格で、買取店の査定額ではありません。買取価格は一般にこれより低くなります。</p>
        </div>
      </section>

      <section id="check" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />申し込む前に確認すること
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-gray-700 mb-4">
            <li><strong>喪服を扱うか</strong>：上の表のように、対象外とする業者があります。</li>
            <li><strong>家紋</strong>：おたからやの公式コラムは、家紋入りの喪服は査定額が低くなる傾向があると書いています。紋の数による違いは<Link href="/articles/montsuki/" className="text-[#6b4c8a] underline">紋付き着物の買取相場</Link>にまとめています。</li>
            <li><strong>帯・小物も喪服用か</strong>：たんす屋は喪の着付け関連一式を対象外としています。</li>
          </ul>
        </div>
      </section>

      <section id="rest" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />売れなかった場合
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">買い取ってもらえなかった喪服の手放し方は<Link href="/articles/kimono-shobun/" className="text-[#6b4c8a] underline">着物の処分方法</Link>と<Link href="/articles/donation/" className="text-[#6b4c8a] underline">着物の寄付</Link>に掲載しています。</p>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">ほかの和装品の買取の扱いは<Link href="/articles/yukata/" className="text-[#6b4c8a] underline">浴衣の買取</Link>・<Link href="/articles/nagajuban/" className="text-[#6b4c8a] underline">長襦袢の買取</Link>にまとめています。</p>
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
            <Link href="/articles/montsuki/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">紋付き着物の買取相場</h3>
              <p className="text-xs text-gray-600">五つ紋・三つ紋・一つ紋の違いを確認します。</p>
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
