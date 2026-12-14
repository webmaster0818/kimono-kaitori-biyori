import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SoubaNote from "../../components/SoubaNote";

export const metadata: Metadata = {
  title: "七五三の着物は買取できる？業者の公式の案内と落札データ",
  description: "七五三の着物を買い取るかどうかは業者で違います。ウリエル・バイセル・買取福ちゃんの公式の記載と、7歳・3歳・5歳の公開オークションの落札データをまとめました。",
  alternates: { canonical: "https://kimonokaitori-biyori.com/articles/shichigosan-kimono/" },
  openGraph: {
    images: ["/og-default.png"],
    title: "七五三の着物は買取できる？業者の公式の案内と落札データ",
    description: "七五三の着物を買い取るかどうかは業者で違います。ウリエル・バイセル・買取福ちゃんの公式の記載と、7歳・3歳・5歳の公開オークションの落札データをまとめました。",
    url: "https://kimonokaitori-biyori.com/articles/shichigosan-kimono/",
    siteName: "着物の買取びより",
    type: "article",
    locale: "ja_JP",
  },
};

const faqs: { question: string; answer: string }[] = [{"q": "七五三の着物は買い取ってもらえますか？", "a": "業者によって違います。ウリエルは七五三着物を買取対象外とし、バイセルも買取は難しい場合があると案内しています（2026年12月15日確認）。依頼前に子ども用の着物が対象かを確認してください。"}, {"q": "七五三の着物はいくらで取引されていますか？", "a": "「七五三 着物 7歳」の公開オークションの落札は直近30日に225件、平均約4,560円、「七五三 着物 3歳」は124件、平均約2,618円でした（2026年12月15日集計）。買取店の査定額とは異なります。"}].map((f: { q: string; a: string }) => ({ question: f.q, answer: f.a }));

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "七五三の着物は買取できる？業者の公式の案内と落札データ",
  description: "七五三の着物を買い取るかどうかは業者で違います。ウリエル・バイセル・買取福ちゃんの公式の記載と、7歳・3歳・5歳の公開オークションの落札データをまとめました。",
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  author: { "@type": "Organization", name: "着物の買取びより 編集部", url: "https://kimonokaitori-biyori.com/author/" },
  publisher: { "@type": "Organization", name: "着物の買取びより", url: "https://kimonokaitori-biyori.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://kimonokaitori-biyori.com/articles/shichigosan-kimono/" },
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
    { "@type": "ListItem", position: 3, name: "七五三の着物の買取", item: "https://kimonokaitori-biyori.com/articles/shichigosan-kimono/" },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "コラム", href: "/articles/" }, { label: "七五三の着物の買取" }]} />

      <section className="py-12 md:py-16 section-primary-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-4">
            <span className="text-gradient">七五三の着物の買取</span>
            <span className="block mt-2 text-lg md:text-2xl text-gray-700">業者の公式の案内と落札データ</span>
          </h1>
          <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">七五三で着た着物を売る前に、買取の対象になるか、どのくらいの価格で取引されているかを確認します。</p>
          <p className="mt-3 text-xs text-gray-500">最終更新：2026年12月15日</p>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="card">
            <h2 className="text-lg font-bold text-[#6b4c8a] mb-4">この記事の目次</h2>
            <nav>
              <ol className="space-y-2 text-sm">
                <li><a href="#answer" className="text-[#6b4c8a] hover:underline">1. 七五三の着物は買取できるか</a></li>
                <li><a href="#policy" className="text-[#6b4c8a] hover:underline">2. 業者ごとの公式の記載</a></li>
                <li><a href="#price" className="text-[#6b4c8a] hover:underline">3. 七五三の着物の落札データ</a></li>
                <li><a href="#set" className="text-[#6b4c8a] hover:underline">4. 査定に出す前に確認すること</a></li>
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
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />七五三の着物は買取できるか
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">七五三の着物を買い取るかどうかは業者によって違います。ウリエルは七五三着物を買取の対象外としており、バイセルも「七五三の着物の買取は難しい場合があります」と案内しています。売る前に、依頼先が子ども用の着物を対象にしているかを確認してください。</p>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">買取福ちゃんの公式コラムも「成人用着物のみを対象とし、子ども用着物を査定対象外としているところもあります」と書いています。</p>
        </div>
      </section>

      <section id="policy" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />業者ごとの公式の記載
          </h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse text-sm">
              <thead><tr className="bg-[#6b4c8a] text-white"><th className="px-3 py-2 text-left font-semibold">業者</th><th className="px-3 py-2 text-left font-semibold">七五三の着物の扱い（公式の記載）</th></tr></thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className="px-3 py-2 text-gray-700">ウリエル</td><td className="px-3 py-2 text-gray-700">「ウリエルでは「七五三着物」は買取対象外ですが、他の着物や和装小物は買取できる可能性があります。」</td></tr>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className="px-3 py-2 text-gray-700">バイセル</td><td className="px-3 py-2 text-gray-700">「バイセルでは七五三の着物の買取は難しい場合があります。」</td></tr>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className="px-3 py-2 text-gray-700">買取福ちゃん</td><td className="px-3 py-2 text-gray-700">七五三の着物は需要が限られるため、ブランド品を除いて高値が付きにくい傾向があると案内しています。</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mb-4 leading-relaxed">出典：<a href="https://www.uriel-cuore.co.jp/column/kimono_sitigosan/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">ウリエル 七五三着物の買取相場は？</a>／<a href="https://buysell-kaitori.com/column/kimono-shichigosan_kaitori/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">バイセル 七五三の着物は処分と買取どちらが良い？</a>／<a href="https://www.fuku-chan.info/column/kimono-kaitori/92894/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">買取福ちゃん 七五三の着物買取はどこに依頼するとよい？</a>（いずれも2026年12月15日確認）。各社のコラムに書かれている「買取相場」の金額は、当サイトでは確認できる根拠がないため載せていません。ご利用前に、公式サイトにて最新情報をご確認ください。</p>
        </div>
      </section>

      <section id="price" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />七五三の着物の落札データ
          </h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse text-sm">
              <thead><tr className="bg-[#6b4c8a] text-white"><th className="px-3 py-2 text-left font-semibold">集計</th><th className="px-3 py-2 text-left font-semibold">件数</th><th className="px-3 py-2 text-left font-semibold">平均落札額</th><th className="px-3 py-2 text-left font-semibold">落札一覧の最高（フリマ・新品を除く）</th></tr></thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className="px-3 py-2 text-gray-700">七五三 着物 7歳</td><td className="px-3 py-2 text-gray-700">225件（直近30日）</td><td className="px-3 py-2 text-gray-700">約4,560円</td><td className="px-3 py-2 text-gray-700">176,000円（千總の七歳女児の着物と袋帯・中古・落札日2026年10月12日）</td></tr>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className="px-3 py-2 text-gray-700">七五三 着物 3歳</td><td className="px-3 py-2 text-gray-700">124件（直近30日）</td><td className="px-3 py-2 text-gray-700">約2,618円</td><td className="px-3 py-2 text-gray-700">36,300円（女の子3歳の祝着・三つ身・中古・落札日2026年7月20日）</td></tr>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className="px-3 py-2 text-gray-700">七五三 5歳 羽織袴</td><td className="px-3 py-2 text-gray-700">8件（直近30日）</td><td className="px-3 py-2 text-gray-700">約5,535円（参考値）</td><td className="px-3 py-2 text-gray-700">22,000円（男児の着物・羽織・袴・角帯・黒紋付・中古・落札日2026年10月6日）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">集計日は2026年12月15日です。件数と平均はオークファンの直近30日の集計、最高はYahoo!オークションの落札一覧から、フリマ出品と新品の販売を除いた中古品を取りました。最高の落札日はいずれも直近30日より前です。</p>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">7歳の最高は、老舗の作品で着物と袋帯がそろった出品です。平均（約4,560円）とは大きく離れており、多くの出品は数千円で落札されています。5歳の羽織袴は直近30日の落札が8件と少なく、平均は参考値です。</p>
          <p className="text-xs text-gray-500 mb-4 leading-relaxed">出典：オークファン（aucfan.com）・Yahoo!オークション落札相場。落札価格は公開オークションで個人や業者が支払った価格で、買取店の査定額ではありません。買取価格は一般にこれより低くなります。</p>
        </div>
      </section>

      <section id="set" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />査定に出す前に確認すること
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-gray-700 mb-4">
            <li><strong>素材</strong>：ウリエルの公式コラムは、ポリエステルの着物は素材価値が低いことから買取不可になる場合があり、子ども用の着物はポリエステルが多いと書いています。</li>
            <li><strong>一式でそろえる</strong>：バイセルの公式コラムは、袴や帯など単体より一式で売るほうが高値になると案内しています。</li>
            <li><strong>汚れ</strong>：同じコラムは、子どもが着るため裾や小物にシミや汚れが付きやすいと書いています。</li>
          </ul>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">業者の選び方は<Link href="/articles/recycle-shop/" className="text-[#6b4c8a] underline">リサイクルショップでの着物買取</Link>と<Link href="/reviews/" className="text-[#6b4c8a] underline">買取業者のレビュー一覧</Link>にまとめています。</p>
        </div>
      </section>

      <section id="rest" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />売れなかった場合
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">値段が付かなかった場合は<Link href="/articles/kimono-shobun/" className="text-[#6b4c8a] underline">着物の処分方法</Link>や<Link href="/articles/flea-vs-dealer/" className="text-[#6b4c8a] underline">フリマと買取業者の比較</Link>をご覧ください。卒業式などで着た大人用の袴は<Link href="/articles/hakama/" className="text-[#6b4c8a] underline">袴の買取</Link>にまとめています。</p>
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
            <Link href="/articles/hakama/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">袴の買取</h3>
              <p className="text-xs text-gray-600">卒業式などの袴の扱いと落札データです。</p>
            </Link>
            <Link href="/articles/kimono-shobun/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">着物の処分方法</h3>
              <p className="text-xs text-gray-600">売れなかった着物の出し方を確認します。</p>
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
