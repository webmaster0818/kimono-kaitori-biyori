import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SoubaNote from "../../components/SoubaNote";

export const metadata: Metadata = {
  title: "袴は買取できる？業者の公式の案内と落札データ",
  description: "袴を買い取るかどうかは業者で違います。バイセル・買取福ちゃんの公式の記載と、卒業式用の女性の袴の公開オークションの落札データをまとめました。",
  alternates: { canonical: "https://kimonokaitori-biyori.com/articles/hakama/" },
  openGraph: {
    images: ["/og-default.png"],
    title: "袴は買取できる？業者の公式の案内と落札データ",
    description: "袴を買い取るかどうかは業者で違います。バイセル・買取福ちゃんの公式の記載と、卒業式用の女性の袴の公開オークションの落札データをまとめました。",
    url: "https://kimonokaitori-biyori.com/articles/hakama/",
    siteName: "着物の買取びより",
    type: "article",
    locale: "ja_JP",
  },
};

const faqs: { question: string; answer: string }[] = [{"q": "袴は買い取ってもらえますか？", "a": "業者によって違います。バイセルは袴の買取が難しい場合があると案内し、買取福ちゃんも化学繊維の袴や状態によっては買取が難しいと書いています（2026年12月15日確認）。"}, {"q": "袴はいくらで取引されていますか？", "a": "「袴 卒業式 女性」の公開オークションの落札は直近30日に93件、平均約2,776円、最高15,400円でした（2026年10月31日集計）。買取店の査定額とは異なります。"}].map((f: { q: string; a: string }) => ({ question: f.q, answer: f.a }));

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "袴は買取できる？業者の公式の案内と落札データ",
  description: "袴を買い取るかどうかは業者で違います。バイセル・買取福ちゃんの公式の記載と、卒業式用の女性の袴の公開オークションの落札データをまとめました。",
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  author: { "@type": "Organization", name: "着物の買取びより 編集部", url: "https://kimonokaitori-biyori.com/author/" },
  publisher: { "@type": "Organization", name: "着物の買取びより", url: "https://kimonokaitori-biyori.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://kimonokaitori-biyori.com/articles/hakama/" },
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
    { "@type": "ListItem", position: 3, name: "袴の買取", item: "https://kimonokaitori-biyori.com/articles/hakama/" },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "コラム", href: "/articles/" }, { label: "袴の買取" }]} />

      <section className="py-12 md:py-16 section-primary-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-4">
            <span className="text-gradient">袴の買取</span>
            <span className="block mt-2 text-lg md:text-2xl text-gray-700">業者の公式の案内と落札データ</span>
          </h1>
          <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">卒業式などで着た袴を売る前に、買取の対象になるか、どのくらいの価格で取引されているかを確認します。</p>
          <p className="mt-3 text-xs text-gray-500">最終更新：2026年12月15日</p>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="card">
            <h2 className="text-lg font-bold text-[#6b4c8a] mb-4">この記事の目次</h2>
            <nav>
              <ol className="space-y-2 text-sm">
                <li><a href="#answer" className="text-[#6b4c8a] hover:underline">1. 袴は買取できるか</a></li>
                <li><a href="#policy" className="text-[#6b4c8a] hover:underline">2. 業者ごとの公式の記載</a></li>
                <li><a href="#price" className="text-[#6b4c8a] hover:underline">3. 袴の落札データ</a></li>
                <li><a href="#check" className="text-[#6b4c8a] hover:underline">4. 査定に出す前に確認すること</a></li>
                <li><a href="#rest" className="text-[#6b4c8a] hover:underline">5. 男性の紋付袴・子どもの袴</a></li>
                <li><a href="#faq" className="text-[#6b4c8a] hover:underline">6. よくある質問</a></li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      <section id="answer" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />袴は買取できるか
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">袴を買い取るかどうかは業者によって違います。買取福ちゃんの公式コラムは「袴の買取は、業者によって対応が変わるのが現状」と書き、バイセルも「バイセルでは袴の買取が難しい場合がございます」と案内しています。</p>
        </div>
      </section>

      <section id="policy" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />業者ごとの公式の記載
          </h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse text-sm">
              <thead><tr className="bg-[#6b4c8a] text-white"><th className="px-3 py-2 text-left font-semibold">業者</th><th className="px-3 py-2 text-left font-semibold">袴の扱い（公式の記載）</th></tr></thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className="px-3 py-2 text-gray-700">バイセル</td><td className="px-3 py-2 text-gray-700">「バイセルでは袴の買取が難しい場合がございますので、詳しくはオペレーターまでお問い合わせください。」</td></tr>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className="px-3 py-2 text-gray-700">買取福ちゃん</td><td className="px-3 py-2 text-gray-700">ウールやポリエステルといった化学繊維で作られた袴に加え、状態によっては買取が難しいケースもあると案内しています。</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mb-4 leading-relaxed">出典：<a href="https://buysell-kaitori.com/column/kimono-hakama/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">バイセル 袴は買取してもらえる？</a>／<a href="https://www.fuku-chan.info/column/kimono-kaitori/73495/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">買取福ちゃん 袴の買取にはコツがある！</a>（いずれも2026年12月15日確認）。各社のコラムに書かれている「買取相場」の金額は、当サイトでは確認できる根拠がないため載せていません。ご利用前に、公式サイトにて最新情報をご確認ください。</p>
        </div>
      </section>

      <section id="price" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />袴の落札データ
          </h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse text-sm">
              <thead><tr className="bg-[#6b4c8a] text-white"><th className="px-3 py-2 text-left font-semibold">集計</th><th className="px-3 py-2 text-left font-semibold">件数</th><th className="px-3 py-2 text-left font-semibold">平均落札額</th><th className="px-3 py-2 text-left font-semibold">最高落札価格</th><th className="px-3 py-2 text-left font-semibold">集計日</th></tr></thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className="px-3 py-2 text-gray-700">袴（卒業式用・女性）</td><td className="px-3 py-2 text-gray-700">93件（直近30日）</td><td className="px-3 py-2 text-gray-700">約2,776円</td><td className="px-3 py-2 text-gray-700">15,400円（椿の総刺繍・黒地の女性用行灯袴・中古）</td><td className="px-3 py-2 text-gray-700">2026年10月31日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">「袴 卒業式 女性」で集計しました。最高落札価格は、フリマ出品・袴と着物のセット・二尺袖の着物単品を除いた袴単品です。</p>
          <p className="text-xs text-gray-500 mb-4 leading-relaxed">出典：オークファン（aucfan.com）・Yahoo!オークション落札相場。落札価格は公開オークションで個人や業者が支払った価格で、買取店の査定額ではありません。買取価格は一般にこれより低くなります。集計の詳細は<Link href="/articles/kimono-market-price/" className="text-[#6b4c8a] underline">種類別の落札データ</Link>に掲載しています。</p>
        </div>
      </section>

      <section id="check" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />査定に出す前に確認すること
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-gray-700 mb-4">
            <li><strong>素材</strong>：バイセルの公式コラムは、袴の多くは販売価格が安いポリエステルで、買取できない業者がほとんどだと書いています。</li>
            <li><strong>丈</strong>：同じコラムは、丈が95cm以上の袴は中古市場で需要があり、95cm未満の袴や子供用の袴は欲しい人が見つかりにくいと書いています。裁断せずそのまま査定に出すよう勧めています。</li>
            <li><strong>袴単体</strong>：同じコラムは、着物買取業者の中でも袴単体での買取は行っていない場合があると書いています。</li>
          </ul>
        </div>
      </section>

      <section id="rest" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />男性の紋付袴・子どもの袴
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">男性の紋付袴は<Link href="/articles/mens-kimono/" className="text-[#6b4c8a] underline">男性着物の買取相場</Link>、七五三の羽織袴は<Link href="/articles/shichigosan-kimono/" className="text-[#6b4c8a] underline">七五三の着物の買取</Link>にまとめています。値段が付かなかった場合は<Link href="/articles/kimono-shobun/" className="text-[#6b4c8a] underline">着物の処分方法</Link>もご覧ください。</p>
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
            <Link href="/articles/shichigosan-kimono/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">七五三の着物の買取</h3>
              <p className="text-xs text-gray-600">子ども用の着物の扱いと落札データです。</p>
            </Link>
            <Link href="/articles/mens-kimono/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">男性着物の買取相場</h3>
              <p className="text-xs text-gray-600">紋付袴・着流し・羽織の扱いです。</p>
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
