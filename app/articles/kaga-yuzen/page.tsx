import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SoubaNote from "../../components/SoubaNote";

export const metadata: Metadata = {
  title: "加賀友禅の買取相場｜木村雨山・由水十久など作家別の落札価格【2026年12月】",
  description:
    "加賀友禅の落札相場を種類別・作家別に掲載。直近30日の落札は118件・平均22,054円、単品の最高は660,000円（初代 由水十久の訪問着）。木村雨山・矢田博・毎田仁郎などの落札例と、証紙・落款の見方をまとめました。",
  alternates: {
    canonical:
      "https://kimonokaitori-biyori.com/articles/kaga-yuzen/",
  },
  openGraph: { images: ["/og-default.png"],
    title: "加賀友禅の買取相場｜木村雨山・由水十久など作家別の落札価格【2026年12月】",
    description:
      "加賀友禅の種類別・作家別の落札価格と、証紙・落款の見方をまとめました。",
    url: "https://kimonokaitori-biyori.com/articles/kaga-yuzen/",
    siteName: "着物の買取びより",
    type: "article",
    locale: "ja_JP",
  },
};

const faqs = [
  {
    question: "加賀友禅はどのくらいの価格で買い取ってもらえますか？",
    answer:
      "公開オークションの落札価格は、直近30日で118件・平均22,054円でした（2026年12月24日取得）。単品の最高は初代 由水十久の訪問着の660,000円で、作家や種類によって大きな差があります。買取業者の査定額は、業者の利益や販売コストが差し引かれるため、落札価格より低くなるのが一般的です。",
  },
  {
    question: "加賀友禅と京友禅の見分け方を教えてください。",
    answer:
      "加賀友禅と京友禅は染色技法に大きな違いがあります。加賀友禅は「加賀五彩」と呼ばれる藍・臙脂・黄土・草・古代紫の5色を基調とし、「虫食い」表現や「先ぼかし」が特徴です。一方、京友禅は金箔や刺繍を多用した華やかな仕上がりが特徴です。最も確実な見分け方は、証紙で産地を確認することです。加賀友禅には加賀染振興協会が発行する証紙が付きます。",
  },
  {
    question: "作家がわからない加賀友禅でも買い取ってもらえますか？",
    answer:
      "はい、作家がわからなくても買取は可能です。加賀友禅には落款（作家のサイン・印）が入っているのが一般的で、専門の査定員であれば落款から作家を特定できます。落款がない場合でも、証紙や購入時の資料が残っていれば、産地を確かめる手がかりになります。",
  },
  {
    question: "加賀友禅の証紙はどこに付いていますか？",
    answer:
      "加賀友禅の証紙は、反物の端（耳）に貼り付けられている場合と、購入時のたとう紙や箱に一緒に入れられている場合があります。加賀染振興協会が発行する証紙には「加賀友禅」の文字と協会のマークが記載されています。仕立て済みの着物の場合は、証紙が切り取られていることもありますが、たとう紙の中に別途保管されていることが多く見られます。",
  },
  {
    question: "加賀友禅を高く売るベストなタイミングはありますか？",
    answer:
      "加賀友禅は季節による価格変動は比較的少ないですが、強いて言えば秋〜冬にかけて需要がやや高まる傾向があります。訪問着や留袖は結婚式シーズン（春・秋）の前に需要が高まることもあります。ただし、最も重要なのはタイミングよりも「状態」です。保管状態が良いうちに早めに査定に出すことが、高額買取のカギです。",
  },
];

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://kimonokaitori-biyori.com/og-image.png",
  headline:
    "加賀友禅の買取相場｜作家別の落札価格と高く売る方法",
  description:
    "加賀友禅の種類別・作家別の落札価格と、証紙・落款の見方をまとめました。",
  datePublished: "2026-04-16",
  dateModified: "2026-12-24",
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
    "@id":
      "https://kimonokaitori-biyori.com/articles/kaga-yuzen/",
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
      name: "加賀友禅",
      item: "https://kimonokaitori-biyori.com/articles/kaga-yuzen/",
    },
  ],
};

