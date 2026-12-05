import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SoubaNote from "../../components/SoubaNote";

export const metadata: Metadata = {
  title: "長襦袢は買取できる？単品とセットの違いと落札データ",
  description: "長襦袢の買取は、単品か着物とのセットかで扱いが変わります。買取福ちゃん・バイセル・たんす屋の公式の記載と、正絹の長襦袢の公開オークションの落札データをまとめました。",
  alternates: { canonical: "https://kimonokaitori-biyori.com/articles/nagajuban/" },
  openGraph: {
    images: ["/og-default.png"],
    title: "長襦袢は買取できる？単品とセットの違いと落札データ",
    description: "長襦袢の買取は、単品か着物とのセットかで扱いが変わります。買取福ちゃん・バイセル・たんす屋の公式の記載と、正絹の長襦袢の公開オークションの落札データをまとめました。",
    url: "https://kimonokaitori-biyori.com/articles/nagajuban/",
    siteName: "着物の買取びより",
    type: "article",
    locale: "ja_JP",
  },
};

const faqs: { question: string; answer: string }[] = [{"q": "長襦袢だけでも買い取ってもらえますか？", "a": "買取福ちゃんは長襦袢単品での買取は難しい場合があり、着物とセットなら査定すると案内しています。たんす屋は着物とまとめての買取に長襦袢を含めています（2026年12月6日確認）。"}, {"q": "長襦袢はいくらで取引されていますか？", "a": "「長襦袢 正絹」の公開オークションの落札は直近30日に598件、平均約2,966円でした（2026年11月2日集計）。買取店の査定額とは異なります。"}].map((f: { q: string; a: string }) => ({ question: f.q, answer: f.a }));

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "長襦袢は買取できる？単品とセットの違いと落札データ",
  description: "長襦袢の買取は、単品か着物とのセットかで扱いが変わります。買取福ちゃん・バイセル・たんす屋の公式の記載と、正絹の長襦袢の公開オークションの落札データをまとめました。",
  datePublished: "2026-12-06",
  dateModified: "2026-12-06",
  author: { "@type": "Organization", name: "着物の買取びより 編集部", url: "https://kimonokaitori-biyori.com/author/" },
  publisher: { "@type": "Organization", name: "着物の買取びより", url: "https://kimonokaitori-biyori.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://kimonokaitori-biyori.com/articles/nagajuban/" },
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
    { "@type": "ListItem", position: 3, name: "長襦袢の買取", item: "https://kimonokaitori-biyori.com/articles/nagajuban/" },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "コラム", href: "/articles/" }, { label: "長襦袢の買取" }]} />

      <section className="py-12 md:py-16 section-primary-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-4">
            <span className="text-gradient">長襦袢の買取</span>
            <span className="block mt-2 text-lg md:text-2xl text-gray-700">単品とセットの違いと落札データ</span>
          </h1>
          <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">長襦袢を売る前に、単品で受け付けるか、着物と一緒に出すべきかを公式の記載で確認します。</p>
          <p className="mt-3 text-xs text-gray-500">最終更新：2026年12月6日</p>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="card">
            <h2 className="text-lg font-bold text-[#6b4c8a] mb-4">この記事の目次</h2>
            <nav>
              <ol className="space-y-2 text-sm">
                <li><a href="#answer" className="text-[#6b4c8a] hover:underline">1. 長襦袢は買取できるか</a></li>
                <li><a href="#policy" className="text-[#6b4c8a] hover:underline">2. 業者ごとの公式の記載</a></li>
                <li><a href="#price" className="text-[#6b4c8a] hover:underline">3. 長襦袢の落札データ</a></li>
                <li><a href="#check" className="text-[#6b4c8a] hover:underline">4. 出す前に確認すること</a></li>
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
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />長襦袢は買取できるか
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">長襦袢は買取の対象になりますが、単品では難しい場合があります。買取福ちゃんの公式コラムは「長襦袢単品での買取は難しい場合がございますが、お手持ちの着物（できれば長襦袢とサイズが合うもの）とセットであれば、喜んで査定させていただきます。」と書いています。</p>
        </div>
      </section>

      <section id="policy" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />業者ごとの公式の記載
          </h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse text-sm">
              <thead><tr className="bg-[#6b4c8a] text-white"><th className="px-3 py-2 text-left font-semibold">業者</th><th className="px-3 py-2 text-left font-semibold">長襦袢の扱い（公式の記載）</th></tr></thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className="px-3 py-2 text-gray-700">買取福ちゃん</td><td className="px-3 py-2 text-gray-700">単品は難しい場合があり、着物とセットなら査定すると案内しています。</td></tr>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className="px-3 py-2 text-gray-700">バイセル</td><td className="px-3 py-2 text-gray-700">「基本的に買取が可能なのは長襦袢で、肌襦袢は買取不可のケースが多いです。」</td></tr>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className="px-3 py-2 text-gray-700">たんす屋</td><td className="px-3 py-2 text-gray-700">「小物（帯締・帯揚）、長襦袢、浴衣もまとめてお買取りいたします。」</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mb-4 leading-relaxed">出典：<a href="https://www.fuku-chan.info/column/kimono-kaitori/73780/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">買取福ちゃん 買取可能な長襦袢とは</a>／<a href="https://buysell-kaitori.com/column/kimono-juban/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">バイセル 長襦袢は買取可能？</a>／<a href="https://tansuya.jp/kimono-kaitori/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">たんす屋 着物の高価買取</a>（いずれも2026年12月6日確認）。ご利用前に、公式サイトにて最新情報をご確認ください。</p>
        </div>
      </section>

      <section id="price" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />長襦袢の落札データ
          </h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse text-sm">
              <thead><tr className="bg-[#6b4c8a] text-white"><th className="px-3 py-2 text-left font-semibold">集計</th><th className="px-3 py-2 text-left font-semibold">件数</th><th className="px-3 py-2 text-left font-semibold">平均落札額</th><th className="px-3 py-2 text-left font-semibold">最高落札価格</th><th className="px-3 py-2 text-left font-semibold">集計日</th></tr></thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className="px-3 py-2 text-gray-700">長襦袢（正絹）</td><td className="px-3 py-2 text-gray-700">598件（直近30日）</td><td className="px-3 py-2 text-gray-700">約2,966円</td><td className="px-3 py-2 text-gray-700">66,000円（岡重の友禅長襦袢・未仕立ての反物）</td><td className="px-3 py-2 text-gray-700">2026年11月2日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">「長襦袢 正絹」で集計しました。落札額の上位は振袖・訪問着などとのセット出品が占めるため、それらを除いた長襦袢単品の最高落札価格を載せています（落札日2026年5月7日）。最高値は仕立て前の反物で、仕立て上がりの長襦袢の価格の目安にはなりません。</p>
          <p className="text-xs text-gray-500 mb-4 leading-relaxed">出典：オークファン（aucfan.com）・Yahoo!オークション落札相場。集計の詳細と除外した出品は<Link href="/articles/kimono-market-price/" className="text-[#6b4c8a] underline">種類別の落札データ</Link>に掲載しています。落札価格は公開オークションで個人や業者が支払った価格で、買取店の査定額ではありません。買取価格は一般にこれより低くなります。</p>
        </div>
      </section>

      <section id="check" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />出す前に確認すること
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-gray-700 mb-4">
            <li><strong>長襦袢か肌襦袢か</strong>：バイセルの公式コラムは、肌襦袢は買取不可のケースが多いと書いています。</li>
            <li><strong>着物と一緒に出せるか</strong>：買取福ちゃんは、サイズの合う着物とのセットなら査定すると案内しています。</li>
            <li><strong>素材</strong>：買取福ちゃんの公式コラムは、正絹の長襦袢は買い取ってもらえる可能性が高まると書いています。素材の見分け方は<Link href="/articles/fabric-guide/" className="text-[#6b4c8a] underline">着物の素材の見分け方</Link>をご覧ください。</li>
          </ul>
        </div>
      </section>

      <section id="rest" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />売れなかった場合
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">値段が付かなかった場合は<Link href="/articles/kimono-shobun/" className="text-[#6b4c8a] underline">着物の処分方法</Link>と<Link href="/articles/donation/" className="text-[#6b4c8a] underline">着物の寄付</Link>をご覧ください。</p>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">ほかの和装品の買取の扱いは<Link href="/articles/mofuku/" className="text-[#6b4c8a] underline">喪服の買取</Link>・<Link href="/articles/yukata/" className="text-[#6b4c8a] underline">浴衣の買取</Link>にまとめています。</p>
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
            <Link href="/articles/lining-guide/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">着物の裏地の素材と査定</h3>
              <p className="text-xs text-gray-600">八掛・胴裏の素材と査定への影響を確認します。</p>
            </Link>
            <Link href="/articles/fabric-guide/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">着物の素材の見分け方</h3>
              <p className="text-xs text-gray-600">正絹・ウール・ポリエステルの違いを確認します。</p>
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
