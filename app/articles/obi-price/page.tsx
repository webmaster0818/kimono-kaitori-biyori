import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SoubaNote from "../../components/SoubaNote";

import ThemeArticles from "../../components/ThemeArticles";
export const metadata: Metadata = {
  title: "帯の買取相場｜袋帯・名古屋帯・丸帯の値段と高く売る方法",
  description:
    "帯の買取相場を種類別に解説。袋帯・名古屋帯・博多織の落札データ（件数・平均・最高・取得日）と、丸帯・半幅帯の特徴、西陣織・博多織の証紙の見方、帯を高く売る方法と保管方法をまとめました。",
  alternates: {
    canonical: "https://kimonokaitori-biyori.com/articles/obi-price/",
  },
  openGraph: { images: ["/og-default.png"],
    title: "帯の買取相場｜袋帯・名古屋帯・丸帯の値段と高く売る方法",
    description:
      "袋帯・名古屋帯・丸帯の買取相場と高く売る方法を解説。西陣織・博多織の高額買取情報も。",
    url: "https://kimonokaitori-biyori.com/articles/obi-price/",
    siteName: "着物の買取びより",
    type: "article",
    locale: "ja_JP",
  },
};

const faqs = [
  {
    question: "帯だけでも買い取ってもらえますか？",
    answer:
      "はい、帯だけでも買取対応している業者がほとんどです。公開オークションの平均落札価格は、袋帯（正絹）が約5,014円（直近30日6,842件・2026年11月3日取得）、名古屋帯（正絹）が約4,451円（直近30日2,932件・2026年11月1日取得）でした。買取業者の査定額は、落札価格より低くなるのが一般的です。着物とセットで出すと、トータルの買取額が上がるケースもあります。",
  },
  {
    question: "西陣織の帯はいくらで売れますか？",
    answer:
      "ブランド・作家・証紙の有無・状態によって大きく異なります。このページでは西陣織だけの落札データを掲載していませんが、袋帯（正絹）全体では、直近30日の落札6,842件の平均が約5,014円、単品の最高は607,200円（明綴れ・全通柄の袋帯）でした（2026年11月3日取得）。買取業者の査定額は、落札価格より低くなるのが一般的です。証紙や落款の有無が査定額に影響しますので、必ずご確認ください。",
  },
  {
    question: "博多織の帯の買取相場はどのくらいですか？",
    answer:
      "公開オークションでの博多織（帯）の落札は、直近30日で536件、平均落札価格は約5,735円でした（2026年11月26日取得）。買取業者の査定額は、落札価格より低くなるのが一般的です。「献上柄」の博多帯は定番の人気があります。本場筑前博多織の証紙（博多織工業組合の金ラベル）があれば、品質の証明になります。",
  },
  {
    question: "帯の状態が悪くても買い取ってもらえますか？",
    answer:
      "帯の状態によります。軽いシワや経年による多少の色あせ程度であれば買取対象になることが多く見られます。しかし、大きなシミ・カビ・虫食い・ほつれがある場合は大幅な減額か買取不可になることがあります。特にカビは帯の素材を傷めるため、早めに査定に出すことが大切です。状態が気になる場合は、まず無料査定で確認してみてください。",
  },
  {
    question: "帯と着物はセットで売った方がいいですか？",
    answer:
      "はい、帯と着物をセットで査定に出すと、コーディネートとしての付加価値が認められ、単品合計より高い買取額になるケースが多く見られます。特に同じブランドや作家の着物と帯の組み合わせは高く評価されます。着物を手放す際は、合わせていた帯や帯締め・帯揚げなどの小物もまとめて出すことをおすすめします。",
  },
];

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://kimonokaitori-biyori.com/og-image.png",
  headline: "帯の買取相場｜袋帯・名古屋帯・丸帯の値段と高く売る方法",
  description:
    "袋帯・名古屋帯・丸帯の買取相場と高く売る方法を解説。西陣織・博多織の高額買取情報も。",
  datePublished: "2026-04-15",
  dateModified: "2026-12-29",
  author: { "@type": "Organization", name: "着物の買取びより 編集部", url: "https://kimonokaitori-biyori.com/author/" },
  publisher: {
    "@type": "Organization",
    name: "着物の買取びより",
    url: "https://kimonokaitori-biyori.com",
    logo: {
      "@type": "ImageObject",
      url: "https://kimonokaitori-biyori.com/logo.png",
    },
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://kimonokaitori-biyori.com/articles/obi-price/",
  },
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "ホーム",
      item: "https://kimonokaitori-biyori.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "買取相場",
      item: "https://kimonokaitori-biyori.com/articles/",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "帯の買取相場",
      item: "https://kimonokaitori-biyori.com/articles/obi-price/",
    },
  ],
};

