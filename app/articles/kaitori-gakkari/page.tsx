import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SoubaNote from "../../components/SoubaNote";

export const metadata: Metadata = {
  title: "着物買取でがっかりするのはなぜ？44種類の落札データで見る値段の実態",
  description: "着物買取の査定額が安くてがっかりする理由を、当サイトが集計した44種類の落札データ（平均・最高値）と、買取店が公式に示す対象外の条件から説明します。査定前に確認できることもまとめました。",
  alternates: { canonical: "https://kimonokaitori-biyori.com/articles/kaitori-gakkari/" },
  openGraph: {
    images: ["/og-default.png"],
    title: "着物買取でがっかりするのはなぜ？44種類の落札データで見る値段の実態",
    description: "着物買取の査定額が安くてがっかりする理由を、当サイトが集計した44種類の落札データ（平均・最高値）と、買取店が公式に示す対象外の条件から説明します。査定前に確認できることもまとめました。",
    url: "https://kimonokaitori-biyori.com/articles/kaitori-gakkari/",
    siteName: "着物の買取びより",
    type: "article",
    locale: "ja_JP",
  },
};

const faqs = [
  { question: "着物の買取価格が数百円や数千円になるのは普通ですか？", answer: "当サイトが集計した44種類では、落札価格の平均が5,000円未満の種類が24種類ありました。買取価格は一般に落札価格より低くなるため、数千円以下の査定になることはあります。" },
  { question: "高く買い取られる着物はどのようなものですか？", answer: "集計した種類のうち平均落札価格が10,000円以上だったのは、牛首紬、加賀友禅、久米島紬、西陣御召、本塩沢、読谷山花織、紅型、東京友禅の8種類です。このうち牛首紬、久米島紬、西陣御召、読谷山花織は落札が30件未満のため参考値です。" },
  { question: "喪服は買い取ってもらえますか？", answer: "たんす屋とトレファク出張買取は、公式サイトで喪服を対象外と記載しています（2026年12月3日確認）。ほかの店では条件が異なる場合があります。" },
];

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "着物買取でがっかりするのはなぜ？44種類の落札データで見る値段の実態",
  description: "着物買取の査定額が安くてがっかりする理由を、当サイトが集計した44種類の落札データ（平均・最高値）と、買取店が公式に示す対象外の条件から説明します。査定前に確認できることもまとめました。",
  datePublished: "2026-12-03",
  dateModified: "2026-12-03",
  author: { "@type": "Organization", name: "着物の買取びより 編集部", url: "https://kimonokaitori-biyori.com/author/" },
  publisher: { "@type": "Organization", name: "着物の買取びより", url: "https://kimonokaitori-biyori.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://kimonokaitori-biyori.com/articles/kaitori-gakkari/" },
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
    { "@type": "ListItem", position: 3, name: "着物買取でがっかりする理由", item: "https://kimonokaitori-biyori.com/articles/kaitori-gakkari/" },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "コラム", href: "/articles/" }, { label: "着物買取でがっかりする理由" }]} />

      <section className="py-12 md:py-16 section-primary-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-4">
            <span className="text-gradient">着物買取でがっかりする理由</span>
            <span className="block mt-2 text-lg md:text-2xl text-gray-700">44種類の落札データで見る値段の実態</span>
          </h1>
          <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">着物の査定額が思ったより低くなる理由を、当サイトが集計した落札データと、買取店が公式サイトで示している条件をもとに説明します。</p>
          <p className="mt-3 text-xs text-gray-500">最終更新：2026年12月3日</p>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="card">
            <h2 className="text-lg font-bold text-[#6b4c8a] mb-4">この記事の目次</h2>
            <nav>
              <ol className="space-y-2 text-sm">
                <li><a href="#reason" className="text-[#6b4c8a] hover:underline">1. 着物買取の値段が低くなる主な理由</a></li>
                <li><a href="#data" className="text-[#6b4c8a] hover:underline">2. 44種類の平均落札価格の分布</a></li>
                <li><a href="#gap" className="text-[#6b4c8a] hover:underline">3. 平均と最高値の差が大きい種類</a></li>
                <li><a href="#exclude" className="text-[#6b4c8a] hover:underline">4. 買取店が公式に示している対象外の条件</a></li>
                <li><a href="#before" className="text-[#6b4c8a] hover:underline">5. 査定に出す前に確認すること</a></li>
                <li><a href="#faq" className="text-[#6b4c8a] hover:underline">6. よくある質問</a></li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      <section id="reason" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />着物買取の値段が低くなる主な理由
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">査定額が期待より低くなりやすい理由は、主に次の3つです。</p>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-gray-700 mb-4">
            <li><strong>中古市場での平均価格が数千円台の種類が多い</strong>：当サイトが集計した44種類のうち24種類は、落札価格の平均が5,000円未満でした。</li>
            <li><strong>高い値段が付くのは一部の品に限られる</strong>：44種類のうち26種類で、最高落札価格が平均の10倍以上でした。紹介されやすいのは最高値のほうです。</li>
            <li><strong>買取の対象外になる品がある</strong>：喪服やウールの着物、目立つシミのある着物について、対象外または値段が付かない場合があると公式サイトに記載している店があります。</li>
          </ul>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">なお、ここで示す金額は公開オークションで売買が成立した落札価格です。買取店の査定額ではありません。買取店は販売までの経費を見込むため、査定額は一般に落札価格より低くなります。</p>
        </div>
      </section>

      <section id="data" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />44種類の平均落札価格の分布
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4"><Link href="/articles/kimono-market-price/" className="text-[#6b4c8a] underline">種類別の実売データ（全44種類）</Link>に掲載している平均落札価格を、金額の帯ごとに数えました（2026年12月2日時点の掲載分）。44種類の平均落札価格の中央値は4,568円です。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#6b4c8a] text-white">
                  <th className="px-3 py-2 text-left font-semibold">平均落札価格</th>
                  <th className="px-3 py-2 text-left font-semibold">種類の数</th>
                  <th className="px-3 py-2 text-left font-semibold">該当する種類</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">3,000円未満</th>
                  <td className="px-3 py-2 text-gray-700">11種類</td>
                  <td className="px-3 py-2 text-gray-700">黒留袖、小紋、喪服、浴衣、袴（卒業式用・女性）、長襦袢、大島紬、芭蕉布、信州紬、米沢紬、村山大島紬</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">3,000円以上5,000円未満</th>
                  <td className="px-3 py-2 text-gray-700">13種類</td>
                  <td className="px-3 py-2 text-gray-700">訪問着、色留袖、付け下げ、色無地、道行コート、塩沢紬、名古屋帯、小千谷縮、十日町紬、江戸小紋、銘仙、絽の着物、紗の着物</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">5,000円以上10,000円未満</th>
                  <td className="px-3 py-2 text-gray-700">12種類</td>
                  <td className="px-3 py-2 text-gray-700">振袖、羽織、袋帯、結城紬、黄八丈、琉球絣、久留米絣、有松絞、博多織（帯）、京友禅、丹後ちりめん、総絞りの着物</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">10,000円以上</th>
                  <td className="px-3 py-2 text-gray-700">8種類</td>
                  <td className="px-3 py-2 text-gray-700">牛首紬、加賀友禅、久米島紬、西陣御召、本塩沢、読谷山花織、紅型、東京友禅</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mb-4 leading-relaxed">出典：オークファン（aucfan.com）・Yahoo!オークション落札相場を当サイトが2026年10月18日から12月2日にかけて種類ごとに集計したもの。集計期間は種類により直近30日または直近90日です。喪服・塩沢紬・牛首紬・久米島紬・芭蕉布・信州紬・米沢紬・西陣御召・読谷山花織の9種類は落札が30件未満のため、平均は参考値です。集計の方法は<Link href="/articles/souba-method/" className="text-[#6b4c8a] underline">相場データの調査方法</Link>に掲載しています。</p>
        </div>
      </section>

      <section id="gap" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />平均と最高値の差が大きい種類
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">高い落札価格は作家名や産地がはっきりした一部の品に集中しています。平均との差が特に大きい5種類は次のとおりです。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#6b4c8a] text-white">
                  <th className="px-3 py-2 text-left font-semibold">種類</th>
                  <th className="px-3 py-2 text-left font-semibold">平均落札価格</th>
                  <th className="px-3 py-2 text-left font-semibold">最高落札価格</th>
                  <th className="px-3 py-2 text-left font-semibold">最高値の品</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">袋帯（正絹）</th>
                  <td className="px-3 py-2 text-gray-700">約5,014円</td>
                  <td className="px-3 py-2 text-gray-700">607,200円</td>
                  <td className="px-3 py-2 text-gray-700">明綴れ・全通柄の袋帯</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">小紋</th>
                  <td className="px-3 py-2 text-gray-700">約2,474円</td>
                  <td className="px-3 py-2 text-gray-700">242,000円</td>
                  <td className="px-3 py-2 text-gray-700">浦野理一の型染小紋（未使用）</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">名古屋帯（正絹）</th>
                  <td className="px-3 py-2 text-gray-700">約4,451円</td>
                  <td className="px-3 py-2 text-gray-700">352,000円</td>
                  <td className="px-3 py-2 text-gray-700">伊兵衛織の工芸手織・八寸名古屋帯</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">訪問着</th>
                  <td className="px-3 py-2 text-gray-700">約4,820円</td>
                  <td className="px-3 py-2 text-gray-700">363,000円</td>
                  <td className="px-3 py-2 text-gray-700">加賀友禅・初代 由水十久の未使用品</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">黒留袖</th>
                  <td className="px-3 py-2 text-gray-700">約2,733円</td>
                  <td className="px-3 py-2 text-gray-700">154,000円</td>
                  <td className="px-3 py-2 text-gray-700">人間国宝・森口華弘の作品</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mb-4 leading-relaxed">最高落札価格の一部は、平均の集計期間より前に落札された品です。芭蕉布も差が大きい種類ですが、落札が7件と少ないため、この表には含めていません。</p>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">一方、村山大島紬は平均約2,269円に対して最高値が2,750円で、44種類のなかで差が最も小さい種類でした。お手持ちの着物がどの種類にあたるかは、<Link href="/articles/certificate-guide/" className="text-[#6b4c8a] underline">証紙の見方</Link>も参考にしてください。</p>
        </div>
      </section>

      <section id="exclude" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />買取店が公式に示している対象外の条件
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">値段が付かない条件を事前に確認しておくと、査定当日の行き違いを減らせます。公式サイトに記載のある3社の条件をまとめました。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#6b4c8a] text-white">
                  <th className="px-3 py-2 text-left font-semibold">店</th>
                  <th className="px-3 py-2 text-left font-semibold">公式サイトの記載</th>
                  <th className="px-3 py-2 text-left font-semibold">確認先</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">たんす屋</th>
                  <td className="px-3 py-2 text-gray-700">「ウール素材の着物・帯、黒喪服・色喪服を含む、喪の着付け関連一式は査定対象外となっております。」</td>
                  <td className="px-3 py-2 text-gray-700"><a href="https://tansuya.jp/kimono-kaitori/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">着物の高価買取</a></td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">トレファク出張買取</th>
                  <td className="px-3 py-2 text-gray-700">「喪服はお買取対象外となりますが、黒留袖などの一部紋付は拝見いたします。」</td>
                  <td className="px-3 py-2 text-gray-700"><a href="https://www.trefac-shuccho.com/campaign/kimono/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">着物買取</a></td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">オフハウス（ハードオフグループ）</th>
                  <td className="px-3 py-2 text-gray-700">「目視ですぐにわかるシミ汚れがある場合や、程度によって値段がつけられないことがあります。」</td>
                  <td className="px-3 py-2 text-gray-700"><a href="https://www.hardoff.co.jp/shop/item/313/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">和服・和装小物</a></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mb-4 leading-relaxed">各社の公式サイトを2026年12月3日に確認しました。条件は変更されることがあります。ご利用前に、公式サイトにて最新情報をご確認ください。</p>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">取扱いのある店の違いは、<Link href="/articles/recycle-shop/" className="text-[#6b4c8a] underline">リサイクルショップでの着物買取の比較</Link>に掲載しています。</p>
        </div>
      </section>

      <section id="before" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />査定に出す前に確認すること
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-gray-700 mb-4">
            <li><strong>種類ごとの平均価格を見る</strong>：<Link href="/articles/kimono-market-price/" className="text-[#6b4c8a] underline">種類別の実売データ</Link>で、平均と落札件数を確認します。</li>
            <li><strong>証紙・落款・購入時の書類を探す</strong>：産地や作家を示す書類があれば、着物と一緒に提示します。</li>
            <li><strong>対象外の条件を読む</strong>：素材、喪服、点数の条件は店によって異なります。</li>
            <li><strong>断った場合の費用を確認する</strong>：宅配買取では、返却時の送料が利用者負担になる店があります。</li>
          </ul>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">値段が付かなかった着物の手放し方は、<Link href="/articles/kimono-shobun/" className="text-[#6b4c8a] underline">着物の処分方法</Link>をご覧ください。強引な買取への対処は<Link href="/articles/trouble-prevention/" className="text-[#6b4c8a] underline">トラブル防止ガイド</Link>に掲載しています。</p>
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
            <Link href="/articles/recycle-shop/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">リサイクルショップでの着物買取</h3>
              <p className="text-xs text-gray-600">4社の公式条件を同じ項目で比較します。</p>
            </Link>
            <Link href="/articles/kimono-shobun/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">着物の処分方法</h3>
              <p className="text-xs text-gray-600">自治体の回収に出せるかを公式の分別ルールで確認します。</p>
            </Link>
            <Link href="/articles/kimono-market-price/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">種類別の実売データ</h3>
              <p className="text-xs text-gray-600">44種類の落札件数・平均・最高値の一覧です。</p>
            </Link>
          </div>
        </div>
      </section>

      <SoubaNote />
    </>
  );
}