const datasetStructuredData = {"@context": "https://schema.org", "@type": "Dataset", "name": "加賀友禅の実売相場データ（公開オークション落札相場）", "description": "加賀友禅について、公開オークション（Yahoo!オークションの落札相場）で実際に売買が成立した落札件数・平均落札価格・最高落札価格を集計した実売データ（一次情報）です。買取業者の査定額ではなく、個人間取引で成立した実売価格の集計値です。", "creator": {"@type": "Organization", "name": "着物の買取びより", "url": "https://kimonokaitori-biyori.com"}, "publisher": {"@type": "Organization", "name": "着物の買取びより", "url": "https://kimonokaitori-biyori.com"}, "isBasedOn": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E5%8A%A0%E8%B3%80%E5%8F%8B%E7%A6%85/0/", "variableMeasured": ["落札件数", "平均落札価格", "最高落札価格"], "measurementTechnique": "公開オークションの落札相場ページの手動集計（推定値・出典不明の数値は不採用）", "temporalCoverage": "P180D", "dateModified": "2026-12-24", "url": "https://kimonokaitori-biyori.com/articles/kaga-yuzen/#price-by-type", "isAccessibleForFree": true};

export default function KagaYuzenPage() {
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetStructuredData) }}
      />

      <Breadcrumb
        items={[
          { label: "買取相場", href: "/articles/" },
          { label: "加賀友禅" },
        ]}
      />

      {/* Hero */}
      <section className="py-12 md:py-16 section-primary-light" style={{ backgroundImage: "linear-gradient(135deg, rgba(248,243,250,0.45), rgba(252,248,242,0.40)), url('/images/heroes/kaga-yuzen.jpg')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center">
            <span className="inline-block px-4 py-1.5 text-xs font-semibold rounded-full bg-[#6b4c8a] text-white mb-4 tracking-wide">
              伝統的工芸品
            </span>
            <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-4">
              <span className="text-gradient">加賀友禅の買取相場</span>
              <br className="md:hidden" />
              <span className="block mt-2 text-lg md:text-2xl text-gray-700">
                作家別の落札価格と高く売る方法
              </span>
            </h1>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              加賀友禅は石川県金沢市を代表する染色工芸品です。「加賀五彩」の美しい色使いと「虫食い」表現が特徴です。公開オークションの落札は直近30日で118件、平均22,054円、単品の最高は初代 由水十久の訪問着の660,000円でした（2026年12月24日取得）。種類別・作家別の落札価格と、売るときに確認したい証紙・落款の見方をまとめます。
            </p>
            <p className="mt-3 text-xs text-gray-400">
              最終更新：2026年12月24日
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
                  <a href="#about" className="text-[#6b4c8a] hover:underline">
                    1. 加賀友禅とは？五彩と虫食いの美
                  </a>
                </li>
                <li>
                  <a
                    href="#price-by-type"
                    className="text-[#6b4c8a] hover:underline"
                  >
                    2. 【種類別】加賀友禅の落札相場
                  </a>
                </li>
                <li>
                  <a href="#artist" className="text-[#6b4c8a] hover:underline">
                    3. 【作家別】木村雨山・由水十久などの落札価格
                  </a>
                </li>
                <li>
                  <a
                    href="#comparison"
                    className="text-[#6b4c8a] hover:underline"
                  >
                    4. 加賀友禅と京友禅の違い
                  </a>
                </li>
                <li>
                  <a
                    href="#certificate"
                    className="text-[#6b4c8a] hover:underline"
                  >
                    5. 加賀染振興協会の証紙と落款
                  </a>
                </li>
                <li>
                  <a href="#tips" className="text-[#6b4c8a] hover:underline">
                    6. 加賀友禅を高く売るポイント
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-[#6b4c8a] hover:underline">
                    7. よくある質問
                  </a>
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* 加賀友禅とは */}
      <section id="about" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            加賀友禅とは？五彩と虫食いの美
          </h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed">
            <p>
              加賀友禅（かがゆうぜん）は、石川県金沢市を中心に生産される日本を代表する染色工芸品です。江戸時代中期に宮崎友禅斎が確立した友禅染の技法を基盤としつつ、加賀藩独自の美意識が融合して発展しました。1975年に国の伝統的工芸品に指定されています。
            </p>
            <p>
              加賀友禅の最大の特徴は、<strong>「加賀五彩」</strong>と呼ばれる5つの基調色を使った優雅な色使いです。藍（あい）・臙脂（えんじ）・黄土（おうど）・草（くさ）・古代紫（こだいむらさき）の5色を基調とし、写実的な花鳥風月の図案を繊細に描き出します。
            </p>
            <p>
              もうひとつの大きな特徴が<strong>「虫食い」</strong>表現です。葉に虫が食った跡を意図的に描くことで、自然のありのままの姿を表現します。また、「先ぼかし」と呼ばれる技法で葉の先端から色を入れ、外側に向かってグラデーションをつけるのも加賀友禅ならではの技法です。
            </p>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5 mt-4">
              <h3 className="font-bold text-[#6b4c8a] mb-3">
                加賀友禅の主な特徴
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#c9a76c] mt-0.5">&#9670;</span>
                  <span>
                    「加賀五彩」（藍・臙脂・黄土・草・古代紫）の上品な色使い
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#c9a76c] mt-0.5">&#9670;</span>
                  <span>
                    「虫食い」表現で自然の美を写実的に描く
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#c9a76c] mt-0.5">&#9670;</span>
                  <span>
                    「先ぼかし」で葉先から外側へグラデーションを施す
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#c9a76c] mt-0.5">&#9670;</span>
                  <span>
                    刺繍や金箔はほとんど使わず、染色のみで表現する
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#c9a76c] mt-0.5">&#9670;</span>
                  <span>
                    作家が下絵から仕上げまで一貫して手がける「一人制作」が基本
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 種類別相場 */}
      <section id="price-by-type" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            【種類別】加賀友禅の落札相場
          </h2>
          <p className="text-sm md:text-base mb-6 leading-relaxed">
            公開オークションで売買が成立した落札価格を、2026年12月24日に集計しました。買取業者の査定額ではありません。業者の利益や販売コストが差し引かれるため、査定額は落札価格より低くなるのが一般的です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead><tr className="bg-[#6b4c8a] text-white"><th className="px-4 py-3 text-left font-semibold">種類</th><th className="px-4 py-3 text-left font-semibold">落札件数</th><th className="px-4 py-3 text-left font-semibold">平均落札価格</th><th className="px-4 py-3 text-left font-semibold">最高落札価格（単品）</th></tr></thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">加賀友禅（全体）</td>
                  <td className="px-4 py-3 text-gray-700">118件（直近30日）</td>
                  <td className="px-4 py-3 font-medium">22,054円</td>
                  <td className="px-4 py-3 font-medium">660,000円<span className="block text-xs text-gray-500 font-normal">初代 由水十久の訪問着・2026年12月18日落札</span></td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">訪問着</td>
                  <td className="px-4 py-3 text-gray-700">38件（直近30日）</td>
                  <td className="px-4 py-3 font-medium">48,020円</td>
                  <td className="px-4 py-3 font-medium">660,000円<span className="block text-xs text-gray-500 font-normal">初代 由水十久の訪問着（全体の行と同じ出品）・2026年12月18日落札</span></td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">留袖</td>
                  <td className="px-4 py-3 text-gray-700">24件（直近30日）</td>
                  <td className="px-4 py-3 font-medium">7,985円</td>
                  <td className="px-4 py-3 font-medium">275,000円<span className="block text-xs text-gray-500 font-normal">東藤岳の色留袖（お引きずり）・2026年10月19日落札</span></td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">帯</td>
                  <td className="px-4 py-3 text-gray-700">7件（直近30日）</td>
                  <td className="px-4 py-3 font-medium">15,608円</td>
                  <td className="px-4 py-3 font-medium">77,000円<span className="block text-xs text-gray-500 font-normal">由水煌人の塩瀬名古屋帯・2026年7月23日落札</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            出典：件数・平均は<a href="https://aucfan.com/intro/q-~b2c3b2eccda7c1b5/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">オークファン（aucfan.com）</a>の落札相場ページの表示値、最高は<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E5%8A%A0%E8%B3%80%E5%8F%8B%E7%A6%85/0/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">Yahoo!オークションの落札相場</a>（過去約180日）を価格の高い順に確認した単品の最上位です。まとめ売りとフリマ出品は除いています。いずれも2026年12月24日取得。
          </p>
        </div>
      </section>

      {/* 作家別価格表 */}
      <section id="artist" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            【作家別】木村雨山・由水十久などの落札価格
          </h2>
          <p className="text-sm md:text-base leading-relaxed">
            過去約180日の落札一覧から、作家名が出品名に入っている単品を高い順に確認しました。同じ作家でも、着物か帯か、図案や状態によって価格に大きな差があります。人間国宝の木村雨山の作品も、この期間で確認できた最高は88,000円の黒留袖でした。
          </p>
          <div className="overflow-x-auto mt-6">
            <table className="w-full border-collapse text-sm">
              <thead><tr className="bg-[#c9a76c] text-white"><th className="px-4 py-3 text-left font-semibold">作家名</th><th className="px-4 py-3 text-left font-semibold">落札例（単品）</th><th className="px-4 py-3 text-left font-semibold">出典</th></tr></thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white align-top">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] whitespace-nowrap">木村雨山（人間国宝）</td>
                  <td className="px-4 py-3 text-gray-700"><ul className="space-y-1"><li>88,000円：黒留袖・2026年9月18日落札</li><li>59,400円：名古屋帯（木村雨山 画・吉田芳彩 作）・2026年8月4日落札</li><li>45,526円：付下げ（しつけ付き）・2026年12月5日落札</li></ul></td>
                  <td className="px-4 py-3 whitespace-nowrap"><a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E6%9C%A8%E6%9D%91%E9%9B%A8%E5%B1%B1/0/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">落札一覧</a></td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white align-top">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] whitespace-nowrap">由水十久（初代）</td>
                  <td className="px-4 py-3 text-gray-700"><ul className="space-y-1"><li>660,000円：訪問着・2026年12月18日落札</li></ul></td>
                  <td className="px-4 py-3 whitespace-nowrap"><a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E7%94%B1%E6%B0%B4%E5%8D%81%E4%B9%85/0/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">落札一覧</a></td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white align-top">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] whitespace-nowrap">由水十久（二代目）</td>
                  <td className="px-4 py-3 text-gray-700"><ul className="space-y-1"><li>389,400円：道中着・2026年12月4日落札</li><li>275,000円：訪問着・2026年12月7日落札</li><li>110,000円：訪問着・2026年9月15日落札</li></ul></td>
                  <td className="px-4 py-3 whitespace-nowrap"><a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E7%94%B1%E6%B0%B4%E5%8D%81%E4%B9%85/0/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">落札一覧</a></td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white align-top">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] whitespace-nowrap">矢田博</td>
                  <td className="px-4 py-3 text-gray-700"><ul className="space-y-1"><li>330,000円：振袖・2026年11月13日落札</li><li>37,400円：黒留袖（未使用）・2026年8月18日落札</li></ul></td>
                  <td className="px-4 py-3 whitespace-nowrap"><a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E7%9F%A2%E7%94%B0%E5%8D%9A/0/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">落札一覧</a></td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white align-top">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] whitespace-nowrap">毎田仁郎</td>
                  <td className="px-4 py-3 text-gray-700"><ul className="space-y-1"><li>198,000円：振袖・2026年8月22日落札</li><li>30,800円：訪問着（未使用）・2026年9月17日落札</li></ul></td>
                  <td className="px-4 py-3 whitespace-nowrap"><a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E6%AF%8E%E7%94%B0%E4%BB%81%E9%83%8E/0/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">落札一覧</a></td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white align-top">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] whitespace-nowrap">柿本市郎</td>
                  <td className="px-4 py-3 text-gray-700"><ul className="space-y-1"><li>49,800円：訪問着（未着用）・2026年10月19日落札</li><li>39,050円：訪問着・2026年11月10日落札</li><li>32,670円：色留袖・2026年12月5日落札</li></ul></td>
                  <td className="px-4 py-3 whitespace-nowrap"><a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E6%9F%BF%E6%9C%AC%E5%B8%82%E9%83%8E/0/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">落札一覧</a></td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white align-top">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] whitespace-nowrap">中町博志</td>
                  <td className="px-4 py-3 text-gray-700"><ul className="space-y-1"><li>36,634円：訪問着・2026年10月26日落札</li><li>34,470円：名古屋帯・2026年10月24日落札</li><li>27,135円：黒留袖（未使用）・2026年10月24日落札</li></ul></td>
                  <td className="px-4 py-3 whitespace-nowrap"><a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E4%B8%AD%E7%94%BA%E5%8D%9A%E5%BF%97/0/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">落札一覧</a></td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white align-top">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] whitespace-nowrap">百貫華峰</td>
                  <td className="px-4 py-3 text-gray-700"><ul className="space-y-1"><li>26,400円：袋帯（監修）・2026年8月10日落札</li><li>9,163円：色留袖・2026年9月12日落札</li><li>7,305円：黒留袖・2026年12月9日落札</li></ul></td>
                  <td className="px-4 py-3 whitespace-nowrap"><a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E7%99%BE%E8%B2%AB%E8%8F%AF%E5%B3%B0/0/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">落札一覧</a></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            出典：Yahoo!オークションの落札相場（2026年12月24日取得）。作家名・未使用などの状態は出品者の記載によるもので、当サイトが真贋を確認したものではありません。落札例は件数が少なく、査定額を保証するものでもありません。
          </p>
          <p className="text-sm md:text-base leading-relaxed mt-6">
            木村雨山（きむら うざん、1891-1977）は、1955年に「友禅」の重要無形文化財保持者（人間国宝）に認定された作家です。作品を売るときは、落款・証紙・共箱など、作者を確かめられるものをそろえたうえで、作家物を扱う複数の業者に査定を依頼してください。
          </p>
          <div className="mt-6 bg-white border border-[#e8ddd0] rounded-xl p-5">
            <p className="text-sm leading-relaxed">
              <strong className="text-[#6b4c8a]">ポイント：</strong>
              加賀友禅の作家を特定するには、着物の衿先（えりさき）付近にある<strong>「落款」（らっかん）</strong>を確認します。落款は作家独自のサイン・印で、加賀染振興協会に登録されています。落款がわからない場合でも、着物専門の査定員であれば画風や技法から作家を推定できることがあります。
            </p>
          </div>
        </div>
      </section>

      {/* 加賀友禅vs京友禅 */}
      <section id="comparison" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            加賀友禅と京友禅の違い
          </h2>
          <p className="text-sm md:text-base mb-6 leading-relaxed">
            友禅染には大きく「加賀友禅」「京友禅」「東京友禅」の3種類がありますが、特に混同されやすいのが加賀友禅と京友禅です。買取においても、どちらの友禅かで価格が変わることがあります。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#6b4c8a] text-white">
                  <th className="px-4 py-3 text-left font-semibold rounded-tl-lg">
                    比較項目
                  </th>
                  <th className="px-4 py-3 text-left font-semibold">
                    加賀友禅
                  </th>
                  <th className="px-4 py-3 text-left font-semibold rounded-tr-lg">
                    京友禅
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">
                    産地
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    石川県金沢市
                  </td>
                  <td className="px-4 py-3 text-gray-700">京都府</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">
                    色使い
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    加賀五彩（藍・臙脂・黄土・草・古代紫）
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    多彩で華やか。金箔・銀箔も使用
                  </td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">
                    図案
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    写実的な花鳥風月。自然をありのままに描く
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    図案化・デザイン化された華やかな柄
                  </td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">
                    特徴的技法
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    虫食い・先ぼかし
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    金箔・刺繍・たたき染め
                  </td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">
                    制作体制
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    一人制作が基本
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    分業制が一般的
                  </td>
                </tr>
                <tr className="bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] rounded-bl-lg">
                    印象
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    落ち着いた上品さ・侘びの美
                  </td>
                  <td className="px-4 py-3 text-gray-700 rounded-br-lg">
                    華やかさ・豪華さ
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 bg-[#faf8f5] border border-[#e8ddd0] rounded-xl p-5">
            <p className="text-sm leading-relaxed text-gray-700">
              <strong className="text-[#6b4c8a]">
                買取価格への影響：
              </strong>
              一般的に、加賀友禅と京友禅で大きな買取価格の差はありませんが、加賀友禅は「一人制作」のため作家の個性が色濃く反映され、有名作家物の場合は加賀友禅のほうが高額になる傾向があります。京友禅は分業制のため、有名ブランド（千總、龍村美術織物など）の作品が高額査定となります。いずれの場合も、証紙と落款の有無が買取価格に決定的な影響を与えます。
            </p>
          </div>
        </div>
      </section>

      {/* 証紙と落款 */}
      <section id="certificate" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            加賀染振興協会の証紙と落款
          </h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed">
            <p>
              加賀友禅の買取では、<strong>加賀染振興協会が発行する証紙</strong>と<strong>作家の落款</strong>が査定額を大きく左右します。証紙と落款の両方が揃っていれば、作家名と産地が公的に証明されるため、高額査定の可能性が高まります。
            </p>
          </div>

          <div className="mt-6 space-y-4">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-3 text-base">
                加賀染振興協会の証紙
              </h3>
              <p className="text-sm leading-relaxed text-gray-700 mb-3">
                加賀友禅の証紙は、加賀染振興協会（石川県金沢市）が発行する品質証明のラベルです。この証紙には以下の情報が記載されています。
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#c9a76c] mt-0.5">&#9670;</span>
                  <span>
                    <strong>「加賀友禅」の文字</strong>
                    と協会のロゴマーク
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#c9a76c] mt-0.5">&#9670;</span>
                  <span>
                    <strong>作家名</strong>（登録作家の氏名）
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#c9a76c] mt-0.5">&#9670;</span>
                  <span>
                    <strong>作家の落款</strong>の印影
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#c9a76c] mt-0.5">&#9670;</span>
                  <span>
                    <strong>証紙番号</strong>
                    （個体識別番号）
                  </span>
                </li>
              </ul>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-3 text-base">
                落款（らっかん）の重要性
              </h3>
              <p className="text-sm leading-relaxed text-gray-700 mb-3">
                加賀友禅の最大の特徴のひとつが、作家独自の「落款」です。落款は着物の衿先付近に押される朱印で、加賀染振興協会に登録されています。これは作家の「署名」に相当するもので、作品の真贋や作家の特定に欠かせません。
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">&#10003;</span>
                  <span>
                    落款ありの場合：作家を特定でき、適正価格での買取が可能
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">&#10003;</span>
                  <span>
                    証紙＋落款の両方あり：作家と産地の両方を示せる
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">&#10007;</span>
                  <span>
                    落款なし・証紙なし：加賀友禅の証明ができず、大幅な減額になることが多い
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 grid md:grid-cols-2 gap-5">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-3">
                証紙・落款ありの場合
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">&#10003;</span>
                  <span>
                    作家名・産地が公的に証明される
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">&#10003;</span>
                  <span>
                    加賀友禅の真贋が保証される
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">&#10003;</span>
                  <span>
                    作家の知名度に応じた高額査定が可能
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">&#10003;</span>
                  <span>
                    作家物を扱う業者に評価してもらいやすい
                  </span>
                </li>
              </ul>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-red-600 mb-3">
                証紙・落款なしの場合
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">&#10007;</span>
                  <span>
                    加賀友禅かどうかの証明ができない
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">&#10007;</span>
                  <span>
                    作家の特定ができず、一般品扱いになる可能性
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">&#10007;</span>
                  <span>
                    本加賀友禅と確認できず、評価が下がりやすい
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">&#10007;</span>
                  <span>
                    専門家でも評価が難しく、低い査定額になりがち
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 高く売るポイント */}
      <section id="tips" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            加賀友禅を高く売るポイント
          </h2>
          <div className="space-y-5">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">
                ポイント1：証紙と落款は必ずセットで査定に出す
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                加賀友禅の買取では、加賀染振興協会の証紙と作家の落款が最も重要です。証紙はたとう紙の中、購入時の箱の中などに保管されていることが多いので、必ず探して一緒に査定に出してください。落款は着物の衿先にありますが、仕立て替えなどで隠れている場合もあるので注意が必要です。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">
                ポイント2：加賀友禅に詳しい専門業者を選ぶ
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                加賀友禅は作家によって価値が大きく変わるため、落款から作家を特定できる専門知識を持った査定員がいる業者を選ぶことが不可欠です。着物専門の買取業者であれば、加賀友禅の画風や技法から作家を推定し、適正価格を提示してくれます。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">
                ポイント3：複数業者で相見積もりを取る
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                加賀友禅の作家物は、業者の販路や在庫状況によって査定額が変わります。最低でも3社に無料査定を依頼し、最も高い価格を提示した業者を選ぶことをおすすめします。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">
                ポイント4：状態を良好に保ち、早めに売る
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                加賀友禅は正絹の着物のため、湿気やカビ、日焼けに弱い素材です。特に加賀友禅の繊細な色彩は日焼けで褪色しやすく、一度褪色すると価値が大きく下がります。たとう紙に包んで暗所で保管し、売ると決めたら早めに査定に出すことをおすすめします。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">
                ポイント5：購入時の情報を整理しておく
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                購入した呉服店の名前、購入時の金額、購入時期などの情報があると、査定の参考になります。特に高額な作家物の場合、購入時のレシートや保証書が残っていると信頼性が高まり、査定額にプラスに働くことがあります。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 加賀友禅の「落款」で作家を特定する方法 */}
      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="text-lg md:text-xl font-bold mb-4">
            加賀友禅の「落款」で作家を特定する方法
          </h3>
          <div className="bg-white border border-[#e8ddd0] rounded-lg p-5 space-y-3">
            <p className="text-gray-700 leading-relaxed">
              加賀友禅には作家ごとの落款（印鑑）が着物に押されています。落款は作家を特定する手がかりになります。
            </p>
            <p className="text-gray-700 leading-relaxed">
              加賀染振興協会のデータベースでは、落款から作家を検索することが可能です。お手持ちの加賀友禅に落款がある場合は、事前に作家名を調べておくと査定がスムーズに進みます。
            </p>
            <p className="text-gray-700 leading-relaxed">
              証紙と落款の両方が揃っている場合が最も高額査定になりやすく、作家物としての信頼性が高まります。
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      {/* 実売データ（公開オークション落札相場） */}
      <section id="auction-data" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            【実売データ】加賀友禅の過去の集計（2026年6月・8月・11月）
          </h2>
          <p className="text-sm md:text-base mb-4 leading-relaxed">
            以下は買取相場ではなく、公開オークションで売買が成立した「実売価格」の、過去の取得時点の集計です。12月24日取得の集計は上の「種類別」「作家別」の表をご覧ください。
          </p>
          <div className="bg-white border-2 border-[#6b4c8a] rounded-xl p-5 mb-6">
            <p className="font-bold text-[#6b4c8a] mb-2">2026年8月の集計（8月24日取得）</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
              <div><span className="text-gray-500">落札件数（直近30日）</span><br /><span className="text-lg font-bold">79件</span></div>
              <div><span className="text-gray-500">平均落札価格</span><br /><span className="text-lg font-bold">約15,654円</span></div>
              <div><span className="text-gray-500">最高落札価格（過去約180日・単品）</span><br /><span className="text-lg font-bold">550,000円</span><br /><span className="text-xs text-gray-500">二代目由水十久 訪問着(単品)</span></div>
            </div>
            <p className="text-xs text-gray-500 mt-3">出典: オークファン（aucfan.com）の加賀友禅落札相場ページ・Yahoo!オークション落札相場（2026年8月24日取得）。作家物が最高値帯を形成しています。以下の区分別テーブルは前回集計（取得日記載）です。</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#6b4c8a] text-white">
                  <th className="border border-[#e8ddd0] px-3 py-2 text-left">区分</th>
                  <th className="border border-[#e8ddd0] px-3 py-2 text-left">平均落札価格</th>
                  <th className="border border-[#e8ddd0] px-3 py-2 text-left">最高落札価格</th>
                </tr>
              </thead>
              <tbody>
                  <tr><td className="border border-[#e8ddd0] px-3 py-2">加賀友禅（全般）</td><td className="border border-[#e8ddd0] px-3 py-2">約9,659円</td><td className="border border-[#e8ddd0] px-3 py-2">275,000円</td></tr>
                  <tr><td className="border border-[#e8ddd0] px-3 py-2">訪問着</td><td className="border border-[#e8ddd0] px-3 py-2">約14,459円</td><td className="border border-[#e8ddd0] px-3 py-2">275,000円</td></tr>
                  <tr><td className="border border-[#e8ddd0] px-3 py-2">留袖</td><td className="border border-[#e8ddd0] px-3 py-2">約12,931円</td><td className="border border-[#e8ddd0] px-3 py-2">198,000円</td></tr>
                  <tr><td className="border border-[#e8ddd0] px-3 py-2">反物</td><td className="border border-[#e8ddd0] px-3 py-2">約13,131円</td><td className="border border-[#e8ddd0] px-3 py-2">151,000円</td></tr>
                  <tr><td className="border border-[#e8ddd0] px-3 py-2">帯</td><td className="border border-[#e8ddd0] px-3 py-2">約20,533円</td><td className="border border-[#e8ddd0] px-3 py-2">－</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            出典：<a href="https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E5%8A%A0%E8%B3%80%E5%8F%8B%E7%A6%85/0/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">Yahoo!オークション 落札相場</a>（2026年6月取得）。参考：オークファン集計では加賀友禅 着物の直近90日落札280件・平均約4,039円です
          </p>
          <div className="bg-[#fdf6f6] border border-[#e8b4b4] rounded-lg p-4 mt-5 text-sm text-gray-700 leading-relaxed">
            <p className="font-bold text-[#b5402f] mb-1">※実売価格と買取価格の違い</p>
            上記は公開オークションで実際に売買された“実売価格”の集計です。買取業者の査定額（買取価格）とは異なり、一般に買取価格は実売価格より低くなります。1円〜の極端な安値は証紙なし・状態不良・入札不成立に近い例も含むため、価格帯の“幅”の参考としてご覧ください。加賀友禅は作家・落款の有無で価値が大きく変わります。金額は取得時点のもので、相場は時期・状態により変動し、査定額を保証するものではありません。
          </div>
          <p className="text-sm text-gray-800 leading-relaxed mt-4 mb-3 bg-[#faf7f3] border border-[#e8ddd0] rounded-lg p-3"><strong>2026年11月7日取得の集計：</strong>直近90日の落札121件・平均 約18,052円・最高 198,000円（本加賀友禅作家 毎田仁郎の振袖）。出典はオークファン（aucfan.com）の落札相場です。このページの各表は、それぞれに記載した取得時点の集計です。他の種類との比較は<Link href="/articles/kimono-market-price/#furisode-tomesode" className="text-[#6b4c8a] underline">種類別の実売データ一覧</Link>をご覧ください。</p>
          <p className="text-xs text-gray-500 mt-3">
            本データは公開オークションの落札済み一覧から、品目・状態・落札価格・出典・取得日を記録したものです（取得：2026年6月）。詳しくは<Link href="/articles/souba-method/" className="text-[#6b4c8a] underline">相場データの調査方法</Link>をご覧ください。
          </p>
          <div className="mt-5">
            <Link href="/ranking/" className="text-[#6b4c8a] underline font-medium">証紙・作家物がそろうなら、複数社の相見積もり（おすすめランキング）で最も高い1社を選ぶのが確実です →</Link>
          </div>
        </div>
      </section>

      {/* 状態別の買取価値 */}
      <section id="condition" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            状態別の買取価値（証紙・落款・保存状態でどう変わるか）
          </h2>
          <p className="text-sm md:text-base leading-relaxed mb-6">
            同じ加賀友禅でも、加賀友禅証紙・作家の落款の有無、保存状態、仕立ての状態によって査定額は大きく変わります。作家や種類が同じでも、下表のような条件で評価が上下します。前述の実売データの“幅”も、多くはこの状態差によって生まれています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#c9a76c] text-white">
                  <th className="px-4 py-3 text-left font-semibold rounded-tl-lg">状態・条件</th>
                  <th className="px-4 py-3 text-left font-semibold">査定への影響</th>
                  <th className="px-4 py-3 text-left font-semibold rounded-tr-lg">解説</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["加賀友禅証紙・落款登録の証紙あり", "◎ 大きくプラス", "加賀染振興協会の証紙や作家の落款登録により「本加賀友禅」であることが証明され、産地・作家が明確になって評価が安定します。"],
                  ["証紙・落款なし", "△ 下がりやすい", "本加賀友禅か「加賀調（加賀友禅風）」かの判別が難しく、慎重な査定になりがち。たとう紙や購入時の資料など他の手がかりが重要に。"],
                  ["有名作家・落款あり", "◎ 別格", "著名作家の作品は別格の評価になりやすく、落款と証紙で作家を特定できると高額査定につながります。"],
                  ["未使用・しつけ糸付き", "◎ 高評価", "新品同様は最も高くなりやすい状態。保管ジワのみなら特に有利です。"],
                  ["美品（着用少・難なし）", "○ 良好", "目立つシミ・スレ・変色がなければ安定した評価が期待できます。"],
                  ["仕立て上がり（着用あり）", "○〜△", "サイズや着用感で変動。裄・身丈が大きめだと現代向けで有利、寸法が小さいと下がる場合も。"],
                  ["シミ・金彩や刺繍の劣化・変色あり", "△ マイナス", "手描き友禅の繊細な染めや加飾の傷み・褪色は減額対象。難の程度・範囲で幅があります。自己クリーニングは避け、現状のまま査定へ。"],
                  ["ポリエステル等の「加賀友禅風」", "△", "正絹の本加賀友禅とは価値が大きく異なります。プリントや化繊の加賀調は、手描きの本加賀友禅と区別して評価されます。"],
                ].map(([cond, impact, note], i) => (
                  <tr key={cond} className={`border-b border-[#e8ddd0] ${i % 2 ? "bg-[#faf8f5]" : "bg-white"} hover:bg-white transition-colors`}>
                    <td className="px-4 py-3 font-semibold whitespace-nowrap">{cond}</td>
                    <td className="px-4 py-3 font-medium text-[#6b4c8a] whitespace-nowrap">{impact}</td>
                    <td className="px-4 py-3 text-gray-700">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-4 leading-relaxed">
            ※ 上表は一般的な評価傾向で、実際の査定額は現物の状態・需要・各業者の基準により異なります。とくに「証紙なし」「難あり」は業者による差が出やすいため、状態に不安がある場合ほど複数社で相見積もりを取ると安心です。
          </p>
        </div>
      </section>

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
                    <span className="text-[#c9a76c] font-bold text-lg">
                      Q.
                    </span>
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

      {/* この着物を売るなら（条件別CTA） */}
      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-[#faf7f3] border border-[#e8ddd0] rounded-xl p-6 md:p-7">
            <h2 className="text-lg md:text-xl font-bold text-[#6b4c8a] mb-4 flex items-center gap-2">
              <span className="w-1.5 h-7 bg-[#6b4c8a] rounded-full inline-block" />
              加賀友禅を売るなら｜状況別のおすすめ買取方法
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed mb-5">
              加賀友禅は証紙・作家・状態によって評価が大きく変わります。あなたの状況に合わせて、最適な売り方を選ぶことをおすすめします。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <Link href="/ranking/" className="block bg-white border border-[#e8ddd0] rounded-lg p-5 hover:border-[#6b4c8a] transition-colors group">
                <p className="text-xs font-bold text-[#c9a76c] mb-1">証紙あり・作家物・状態が良い</p>
                <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] text-sm mb-1">複数社の相見積もりで高価買取を狙う</h3>
                <p className="text-xs text-gray-600">価値の高い加賀友禅は業者で査定額の差が出やすいため、おすすめ買取業者ランキングで複数社を比較するのが有利です。</p>
              </Link>
              <Link href="/articles/shutcho-kaitori/" className="block bg-white border border-[#e8ddd0] rounded-lg p-5 hover:border-[#6b4c8a] transition-colors group">
                <p className="text-xs font-bold text-[#c9a76c] mb-1">証紙なし・状態に不安・他の着物もまとめて</p>
                <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] text-sm mb-1">出張買取でまとめて査定してもらう</h3>
                <p className="text-xs text-gray-600">枚数が多い・運ぶのが大変な場合は、自宅で完結する出張買取が便利です。その場で査定額を確認できます。</p>
              </Link>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              ※ 査定額は証紙・作家・状態・サイズ・時期で変動します。複数社で無料査定を比較し、納得のうえで売却してください。
            </p>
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
              href="/articles/kanazawa/"
              className="card hover:border-[#6b4c8a] transition-colors group block"
            >
              <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] mb-2 text-sm">
                石川・金沢の着物買取相場
              </h3>
              <p className="text-xs text-gray-600">
                加賀友禅の産地・金沢／石川県の着物買取相場とおすすめ業者を解説。
              </p>
            </Link>
            <Link
              href="/articles/yuki-tsumugi/"
              className="card hover:border-[#6b4c8a] transition-colors group block"
            >
              <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] mb-2 text-sm">
                結城紬の買取相場
              </h3>
              <p className="text-xs text-gray-600">
                重要無形文化財・結城紬の亀甲別買取相場。200亀甲以上は超高額査定。
              </p>
            </Link>
            <Link
              href="/articles/houmongi-tomesode/"
              className="card hover:border-[#6b4c8a] transition-colors group block"
            >
              <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] mb-2 text-sm">
                訪問着・留袖の買取相場
              </h3>
              <p className="text-xs text-gray-600">
                訪問着・留袖の種類別買取価格と高く売るコツを解説。
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 section-primary-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-xl md:text-2xl font-bold mb-4">
            加賀友禅の正確な価値を知りたい方へ
          </h2>
          <p className="text-sm md:text-base text-gray-600 mb-6 max-w-2xl mx-auto leading-relaxed">
            加賀友禅の買取相場はあくまで目安です。作家・柄・状態・証紙の有無によって実際の査定額は大きく変わります。着物専門の査定員に無料査定を依頼して、お手持ちの加賀友禅の正確な価値をご確認ください。
          </p>
          <Link href="/ranking/" className="btn-cta text-base">
            おすすめ買取業者ランキングを見る
          </Link>
        </div>
      </section>

      <SoubaNote />
    </>
  );
}