export default function ObiPricePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbStructuredData),
        }}
      />

      <Breadcrumb
        items={[
          { label: "買取相場", href: "/articles/" },
          { label: "帯の買取相場" },
        ]}
      />

      {/* Hero */}
      <section className="py-12 md:py-16 section-primary-light" style={{ backgroundImage: "linear-gradient(135deg, rgba(248,243,250,0.45), rgba(252,248,242,0.40)), url('/images/heroes/obi-price.jpg')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center">
            <span className="inline-block px-4 py-1.5 text-xs font-semibold rounded-full bg-[#6b4c8a] text-white mb-4 tracking-wide">
              2026年最新版
            </span>
            <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-4">
              <span className="text-gradient">帯の買取相場</span>
              <br className="md:hidden" />
              <span className="block mt-2 text-lg md:text-2xl text-gray-700">
                袋帯・名古屋帯・丸帯の値段と高く売る方法
              </span>
            </h1>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              帯は着物と並んで買取価値の高い和装品です。袋帯・名古屋帯・丸帯の種類別相場から、西陣織・博多織の高額買取情報、帯を高く売るための方法まで詳しく解説します。
            </p>
            <p className="mt-3 text-xs text-gray-400">
              最終更新：2026年12月29日
            </p>
          </div>
        </div>
      </section>

      {/* 目次 */}
      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="card">
            <h2 className="text-lg font-bold text-[#6b4c8a] mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-[#c9a76c] rounded-full inline-block" />
              この記事の目次
            </h2>
            <nav>
              <ol className="space-y-2 text-sm">
                <li>
                  <a href="#price-table" className="text-[#6b4c8a] hover:underline">
                    1. 【種類別】帯の買取相場一覧
                  </a>
                </li>
                <li>
                  <a href="#fukuro-obi" className="text-[#6b4c8a] hover:underline">
                    2. 袋帯の買取相場と特徴
                  </a>
                </li>
                <li>
                  <a href="#nagoya-obi" className="text-[#6b4c8a] hover:underline">
                    3. 名古屋帯の買取相場と特徴
                  </a>
                </li>
                <li>
                  <a href="#maru-obi" className="text-[#6b4c8a] hover:underline">
                    4. 丸帯の買取相場と特徴
                  </a>
                </li>
                <li>
                  <a href="#brand" className="text-[#6b4c8a] hover:underline">
                    5. 西陣織・博多織は高額買取
                  </a>
                </li>
                <li>
                  <a href="#set-vs-single" className="text-[#6b4c8a] hover:underline">
                    6. 帯単体 vs 着物セットの買取比較
                  </a>
                </li>
                <li>
                  <a href="#storage" className="text-[#6b4c8a] hover:underline">
                    7. 帯の正しい保管方法
                  </a>
                </li>
                <li>
                  <a href="#tips" className="text-[#6b4c8a] hover:underline">
                    8. 帯を高く売る5つのコツ
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-[#6b4c8a] hover:underline">
                    9. よくある質問
                  </a>
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* 種類別一覧 */}
      <section id="price-table" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            【種類別】帯の買取相場一覧
          </h2>
          <p className="text-sm md:text-base mb-6 leading-relaxed">
            帯にはさまざまな種類があり、用途や需要が異なります。主な帯の特徴と、当サイトで集計した公開オークションの落札データをまとめました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#6b4c8a] text-white">
                  <th className="px-4 py-3 text-left font-semibold rounded-tl-lg">帯の種類</th>
                  <th className="px-4 py-3 text-left font-semibold">用途</th>
                  <th className="px-4 py-3 text-left font-semibold rounded-tr-lg">需要</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">袋帯</td>
                  <td className="px-4 py-3 text-gray-600">フォーマル〜セミフォーマル</td>
                  <td className="px-4 py-3 font-bold text-[#c9a76c]">高い</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">名古屋帯</td>
                  <td className="px-4 py-3 text-gray-600">カジュアル〜セミフォーマル</td>
                  <td className="px-4 py-3 font-bold text-[#6b4c8a]">中程度</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">丸帯</td>
                  <td className="px-4 py-3 text-gray-600">最高格のフォーマル</td>
                  <td className="px-4 py-3 font-bold text-[#c9a76c]">高い</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">半幅帯</td>
                  <td className="px-4 py-3 text-gray-600">カジュアル・浴衣用</td>
                  <td className="px-4 py-3 font-bold text-gray-500">低い</td>
                </tr>
                <tr className="bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] rounded-bl-lg">角帯</td>
                  <td className="px-4 py-3 text-gray-600">男性用</td>
                  <td className="px-4 py-3 font-bold text-gray-500 rounded-br-lg">低い</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            ※ 化繊素材の帯は、正絹の帯と比べて査定額が大幅に下がります。
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead><tr className="bg-[#6b4c8a] text-white"><th className="px-4 py-3 text-left font-semibold">帯の種類</th><th className="px-4 py-3 text-left font-semibold">落札件数</th><th className="px-4 py-3 text-left font-semibold">平均落札価格</th><th className="px-4 py-3 text-left font-semibold">最高落札価格（単品）</th><th className="px-4 py-3 text-left font-semibold">取得日</th></tr></thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">袋帯（正絹）</td>
                  <td className="px-4 py-3 text-gray-700">6,842件（直近30日）</td>
                  <td className="px-4 py-3 font-medium">約5,014円</td>
                  <td className="px-4 py-3 font-medium">607,200円（明綴れ・全通柄の袋帯）</td>
                  <td className="px-4 py-3 text-gray-700">2026年11月3日</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">名古屋帯（正絹）</td>
                  <td className="px-4 py-3 text-gray-700">2,932件（直近30日）</td>
                  <td className="px-4 py-3 font-medium">約4,451円</td>
                  <td className="px-4 py-3 font-medium">352,000円（伊兵衛織の工芸手織・八寸名古屋帯・中古）</td>
                  <td className="px-4 py-3 text-gray-700">2026年11月1日</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">博多織（帯）</td>
                  <td className="px-4 py-3 text-gray-700">536件（直近30日）</td>
                  <td className="px-4 py-3 font-medium">約5,735円</td>
                  <td className="px-4 py-3 font-medium">128,888円（本場筑前博多織・手織工房 小森久の草木染の袋帯・2026年10月3日落札）。上位は八寸名古屋帯と袋帯で、ストア出品が多くを占めます。</td>
                  <td className="px-4 py-3 text-gray-700">2026年11月26日</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            出典：オークファン（aucfan.com）・Yahoo!オークション落札相場。丸帯・半幅帯・角帯の落札データは、このページには掲載していません。落札価格は公開オークションで売買が成立した価格で、買取業者の査定額とは異なります。業者の手数料や利益が差し引かれるため、査定額は落札価格より低くなるのが一般的です。集計の条件と他の種類の落札価格は<Link href="/articles/kimono-market-price/#furisode-tomesode" className="text-[#6b4c8a] underline">種類別の実売データ一覧</Link>に掲載しています。
          </p>
        </div>
      </section>

      {/* 袋帯 */}
      <section id="fukuro-obi" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            袋帯の買取相場と特徴
          </h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed">
            <p>
              袋帯は、結婚式・入学式・お茶会などフォーマルな場面で使われる帯です。表と裏が別々の生地で仕立てられており、二重太鼓に結ぶのが一般的です。帯の中でも<strong>最も需要が高く、買取価格も高め</strong>です。
            </p>
            <p>
              袋帯（正絹）の平均落札価格は<strong>約5,014円</strong>（直近30日6,842件・2026年11月3日取得）です。人間国宝の作品や、作家・工房の名前がある帯は、平均を大きく上回る価格で落札されています。
            </p>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#c9a76c] text-white">
                  <th className="px-4 py-3 text-left font-semibold rounded-tl-lg">袋帯の種類</th>
                  <th className="px-4 py-3 text-left font-semibold rounded-tr-lg">特徴</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">一般的な正絹袋帯</td>
                  <td className="px-4 py-3 text-gray-700">量産品、呉服店のセット品など</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">西陣織の袋帯</td>
                  <td className="px-4 py-3 text-gray-700">西陣織証紙付き。品質保証あり</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">龍村美術織物</td>
                  <td className="px-4 py-3 text-gray-700">最高級ブランド。美術品クラス</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">川島織物</td>
                  <td className="px-4 py-3 text-gray-700">老舗の名門ブランド</td>
                </tr>
                <tr className="bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] rounded-bl-lg">人間国宝・作家物</td>
                  <td className="px-4 py-3 text-gray-700 rounded-br-lg">北村武資、喜多川平朗など</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 名古屋帯 */}
      <section id="nagoya-obi" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            名古屋帯の買取相場と特徴
          </h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed">
            <p>
              名古屋帯は、カジュアルからセミフォーマルまで幅広く使える帯です。袋帯より幅が狭く、一重太鼓に結ぶのが基本です。日常的に着物を着る方に人気があります。名古屋帯（正絹）の平均落札価格は<strong>約4,451円</strong>（直近30日2,932件・2026年11月1日取得）です。
            </p>
            <p>
              袋帯と比べると平均落札価格はやや低めですが、博多織や西陣織のブランド品、作家物の手描き名古屋帯は高額査定が期待できます。
            </p>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#c9a76c] text-white">
                  <th className="px-4 py-3 text-left font-semibold rounded-tl-lg">名古屋帯の種類</th>
                  <th className="px-4 py-3 text-left font-semibold rounded-tr-lg">特徴</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">一般的な正絹名古屋帯</td>
                  <td className="px-4 py-3 text-gray-700">量産品、カジュアル向け</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">博多織名古屋帯</td>
                  <td className="px-4 py-3 text-gray-700">献上柄が定番人気</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">西陣織名古屋帯</td>
                  <td className="px-4 py-3 text-gray-700">織りの技術が高く評価される</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">手描き友禅名古屋帯</td>
                  <td className="px-4 py-3 text-gray-700">一点物の手描き作品</td>
                </tr>
                <tr className="bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] rounded-bl-lg">作家物名古屋帯</td>
                  <td className="px-4 py-3 text-gray-700 rounded-br-lg">有名作家の落款付き</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 丸帯 */}
      <section id="maru-obi" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            丸帯の買取相場と特徴
          </h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed">
            <p>
              丸帯は帯の中でも最も格式が高く、かつては花嫁衣装や最高礼装に使われていた帯です。現在は生産量が少なく、アンティーク品として<strong>コレクター需要が高い</strong>のが特徴です。
            </p>
            <p>
              大正〜昭和初期の状態の良い丸帯は、アンティーク品として高い評価を受けます。丸帯だけの落札データは、このページには掲載していません。
            </p>
          </div>

          <div className="mt-6 bg-white border border-[#e8ddd0] rounded-xl p-5">
            <h3 className="font-bold text-[#6b4c8a] mb-3 text-base">丸帯が高く売れる理由</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-[#c9a76c] mt-0.5">&#9670;</span>
                <span><strong>希少性</strong>：現在はほとんど生産されておらず、流通量が限られている</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#c9a76c] mt-0.5">&#9670;</span>
                <span><strong>技術の高さ</strong>：表裏両面に柄が織り込まれており、非常に手間がかかる</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#c9a76c] mt-0.5">&#9670;</span>
                <span><strong>コレクター需要</strong>：アンティーク和装のコレクターに人気</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#c9a76c] mt-0.5">&#9670;</span>
                <span><strong>素材の良さ</strong>：重厚な正絹で織られており、素材自体の価値が高い</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#6b4c8a] text-white">
                  <th className="px-4 py-3 text-left font-semibold rounded-tl-lg">丸帯の状態</th>
                  <th className="px-4 py-3 text-left font-semibold rounded-tr-lg">備考</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-green-600">美品・状態良好</td>
                  <td className="px-4 py-3 text-gray-700">シミ・色あせなし。高い評価が期待できる</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#c9a76c]">並品・多少の経年劣化</td>
                  <td className="px-4 py-3 text-gray-700">軽いシミ・色あせあり</td>
                </tr>
                <tr className="bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-red-500 rounded-bl-lg">状態が悪い</td>
                  <td className="px-4 py-3 text-gray-700 rounded-br-lg">大きなシミ・虫食いあり</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 西陣織・博多織 */}
      <section id="brand" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            西陣織・博多織は高額買取
          </h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed">
            <p>
              帯の産地ブランドとして最も知名度が高いのが<strong>西陣織</strong>（京都）と<strong>博多織</strong>（福岡）です。いずれも数百年の歴史を持つ伝統的な織物で、証紙付きの本物であれば高額買取が期待できます。
            </p>
          </div>

          <div className="mt-6 grid md:grid-cols-2 gap-5">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-3 text-lg">西陣織</h3>
              <p className="text-sm leading-relaxed text-gray-700">
                京都の西陣地区で生産される高級織物。金糸・銀糸を使った豪華な柄が特徴で、フォーマルな袋帯の多くが西陣織です。「西陣織工業組合」発行の証紙が品質保証の証です。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-3 text-lg">博多織</h3>
              <p className="text-sm leading-relaxed text-gray-700">
                福岡県博多で生産される織物。しっかりとした締め心地が特徴で、「献上柄」（独鈷と華皿の柄）が定番です。「本場筑前博多織」の証紙（金・銀・紫ラベル）が品質の証です。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 単体vsセット */}
      <section id="set-vs-single" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            帯単体 vs 着物セットの買取比較
          </h2>
          <p className="text-sm md:text-base mb-6 leading-relaxed">
            帯は単体でも買取可能ですが、着物とセットで出した方がトータルの買取額が高くなるケースが多く見られます。以下に売り方ごとの違いをまとめました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#6b4c8a] text-white">
                  <th className="px-4 py-3 text-left font-semibold rounded-tl-lg">売り方</th>
                  <th className="px-4 py-3 text-left font-semibold">メリット</th>
                  <th className="px-4 py-3 text-left font-semibold">デメリット</th>
                  <th className="px-4 py-3 text-left font-semibold rounded-tr-lg">期待できる買取額</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">帯単体で売る</td>
                  <td className="px-4 py-3 text-gray-700">手軽。不要な帯だけ処分できる</td>
                  <td className="px-4 py-3 text-gray-700">セットより総額が低くなりがち</td>
                  <td className="px-4 py-3">帯のみの査定額</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">着物とセットで売る</td>
                  <td className="px-4 py-3 text-gray-700">コーディネート付加価値で増額</td>
                  <td className="px-4 py-3 text-gray-700">着物も手放す必要がある</td>
                  <td className="px-4 py-3 font-medium text-[#c9a76c]">単品合計より高くなる場合がある</td>
                </tr>
                <tr className="bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] rounded-bl-lg">帯＋小物セット</td>
                  <td className="px-4 py-3 text-gray-700">小物にも値段がつく</td>
                  <td className="px-4 py-3 text-gray-700">小物単体は低額</td>
                  <td className="px-4 py-3 font-medium rounded-br-lg">小物分がプラスされる</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* 保管方法 */}
      <section id="storage" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            帯の正しい保管方法
          </h2>
          <p className="text-sm md:text-base mb-6 leading-relaxed">
            帯の買取価格は保管状態に大きく左右されます。少しでも良い状態で査定に出すために、正しい保管方法を押さえておいてください。
          </p>

          <div className="grid md:grid-cols-2 gap-5">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-green-600 mb-3">正しい保管方法</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">&#10003;</span>
                  <span><strong>たとう紙に包む</strong>：湿気を吸収し、帯を保護する。1〜2年ごとに交換</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">&#10003;</span>
                  <span><strong>桐たんすに保管</strong>：桐の調湿効果でカビ・虫食いを防止</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">&#10003;</span>
                  <span><strong>防湿剤を入れる</strong>：シリカゲルなど吸湿剤を一緒に保管</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">&#10003;</span>
                  <span><strong>定期的に風通し</strong>：年に1〜2回、日陰で虫干しを行う</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">&#10003;</span>
                  <span><strong>折りジワに注意</strong>：帯板を入れて平らに保管する</span>
                </li>
              </ul>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-red-600 mb-3">避けるべきこと</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">&#10007;</span>
                  <span><strong>ビニール袋での保管</strong>：通気性がなく、カビの原因に</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">&#10007;</span>
                  <span><strong>直射日光</strong>：色あせ・退色の原因になる</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">&#10007;</span>
                  <span><strong>湿度の高い場所</strong>：押入れの奥や地下室は避ける</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">&#10007;</span>
                  <span><strong>防虫剤の直接接触</strong>：変色や生地の傷みの原因に</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">&#10007;</span>
                  <span><strong>長期間の放置</strong>：定期的な状態確認が大切</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 高く売るコツ */}
      <section id="tips" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            帯を高く売る5つのコツ
          </h2>
          <div className="space-y-5">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">
                コツ1：証紙を必ず添える
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                西陣織の証紙、博多織のラベル（金・銀・紫）、その他産地証紙は帯の価値を証明する重要な書類です。たとう紙の中や購入時の箱を確認し、必ず帯と一緒に査定に出してください。証紙の有無で査定額が変わることがあります。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">
                コツ2：着物専門の買取業者に依頼
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                帯の価値を正しく評価するには、西陣織や博多織のブランドを見分ける知識が必要です。リサイクルショップでは一律の価格で査定されることもありますが、着物専門の業者であれば、産地やブランドを踏まえた評価が期待できます。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">
                コツ3：着物とセットで出す
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                着物と帯をコーディネートで揃えてセットで出すと、単品合計よりも高い買取額が期待できます。特にフォーマルな着物（訪問着・留袖・振袖）と合わせた袋帯はセット価値が高い傾向があります。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">
                コツ4：複数業者で相見積もり
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                帯の査定基準は業者によって異なります。特に高級ブランドの帯は、業者間で査定額に差がつくことがあります。3社以上の無料査定を利用して、最も高い金額を提示した業者に売ってください。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">
                コツ5：早めに売る
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                帯は時間が経つほどシミ・カビ・色あせのリスクが高まります。特に正絹の帯は湿気に弱いため、使わないと決めたら早めに査定に出すことが高額買取のポイントです。保管状態が悪化すると、査定額が下がる原因になります。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 帯のほうが着物より高く売れるケース */}
      <section id="obi-higher" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="text-lg md:text-xl font-bold mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-[#c9a76c] rounded-full inline-block" />
            帯のほうが着物より高く売れるケース
          </h3>
          <p className="text-sm md:text-base mb-6 leading-relaxed">
            実は、帯が着物本体よりも高額で買い取られるケースは珍しくありません。特に以下の名門ブランドの帯は、着物を上回る買取価格になることがあります。
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h4 className="font-bold text-[#6b4c8a] mb-2 text-base">
                西陣織の袋帯（特に人間国宝・北村武資作品）
              </h4>
              <p className="text-sm leading-relaxed text-gray-700">
                人間国宝・北村武資氏の作品は「経錦（たてにしき）」や「羅（ら）」の技法で知られ、袋帯のなかでも高い評価を受けます。西陣織の中でも最高峰に位置づけられ、コレクター需要も高いため、着物本体を大きく上回る価格になるケースがあります。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h4 className="font-bold text-[#6b4c8a] mb-2 text-base">
                龍村美術織物の帯
              </h4>
              <p className="text-sm leading-relaxed text-gray-700">
                「龍村」ブランドの帯は美術品としての価値も高く、正倉院文様や名物裂の復元織物などは特に高く評価されます。状態の良い袋帯は高額査定が期待できます。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h4 className="font-bold text-[#6b4c8a] mb-2 text-base">
                川島織物の帯
              </h4>
              <p className="text-sm leading-relaxed text-gray-700">
                明治創業の老舗・川島織物（現 川島織物セルコン）の帯も高い評価を受けています。特に綴れ織の帯や、皇室御用達の実績を持つ格式高い帯は安定した需要があります。
              </p>
            </div>
          </div>
          <div className="mt-6 bg-[#faf8f5] border border-[#e8ddd0] rounded-xl p-5">
            <h4 className="font-bold text-[#6b4c8a] mb-2 text-base">帯が高く売れる理由</h4>
            <ul className="text-sm leading-relaxed text-gray-700 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-[#c9a76c] font-bold shrink-0">●</span>
                <span><strong>汎用性が高い：</strong>帯は複数の着物に合わせて使えるため、着物よりも実用的な需要がある</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#c9a76c] font-bold shrink-0">●</span>
                <span><strong>保管状態が良い場合が多い：</strong>帯は着物に比べて折りジワや汗ジミが付きにくく、状態が良いまま保管されていることが多い</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#c9a76c] font-bold shrink-0">●</span>
                <span><strong>名門ブランドの帯は需要が安定：</strong>西陣織や龍村美術織物などのブランド帯は常に一定の需要があり、買取価格が下がりにくい</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            よくある質問
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="bg-white border border-[#e8ddd0] rounded-xl overflow-hidden group"
              >
                <summary className="px-5 py-4 cursor-pointer font-semibold text-sm md:text-base hover:bg-[#faf8f5] transition-colors list-none flex items-center justify-between">
                  <span className="flex items-center gap-3">
                    <span className="text-[#c9a76c] font-bold text-lg">Q.</span>
                    {faq.question}
                  </span>
                  <span className="text-[#6b4c8a] text-xl ml-4 group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <div className="px-5 pb-4 text-sm leading-relaxed text-gray-700 border-t border-[#e8ddd0] pt-4">
                  <span className="text-[#6b4c8a] font-bold mr-1">A.</span>
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 関連ページ */}
      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            関連ページ
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Link
              href="/ranking/"
              className="card hover:border-[#6b4c8a] transition-colors group block"
            >
              <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] mb-2 text-sm">
                着物買取おすすめランキング
              </h3>
              <p className="text-xs text-gray-600">
                買取大吉・ウリエルなどおすすめ5社を比較。口コミ・評判・買取実績まで。
              </p>
            </Link>
            <Link
              href="/articles/kimono-market-price/"
              className="card hover:border-[#6b4c8a] transition-colors group block"
            >
              <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] mb-2 text-sm">
                着物買取の相場一覧
              </h3>
              <p className="text-xs text-gray-600">
                振袖・訪問着・留袖・紬など種類別の買取価格をまとめた総合ガイド。
              </p>
            </Link>
            <Link
              href="/articles/oshima-tsumugi/"
              className="card hover:border-[#6b4c8a] transition-colors group block"
            >
              <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] mb-2 text-sm">
                大島紬の買取相場
              </h3>
              <p className="text-xs text-gray-600">
                泥染め・藍大島・白大島など種類別の特徴と、落札データ・高く売るコツを解説。
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 section-primary-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-xl md:text-2xl font-bold mb-4">
            帯の買取相場を確認したら、無料査定へ
          </h2>
          <p className="text-sm md:text-base text-gray-600 mb-6 max-w-2xl mx-auto leading-relaxed">
            帯の買取相場はあくまで目安です。ブランド・作家・状態によって実際の査定額は大きく異なります。着物専門の買取業者に無料査定を依頼して、お手持ちの帯の正確な価値をご確認ください。
          </p>
          <Link href="/ranking/" className="btn-cta text-base">
            おすすめ買取業者ランキングを見る
          </Link>
        </div>
      </section>

      <SoubaNote />
      <ThemeArticles current="/articles/obi-price/" />
    </>
  );
}
