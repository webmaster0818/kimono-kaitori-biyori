import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SoubaNote from "../../components/SoubaNote";

export const metadata: Metadata = {
  title: "着物の処分方法｜自治体の回収に出せるかを公式の分別ルールで確認",
  description: "着物の処分方法を、売る・譲る・自治体の回収に出す・ごみに出すの順に説明します。名古屋市・神戸市・世田谷区・福岡市が着物をどう扱うかを、各自治体の公式ページで確認して比較しました。",
  alternates: { canonical: "https://kimonokaitori-biyori.com/articles/kimono-shobun/" },
  openGraph: {
    images: ["/og-default.png"],
    title: "着物の処分方法｜自治体の回収に出せるかを公式の分別ルールで確認",
    description: "着物の処分方法を、売る・譲る・自治体の回収に出す・ごみに出すの順に説明します。名古屋市・神戸市・世田谷区・福岡市が着物をどう扱うかを、各自治体の公式ページで確認して比較しました。",
    url: "https://kimonokaitori-biyori.com/articles/kimono-shobun/",
    siteName: "着物の買取びより",
    type: "article",
    locale: "ja_JP",
  },
};

const faqs = [
  { question: "着物は燃えるごみに出せますか？", answer: "自治体によって異なります。福岡市の品目検索では着物は燃えるごみです。名古屋市は資源回収に出し、利用できない場合は可燃ごみに出すよう案内しています（2026年12月3日確認）。" },
  { question: "正絹の着物は古着の回収ボックスに入れられますか？", answer: "自治体によって異なります。福岡市の回収ボックスは、着物・帯とシルクを回収できないものとしています。神戸市の資源集団回収は、着物と着物の帯を出してよいものとしています（2026年12月3日確認）。" },
  { question: "着物の帯も同じ出し方ですか？", answer: "名古屋市と神戸市は着物と帯を同じ扱いとしています。福岡市の回収ボックスは着物と帯の両方を対象外としています（2026年12月3日確認）。" },
];

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "着物の処分方法｜自治体の回収に出せるかを公式の分別ルールで確認",
  description: "着物の処分方法を、売る・譲る・自治体の回収に出す・ごみに出すの順に説明します。名古屋市・神戸市・世田谷区・福岡市が着物をどう扱うかを、各自治体の公式ページで確認して比較しました。",
  datePublished: "2026-12-03",
  dateModified: "2026-12-03",
  author: { "@type": "Organization", name: "着物の買取びより 編集部", url: "https://kimonokaitori-biyori.com/author/" },
  publisher: { "@type": "Organization", name: "着物の買取びより", url: "https://kimonokaitori-biyori.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://kimonokaitori-biyori.com/articles/kimono-shobun/" },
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
    { "@type": "ListItem", position: 3, name: "着物の処分方法", item: "https://kimonokaitori-biyori.com/articles/kimono-shobun/" },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "コラム", href: "/articles/" }, { label: "着物の処分方法" }]} />

      <section className="py-12 md:py-16 section-primary-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-4">
            <span className="text-gradient">着物の処分方法</span>
            <span className="block mt-2 text-lg md:text-2xl text-gray-700">自治体の回収に出せるかを公式の分別ルールで確認</span>
          </h1>
          <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">着物を手放す方法と、自治体の回収で着物がどう扱われるかを、公式ページの記載をもとに説明します。</p>
          <p className="mt-3 text-xs text-gray-500">最終更新：2026年12月3日</p>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="card">
            <h2 className="text-lg font-bold text-[#6b4c8a] mb-4">この記事の目次</h2>
            <nav>
              <ol className="space-y-2 text-sm">
                <li><a href="#order" className="text-[#6b4c8a] hover:underline">1. 着物を手放す方法と検討する順番</a></li>
                <li><a href="#city" className="text-[#6b4c8a] hover:underline">2. 自治体による着物の扱いの違い</a></li>
                <li><a href="#unlisted" className="text-[#6b4c8a] hover:underline">3. 着物の記載が見当たらない自治体の場合</a></li>
                <li><a href="#check" className="text-[#6b4c8a] hover:underline">4. 回収に出す前に確認すること</a></li>
                <li><a href="#valuable" className="text-[#6b4c8a] hover:underline">5. ごみに出す前に値段を確認したい着物</a></li>
                <li><a href="#faq" className="text-[#6b4c8a] hover:underline">6. よくある質問</a></li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      <section id="order" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />着物を手放す方法と検討する順番
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">着物の処分方法は、次の順に検討すると、まだ使える着物をごみにせずに済みます。</p>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-gray-700 mb-4">
            <li><strong>売る</strong>：<Link href="/articles/kimono-market-price/" className="text-[#6b4c8a] underline">種類別の落札データ</Link>で値段の目安を確認し、買取店に査定を依頼します。総合リサイクル店の条件は<Link href="/articles/recycle-shop/" className="text-[#6b4c8a] underline">リサイクルショップでの着物買取</Link>に掲載しています。</li>
            <li><strong>譲る・寄付する</strong>：受け入れ先の例と注意点は<Link href="/articles/donation/" className="text-[#6b4c8a] underline">着物の寄付</Link>に掲載しています。</li>
            <li><strong>仕立て直す</strong>：別の用途に使う場合は<Link href="/articles/remake/" className="text-[#6b4c8a] underline">着物リメイク</Link>をご覧ください。</li>
            <li><strong>自治体の古布・古着の回収に出す</strong>：着物を受け付けるかどうかは自治体によって異なります。</li>
            <li><strong>ごみに出す</strong>：分別の区分は、お住まいの自治体の案内に従います。</li>
          </ul>
        </div>
      </section>

      <section id="city" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />自治体による着物の扱いの違い
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">着物の扱いを公式ページで名指ししている4つの自治体の記載を比べました。同じ着物でも、資源として回収する自治体と、回収の対象外とする自治体があります。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#6b4c8a] text-white">
                  <th className="px-3 py-2 text-left font-semibold">自治体</th>
                  <th className="px-3 py-2 text-left font-semibold">着物の扱い</th>
                  <th className="px-3 py-2 text-left font-semibold">公式ページの記載</th>
                  <th className="px-3 py-2 text-left font-semibold">確認先</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">名古屋市</th>
                  <td className="px-3 py-2 text-gray-700">資源回収に出し、利用できない場合は可燃ごみ</td>
                  <td className="px-3 py-2 text-gray-700">「集団資源回収・リサイクルステーションなどに出してください。」「利用できない場合は可燃ごみに出してください。」（着物・着物の帯）</td>
                  <td className="px-3 py-2 text-gray-700"><a href="https://www.city.nagoya.jp/kurashi/gomi/1012183/1035233.html" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">ごみ・資源分別検索</a>（2026年11月9日更新）</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">神戸市</th>
                  <td className="px-3 py-2 text-gray-700">資源集団回収の古布に出せる。綿入りの和服は出せない</td>
                  <td className="px-3 py-2 text-gray-700">出してよいもの「着物、着物の帯」／出してはダメなもの「綿入りの和服（はんてんなど）」</td>
                  <td className="px-3 py-2 text-gray-700"><a href="https://www.city.kobe.lg.jp/a25748/kurashi/recycle/gomi/dashikata/shudankaishu/katudoujouhou/dasikata.html" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">資源集団回収の出し方</a>（2026年10月7日更新）</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">世田谷区（上北沢まちづくりセンターの回収）</th>
                  <td className="px-3 py-2 text-gray-700">日時を決めた回収会場に持ち込める</td>
                  <td className="px-3 py-2 text-gray-700">回収できるものに「着物」を記載。「必ず洗濯した、汚れていないものを、透明または半透明の袋（45リットルごみ袋等）に入れて、当日直接会場にお持ちください。」</td>
                  <td className="px-3 py-2 text-gray-700"><a href="https://www.city.setagaya.lg.jp/01031/20916.html" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">古着・古布回収のお知らせ</a>（2026年11月10日更新）</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">福岡市</th>
                  <td className="px-3 py-2 text-gray-700">家庭ごみの区分は燃えるごみ。市の回収ボックスでは着物・帯を回収していない</td>
                  <td className="px-3 py-2 text-gray-700">品目検索「着物」は「燃えるごみ」。回収ボックスの回収できないものに「着物、帯」「シルク」を記載</td>
                  <td className="px-3 py-2 text-gray-700"><a href="https://kateigomi-bunbetsu.city.fukuoka.lg.jp/items/index?keywords=%E7%9D%80%E7%89%A9" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">品目検索</a>／<a href="https://www.city.fukuoka.lg.jp/kankyo/jigyokeigomi/life/furugikaishu_001.html" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">古着回収</a>（2024年11月13日更新）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mb-4 leading-relaxed">いずれも2026年12月3日に各自治体の公式ページで確認しました。世田谷区は回収会場が複数あり、上の記載は上北沢まちづくりセンターの案内（2026年12月実施分）です。福岡市の品目検索には、地域集団回収やリサイクルボックスで「布」として回収している場合がある旨の記載もあります。</p>
        </div>
      </section>

      <section id="unlisted" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />着物の記載が見当たらない自治体の場合
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">公式ページで着物が名指しされていない自治体もあります。次の2市は、確認したページに着物の記載が見当たりませんでした。出せるかどうかは、各市の窓口に確認が必要です。</p>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-gray-700 mb-4">
            <li><strong>横浜市</strong>：<a href="https://www.city.yokohama.lg.jp/kurashi/sumai-kurashi/gomi-recycle/gomi/kaishu/das13.html" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">古布</a>は「洗濯してあり、乾いているもの」が対象で、「わたが入っているもの」は出せないものの例に含まれています（2026年11月12日更新）。</li>
            <li><strong>京都市</strong>：区役所・支所での<a href="https://www.city.kyoto.lg.jp/kankyo/page/0000189253.html" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">古着類の回収</a>は「シャツ、セーター、デニム、子ども服、帽子、タオル、シーツ、ふとんカバーなど」が対象として挙げられています（2026年12月1日の掲載）。</li>
          </ul>
        </div>
      </section>

      <section id="check" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />回収に出す前に確認すること
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">4つの自治体と横浜市の案内から、着物を出すときに確認しておきたい点をまとめました。</p>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-gray-700 mb-4">
            <li><strong>汚れと濡れ</strong>：世田谷区・横浜市・福岡市は、汚れたものや濡れたものを対象外としています。</li>
            <li><strong>綿入りかどうか</strong>：神戸市は綿入りの和服、横浜市はわたが入っているものを対象外としています。</li>
            <li><strong>素材</strong>：福岡市の回収ボックスはシルクを対象外としています。正絹の着物は絹（シルク）で作られています。</li>
            <li><strong>袋と出し方</strong>：横浜市と世田谷区は、透明または半透明の袋に入れるよう案内しています。</li>
            <li><strong>天候</strong>：横浜市は、雨の日には古布を出せないと案内しています。</li>
          </ul>
        </div>
      </section>

      <section id="valuable" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />ごみに出す前に値段を確認したい着物
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">当サイトが集計した44種類の落札データでは、平均落札価格の中央値は4,568円でした（2026年12月2日時点の掲載分）。平均が10,000円以上の種類も8種類あります。産地や作家を示す証紙・落款がある着物は、処分の前に<Link href="/articles/certificate-guide/" className="text-[#6b4c8a] underline">証紙の見方</Link>と<Link href="/articles/kimono-market-price/" className="text-[#6b4c8a] underline">落札データ</Link>を確認してください。</p>
          <p className="text-xs text-gray-500 mb-4 leading-relaxed">落札価格は公開オークションで売買が成立した価格で、買取価格ではありません。買取価格は一般に落札価格より低くなります。</p>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">査定額が低くなりやすい理由は<Link href="/articles/kaitori-gakkari/" className="text-[#6b4c8a] underline">着物買取でがっかりする理由</Link>に掲載しています。</p>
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
            <Link href="/articles/kaitori-gakkari/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">着物買取でがっかりする理由</h3>
              <p className="text-xs text-gray-600">44種類の落札データと、店が対象外とする条件から確認します。</p>
            </Link>
            <Link href="/articles/recycle-shop/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">リサイクルショップでの着物買取</h3>
              <p className="text-xs text-gray-600">4社の公式条件を同じ項目で比較します。</p>
            </Link>
            <Link href="/articles/donation/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">着物の寄付</h3>
              <p className="text-xs text-gray-600">寄付を受け入れる団体の例と注意点です。</p>
            </Link>
          </div>
        </div>
      </section>

      <SoubaNote />
    </>
  );
}
