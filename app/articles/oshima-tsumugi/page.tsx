import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SoubaNote from "../../components/SoubaNote";

import ThemeArticles from "../../components/ThemeArticles";
export const metadata: Metadata = {
  title: "大島紬の買取相場と高く売るコツ【2026年最新】",
  description:
    "大島紬の買取相場を、公開オークションの落札データ（件数・平均・最高・取得日）で解説。泥染め・藍大島・白大島・色大島の特徴、作家物の評価、証紙の見方、高く売るためのポイントをまとめました。",
  alternates: {
    canonical: "https://kimonokaitori-biyori.com/articles/oshima-tsumugi/",
  },
  openGraph: { images: ["/og-default.png"],
    title: "大島紬の買取相場と高く売るコツ【2026年最新】",
    description:
      "大島紬の買取相場と高く売るコツを、公開オークションの落札データとあわせて解説。",
    url: "https://kimonokaitori-biyori.com/articles/oshima-tsumugi/",
    siteName: "着物の買取びより",
    type: "article",
    locale: "ja_JP",
  },
};

const faqs = [
  {
    question: "大島紬はどのくらいの価格で買い取ってもらえますか？",
    answer:
      "種類・状態・証紙の有無によって大きく異なります。公開オークションの大島紬の落札は、直近90日で300件、平均落札価格は約2,684円、単品の最高は88,000円（本場大島紬の訪問着・未使用品）でした（2026年11月4日取得）。買取業者の査定額は、落札価格より低くなるのが一般的です。有名作家物や希少な柄は、一般品より高い評価を受けます。",
  },
  {
    question: "大島紬の証紙はどこで確認できますか？",
    answer:
      "大島紬の証紙は、購入時にたとう紙や箱に一緒に付けられていることが多く見られます。本場大島紬の証紙には「本場大島紬」の文字と、鹿児島県本場大島紬織物協同組合の地球印マーク、または奄美大島の旗印マークが記載されています。証紙が見つからない場合は、反物の端（耳）に織り込まれた産地表示を確認することもできます。",
  },
  {
    question: "古い大島紬でも買い取ってもらえますか？",
    answer:
      "はい、古い大島紬でも買取対象になることが多く見られます。大島紬は丈夫で長持ちする素材のため、多少の経年劣化があっても価値が認められます。特にヴィンテージの大島紬はコレクター需要があり、昭和中期以前の珍しい柄は高額査定が期待できます。ただし、カビや大きなシミがある場合は査定額が大幅に下がることがあります。",
  },
  {
    question: "大島紬と他の紬の見分け方は？",
    answer:
      "大島紬は、独特の光沢としなやかな手触りが特徴です。泥染め大島紬は黒褐色の深い色合いで、絹糸に泥のミネラル分が吸着することで独特の風合いが生まれます。一般的な紬と比べると軽くて柔らかく、着るほどに体に馴染みます。最も確実な見分け方は、証紙で産地を確認することです。",
  },
  {
    question: "大島紬を高く売るために自分でクリーニングに出すべきですか？",
    answer:
      "基本的には、買取前にクリーニングに出す必要はありません。着物専門のクリーニングには費用がかかりますが、クリーニング代に見合うほど査定額がアップするとは限りません。ただし、目立つシミや汚れがある場合は、査定前に業者に相談することをおすすめします。自宅でできる範囲の風通しや軽い手入れ程度で十分です。",
  },
];

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://kimonokaitori-biyori.com/og-image.png",
  headline: "大島紬の買取相場と高く売るコツ【2026年最新】",
  description:
    "大島紬の買取相場と高く売るコツを、公開オークションの落札データとあわせて解説。",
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
    "@id": "https://kimonokaitori-biyori.com/articles/oshima-tsumugi/",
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
      name: "大島紬",
      item: "https://kimonokaitori-biyori.com/articles/oshima-tsumugi/",
    },
  ],
};

const datasetStructuredData = {"@context": "https://schema.org", "@type": "Dataset", "name": "大島紬の実売相場データ（公開オークション落札相場）", "description": "大島紬について、公開オークション（Yahoo!オークションの落札相場）で実際に売買が成立した落札件数・平均落札価格・最高落札価格を集計した実売データ（一次情報）です。買取業者の査定額ではなく、個人間取引で成立した実売価格の集計値です。", "creator": {"@type": "Organization", "name": "着物の買取びより", "url": "https://kimonokaitori-biyori.com"}, "publisher": {"@type": "Organization", "name": "着物の買取びより", "url": "https://kimonokaitori-biyori.com"}, "isBasedOn": "https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E5%A4%A7%E5%B3%B6%E7%B4%AC/0/", "variableMeasured": ["落札件数", "平均落札価格", "最高落札価格"], "measurementTechnique": "公開オークションの落札相場ページの手動集計（推定値・出典不明の数値は不採用）", "temporalCoverage": "P180D", "dateModified": "2026-08-24", "url": "https://kimonokaitori-biyori.com/articles/oshima-tsumugi/#auction-data", "isAccessibleForFree": true};

export default function OshimaTsumugiPage() {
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
          { label: "大島紬" },
        ]}
      />

      {/* Hero */}
      <section className="py-12 md:py-16 section-primary-light" style={{ backgroundImage: "linear-gradient(135deg, rgba(248,243,250,0.45), rgba(252,248,242,0.40)), url('/images/heroes/oshima-tsumugi.jpg')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center">
            <span className="inline-block px-4 py-1.5 text-xs font-semibold rounded-full bg-[#6b4c8a] text-white mb-4 tracking-wide">
              2026年最新版
            </span>
            <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-4">
              <span className="text-gradient">大島紬の買取相場</span>
              <br className="md:hidden" />
              <span className="block mt-2 text-lg md:text-2xl text-gray-700">
                高く売るコツを解説
              </span>
            </h1>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              大島紬は日本三大紬のひとつで、着物の中でも特に高い買取価格が期待できる種類です。泥染め・藍大島・白大島・色大島の種類別相場や、高く売るためのポイントを詳しく解説します。
            </p>
            <p className="mt-3 text-xs text-gray-400">
              最終更新：2026年12月29日
            </p>
          </div>
        </div>
      </section>

      {/* 結論ボックス */}
      <div className="max-w-4xl mx-auto px-4 mt-4">
        <div className="bg-[#faf7f3] border-l-4 border-[#6b4c8a] p-4 rounded-r-lg text-sm text-gray-700">
          <p className="font-bold text-gray-900 mb-1">この記事の結論</p>
          <p>公開オークションの大島紬の平均落札価格は約2,684円（直近90日300件・2026年11月4日取得）、単品の最高は88,000円（本場大島紬の訪問着・未使用品）です。買取業者の査定額は、落札価格より低くなるのが一般的です。証紙付きで未使用に近い本場大島紬は、一般品より高い評価が期待できます。証紙の「旗印」マークが本場大島紬の証明です。</p>
        </div>
      </div>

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
                    1. 大島紬とは？特徴と歴史
                  </a>
                </li>
                <li>
                  <a href="#price-by-type" className="text-[#6b4c8a] hover:underline">
                    2. 【種類別】大島紬の買取相場一覧
                  </a>
                </li>
                <li>
                  <a href="#artist" className="text-[#6b4c8a] hover:underline">
                    3. 作家物の大島紬の特徴と評価
                  </a>
                </li>
                <li>
                  <a href="#certificate" className="text-[#6b4c8a] hover:underline">
                    4. 証紙の重要性と見分け方
                  </a>
                </li>
                <li>
                  <a href="#tips" className="text-[#6b4c8a] hover:underline">
                    5. 大島紬を高く売る5つのポイント
                  </a>
                </li>
                <li>
                  <a href="#comparison" className="text-[#6b4c8a] hover:underline">
                    6. 大島紬と他の紬の落札価格比較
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

      {/* 大島紬とは */}
      <section id="about" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            大島紬とは？特徴と歴史
          </h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed">
            <p>
              大島紬（おおしまつむぎ）は、鹿児島県の奄美大島を主産地とする日本を代表する高級絹織物です。その歴史は1,300年以上にも遡り、「結城紬」「牛首紬」と並んで日本三大紬のひとつに数えられています。
            </p>
            <p>
              大島紬の最大の特徴は、<strong>精緻な絣（かすり）模様</strong>と<strong>独特の光沢・しなやかさ</strong>です。1反の着物を織るのに半年〜1年以上の時間がかかる手織りの本場大島紬は、熟練の職人技が凝縮された芸術品とも言えます。
            </p>
            <p>
              特に「泥染め」で知られる泥大島は、テーチ木（車輪梅）の煮汁と泥田のミネラル分（鉄分）を反応させることで、独特の黒褐色の深い色合いと柔らかな風合いを生み出します。この泥染めの技法は世界でも奄美大島だけの伝統技法です。
            </p>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5 mt-4">
              <h3 className="font-bold text-[#6b4c8a] mb-3">大島紬の主な特徴</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-[#c9a76c] mt-0.5">&#9670;</span>
                  <span>絹100%で軽くてしなやか、着るほどに体に馴染む</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#c9a76c] mt-0.5">&#9670;</span>
                  <span>精緻な絣模様が美しく、幾何学的なデザインが多い</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#c9a76c] mt-0.5">&#9670;</span>
                  <span>泥染めによる独特の黒褐色と光沢が魅力</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#c9a76c] mt-0.5">&#9670;</span>
                  <span>丈夫で耐久性が高く、世代を超えて受け継がれる</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#c9a76c] mt-0.5">&#9670;</span>
                  <span>国の伝統的工芸品に指定されている</span>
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
            【種類別】大島紬の買取相場一覧
          </h2>
          <p className="text-sm md:text-base mb-6 leading-relaxed">
            大島紬は染め方や色によっていくつかの種類に分かれ、それぞれ評価が異なります。以下に種類ごとの特徴と、公開オークションの落札データをまとめました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#6b4c8a] text-white">
                  <th className="px-4 py-3 text-left font-semibold rounded-tl-lg">種類</th>
                  <th className="px-4 py-3 text-left font-semibold">特徴</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">泥染め大島紬</td>
                  <td className="px-4 py-3 text-gray-700">テーチ木と泥田で染色。黒褐色の深い色合い</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">藍大島</td>
                  <td className="px-4 py-3 text-gray-700">藍染めで仕上げた大島紬。深い藍色が特徴</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">白大島</td>
                  <td className="px-4 py-3 text-gray-700">白地に絣模様。華やかで上品な印象</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">色大島</td>
                  <td className="px-4 py-3 text-gray-700">化学染料で多彩な色合いを実現</td>
                </tr>
                <tr className="bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] rounded-bl-lg">泥藍大島</td>
                  <td className="px-4 py-3 text-gray-700">泥染めと藍染めを組み合わせた希少品</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            ※ 機械織りの大島紬は、手織りの本場大島紬より評価が下がります。
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead><tr className="bg-[#6b4c8a] text-white"><th className="px-4 py-3 text-left font-semibold">種類</th><th className="px-4 py-3 text-left font-semibold">落札件数</th><th className="px-4 py-3 text-left font-semibold">平均落札価格</th><th className="px-4 py-3 text-left font-semibold">最高落札価格（単品）</th><th className="px-4 py-3 text-left font-semibold">取得日</th></tr></thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">大島紬</td>
                  <td className="px-4 py-3 text-gray-700">300件（直近90日）</td>
                  <td className="px-4 py-3 font-medium">約2,684円</td>
                  <td className="px-4 py-3 font-medium">88,000円（本場大島紬の訪問着・未使用品）</td>
                  <td className="px-4 py-3 text-gray-700">2026年11月4日</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">夏大島（夏着物）</td>
                  <td className="px-4 py-3 text-gray-700">45件（直近90日）</td>
                  <td className="px-4 py-3 font-medium">約5,068円</td>
                  <td className="px-4 py-3 font-medium">59,730円（「越後夏大島」の単衣の着物・正絹・新古品・2026年10月17日落札）。夏大島は透け感のある夏向けの大島で、出品名には本場大島紬と越後夏大島の両方があります。最高値は着物単品から選び、集計期間より前の落札（7月の83,000円など）、反物、コートへのリメイク品を除外しました。</td>
                  <td className="px-4 py-3 text-gray-700">2026年12月3日</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            出典：オークファン（aucfan.com）・Yahoo!オークション落札相場。泥染め・藍大島など染めの種類別の落札データは、このページには掲載していません。落札価格は公開オークションで売買が成立した価格で、買取業者の査定額とは異なります。業者の手数料や利益が差し引かれるため、査定額は落札価格より低くなるのが一般的です。集計の条件と他の種類の落札価格は<Link href="/articles/kimono-market-price/#furisode-tomesode" className="text-[#6b4c8a] underline">種類別の実売データ一覧</Link>に掲載しています。
          </p>

          <div className="mt-8 space-y-4">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-3 text-base">泥染め大島紬</h3>
              <p className="text-sm leading-relaxed text-gray-700">
                大島紬の中でも最も知名度が高く、人気のある種類です。テーチ木（車輪梅）の煮汁に糸を浸けて染め、さらに泥田に浸すことで独特の黒褐色を生み出します。この工程を20〜30回繰り返すことで、深みのある色合いとしなやかな風合いが生まれます。絣の細かさ（マルキ数）が高いほど高額になり、12マルキ以上の精緻な作品は特に高い評価を受けます。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-3 text-base">藍大島</h3>
              <p className="text-sm leading-relaxed text-gray-700">
                藍染めで仕上げた大島紬で、深い藍色が美しい着物です。現在は生産量が少なく、昭和後期以前に織られた藍大島はヴィンテージ品として希少価値が高まっています。状態が良い藍大島は、泥大島と同等かそれ以上の価格で取引されることもあります。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-3 text-base">白大島</h3>
              <p className="text-sm leading-relaxed text-gray-700">
                白地に絣模様が映える華やかな大島紬です。白大島は泥染めではなく、絹糸本来の白さを活かして織り上げます。フォーマルな場面でも着用でき、訪問着のような使い方ができるため需要が安定しています。特に結婚式やパーティーなどでの着用に人気があり、買取相場も高めです。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-3 text-base">色大島</h3>
              <p className="text-sm leading-relaxed text-gray-700">
                化学染料を用いてさまざまな色合いに仕上げた大島紬です。泥染めや藍染めと比べると買取相場はやや低めですが、柄の美しさや状態次第では高額になることもあります。特に人気の色合い（淡いピンクや紫系）や、珍しい絣模様のものは評価が高くなります。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 実売データ（公開オークション落札相場） */}
      <section id="auction-data" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            【実売データ】公開オークションでの大島紬のリアルな落札相場
          </h2>
          <p className="text-sm md:text-base mb-6 leading-relaxed">
            ここで紹介するのは「買取相場」ではなく、公開オークションで実際に売買された“実売価格”の集計です。買取業者の査定額ではなく、個人間取引で実際に成立した落札価格のため、相場の“幅”を知るためのリアルな一次データとしてご覧ください。
          </p>
          <div className="bg-white border-2 border-[#6b4c8a] rounded-xl p-5 mb-6">
            <p className="font-bold text-[#6b4c8a] mb-2">2026年8月の最新集計（8月24日取得）</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
              <div><span className="text-gray-500">落札件数（直近30日）</span><br /><span className="text-lg font-bold">2,729件</span></div>
              <div><span className="text-gray-500">平均落札価格</span><br /><span className="text-lg font-bold">約3,434円</span></div>
              <div><span className="text-gray-500">最高落札価格（過去約180日・単品）</span><br /><span className="text-lg font-bold">228,800円</span><br /><span className="text-xs text-gray-500">本場縞大島 訪問着(刺繍付・単品)</span></div>
            </div>
            <p className="text-xs text-gray-500 mt-3">出典: オークファン（aucfan.com）の大島紬落札相場ページ・Yahoo!オークション落札相場（2026年8月24日取得）。織物名を羅列したまとめ検索ノイズ(他織物の高額出品)を除外した単品実測値です。以下の区分別テーブルは前回集計（取得日記載）です。</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#6b4c8a] text-white">
                  <th className="px-4 py-3 text-left font-semibold rounded-tl-lg">区分</th>
                  <th className="px-4 py-3 text-left font-semibold">平均落札価格</th>
                  <th className="px-4 py-3 text-left font-semibold rounded-tr-lg">最高落札価格</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">大島紬（全般）</td>
                  <td className="px-4 py-3 font-medium">約3,868円</td>
                  <td className="px-4 py-3 font-medium">187,000円</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">大島紬 反物</td>
                  <td className="px-4 py-3 font-medium">約6,120円</td>
                  <td className="px-4 py-3 font-medium">105,600円</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">大島紬 着物</td>
                  <td className="px-4 py-3 font-medium">約3,817円</td>
                  <td className="px-4 py-3 font-medium">150,000円</td>
                </tr>
                <tr className="bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] rounded-bl-lg">大島紬 地空き</td>
                  <td className="px-4 py-3 font-medium">約5,748円</td>
                  <td className="px-4 py-3 font-medium rounded-br-lg">60,000円</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            出典：
            <a
              href="https://auctions.yahoo.co.jp/closedsearch/closedsearch/%E5%A4%A7%E5%B3%B6%E7%B4%AC/0/"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="text-[#6b4c8a] hover:underline"
            >
              Yahoo!オークション 落札相場「大島紬」
            </a>
            （2026年6月取得）
            <br />
            参考：
            <a
              href="https://aucfan.com/"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="text-[#6b4c8a] hover:underline"
            >
              オークファン（aucfan）
            </a>
            の集計では、大島紬全体の平均落札価格は約17,816円。本場大島紬の状態良好な着物は3〜7万円台での落札例もあります。
          </p>

          <div className="bg-[#faf7f3] border-l-4 border-[#6b4c8a] p-4 rounded-r-lg text-sm text-gray-700 mt-6">
            <p className="leading-relaxed">
              ⚠ 上記は公開オークションで実際に売買された“実売価格”の集計です。買取業者の査定額（買取価格）とは異なり、一般に買取価格は実売価格より低くなります。1円〜の極端な安値は証紙なし・状態不良・入札不成立に近い例も含むため、価格帯の“幅”の参考としてご覧ください。金額は取得時点のもので、相場は時期・状態・証紙・作家で大きく変動し、査定額を保証するものではありません。
            </p>
          </div>

          <p className="text-sm text-gray-800 leading-relaxed mt-4 mb-3 bg-[#faf7f3] border border-[#e8ddd0] rounded-lg p-3"><strong>最新の集計（2026年11月4日取得）：</strong>直近90日の落札300件・平均 約2,684円・最高 88,000円（本場大島紬の訪問着・未使用品）。出典はオークファン（aucfan.com）の落札相場です。このページの各表は、それぞれに記載した取得時点の集計です。他の種類との比較は<Link href="/articles/kimono-market-price/#furisode-tomesode" className="text-[#6b4c8a] underline">種類別の実売データ一覧</Link>をご覧ください。</p>
          <p className="text-xs text-gray-500 mt-4">
            ※ 調査方法：本データは公開オークションの落札済み一覧から、品目・状態・落札価格・出典・取得日を記録したものです（取得：2026年6月）。詳しくは<Link href="/articles/souba-method/" className="text-[#6b4c8a] underline">相場データの調査方法</Link>をご覧ください。
          </p>

          <div className="mt-6">
            <Link href="/ranking/" className="text-sm text-[#6b4c8a] font-semibold hover:underline">
              証紙あり・作家物の大島紬は査定額の差が出やすいため、複数社で相見積もりを取れる「着物買取おすすめランキング」で比較するのがおすすめです →
            </Link>
          </div>
        </div>
      </section>

      {/* 状態別の買取価値 */}
      <section id="condition" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            状態別の買取価値（証紙・保存状態でどう変わるか）
          </h2>
          <p className="text-sm md:text-base leading-relaxed mb-6">
            同じ大島紬でも、証紙の有無・保存状態・仕立ての状態によって査定額は大きく変わります。種類（泥染め・藍・白・色）が同じでも、下表のような条件で評価が上下します。前述の実売データの“幅”も、多くはこの状態差によって生まれています。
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
                  ["証紙あり（地球印・旗印）", "◎ 大きくプラス", "本場大島紬の証明。証紙があると産地・品質が明確になり評価が安定します。"],
                  ["証紙なし", "△ 下がりやすい", "本場か類似品かの判別が難しく、慎重な査定になりがち。たとう紙や落款など他の手がかりが重要に。"],
                  ["未使用・しつけ糸付き", "◎ 高評価", "新品同様は最も高くなりやすい状態。保管ジワのみなら特に有利です。"],
                  ["美品（着用少・難なし）", "○ 良好", "目立つシミ・スレがなければ安定した評価が期待できます。"],
                  ["仕立て上がり（着用あり）", "○〜△", "サイズや着用感で変動。裄・身丈が大きめだと現代向けで有利、寸法が小さいと下がる場合も。"],
                  ["反物（未仕立て）", "○ 評価されやすい", "仕立て前は好みのサイズに仕立てられるため需要が広く、評価されやすい傾向。"],
                  ["シミ・カビ・スレ・変色あり", "△ マイナス", "状態不良は減額対象。難の程度・範囲によって幅があります。自己クリーニングは避け、現状のまま査定へ。"],
                  ["作家物・有名工房（落款あり）", "◎ 大きくプラス", "都喜ヱ門など有名作家・名門工房は別格の評価。証紙・落款で確認できます。"],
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

      {/* 作家物 */}
      <section id="artist" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            作家物の大島紬の特徴と評価
          </h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed">
            <p>
              有名作家が手がけた大島紬は、一般的な大島紬とは別格の評価を受けます。特に人間国宝に認定された作家の作品や、受賞歴のある名匠の作品は、高額査定が期待できます。
            </p>
          </div>
          <div className="overflow-x-auto mt-6">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#c9a76c] text-white">
                  <th className="px-4 py-3 text-left font-semibold rounded-tl-lg">作家・工房名</th>
                  <th className="px-4 py-3 text-left font-semibold">特徴</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold">都喜ヱ門（藤絹織物）</td>
                  <td className="px-4 py-3 text-gray-700">「大島紬の巨匠」と称される。精緻な絣が特徴</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold">恵大島紬織物</td>
                  <td className="px-4 py-3 text-gray-700">高品質な泥染め大島紬で知られる名門工房</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold">白川貞夫</td>
                  <td className="px-4 py-3 text-gray-700">伝統工芸士。繊細な絣技法の第一人者</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold">前田紬工芸</td>
                  <td className="px-4 py-3 text-gray-700">独創的なデザインの大島紬を手がける</td>
                </tr>
                <tr className="bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold rounded-bl-lg">南風原綾子</td>
                  <td className="px-4 py-3 text-gray-700">現代的な感性で大島紬をデザイン</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6 bg-white border border-[#e8ddd0] rounded-xl p-5">
            <p className="text-sm leading-relaxed">
              <strong className="text-[#6b4c8a]">ポイント：</strong>
              作家物の大島紬を見分けるには、反物の端や証紙に記された落款（作家のサイン・印）をご確認ください。落款があれば作家物として高い評価を受けられます。落款が不明な場合でも、着物専門の買取業者であれば織りの特徴から作家を特定できることがあります。
            </p>
          </div>
        </div>
      </section>

      {/* 証紙の重要性 */}
      <section id="certificate" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            証紙の重要性と見分け方
          </h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed">
            <p>
              大島紬の買取において、<strong>証紙の有無は査定額に決定的な影響</strong>を与えます。証紙があると、産地や製法を確認できるため、評価が安定します。
            </p>
            <p>
              本場大島紬の証紙は、産地の組合が発行する公的な品質保証書です。この証紙により、手織りか機械織りか、絣の種類、マルキ数（絣の細かさ）などが証明されます。
            </p>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#6b4c8a] text-white">
                  <th className="px-4 py-3 text-left font-semibold rounded-tl-lg">証紙の種類</th>
                  <th className="px-4 py-3 text-left font-semibold">発行元</th>
                  <th className="px-4 py-3 text-left font-semibold">マーク</th>
                  <th className="px-4 py-3 text-left font-semibold rounded-tr-lg">特徴</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">鹿児島県本場大島紬</td>
                  <td className="px-4 py-3 text-gray-700">本場大島紬織物協同組合</td>
                  <td className="px-4 py-3 text-gray-700">地球印マーク</td>
                  <td className="px-4 py-3 text-gray-700">鹿児島県産の証明。最も一般的</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">奄美大島産</td>
                  <td className="px-4 py-3 text-gray-700">本場奄美大島紬協同組合</td>
                  <td className="px-4 py-3 text-gray-700">旗印マーク</td>
                  <td className="px-4 py-3 text-gray-700">奄美大島産の証明。伝統的産地</td>
                </tr>
                <tr className="bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] rounded-bl-lg">都城産</td>
                  <td className="px-4 py-3 text-gray-700">都城大島紬織物事業協同組合</td>
                  <td className="px-4 py-3 text-gray-700">鶴印マーク</td>
                  <td className="px-4 py-3 text-gray-700 rounded-br-lg">宮崎県都城市産の証明</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 grid md:grid-cols-2 gap-5">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-3">証紙ありの場合</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">&#10003;</span>
                  <span>産地・品質が公的に証明される</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">&#10003;</span>
                  <span>手織りか機械織りかが明確になる</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">&#10003;</span>
                  <span>マルキ数（絣の細かさ）が確認できる</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">&#10003;</span>
                  <span>安定した査定が期待できる</span>
                </li>
              </ul>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-red-600 mb-3">証紙なしの場合</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">&#10007;</span>
                  <span>産地の証明ができない</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">&#10007;</span>
                  <span>類似品と区別がつきにくい</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">&#10007;</span>
                  <span>査定額が下がる可能性</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">&#10007;</span>
                  <span>経験豊富な査定員でないと正当な評価が難しい</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 高く売るポイント */}
      <section id="tips" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            大島紬を高く売る5つのポイント
          </h2>
          <div className="space-y-5">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">
                ポイント1：証紙は必ず一緒に出す
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                証紙があるかないかで買取価格は大きく変わります。たとう紙の中、購入時の箱の中、着物と一緒に保管している袋の中など、心当たりのある場所をすべて探してください。証紙だけでなく、購入時のレシートや保証書なども査定時の参考になります。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">
                ポイント2：着物専門の買取業者に依頼する
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                大島紬は専門知識がないと正当な評価が難しい着物です。リサイクルショップや総合買取店ではなく、着物に精通した専門の買取業者に査定を依頼することをおすすめします。大島紬の種類・マルキ数・作家を見分けられる査定員がいる業者を選ぶことが大切です。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">
                ポイント3：複数業者で相見積もり
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                大島紬の査定額は業者によって差が出ることがあります。最低でも3社以上に無料査定を依頼し、最も高い価格を提示した業者を選ぶことをおすすめします。出張買取を利用すれば、自宅にいながら複数業者の査定を受けることができます。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">
                ポイント4：保管状態を良好に保つ
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                大島紬は正絹のため、湿気やカビに弱い素材です。たとう紙に包み、防湿剤と一緒に通気性の良い場所で保管してください。年に1〜2回は風通しの良い日陰で虫干しを行うと、カビの発生を防げます。売ると決めたら、なるべく早く査定に出すことも大切です。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">
                ポイント5：帯もセットで査定に出す
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                大島紬に合わせていた帯がある場合は、セットで査定に出すと全体の買取額がアップすることがあります。特に西陣織の袋帯や、大島紬に合う名古屋帯は単体でも価値があります。帯締め・帯揚げなどの小物も一緒に出してください。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 他の紬との比較 */}
      <section id="comparison" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            大島紬と他の紬の落札価格比較
          </h2>
          <p className="text-sm md:text-base mb-6 leading-relaxed">
            大島紬と他の有名な紬の落札価格を比較しました。産地によって平均落札価格は異なります。
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead><tr className="bg-[#6b4c8a] text-white"><th className="px-4 py-3 text-left font-semibold">紬の種類</th><th className="px-4 py-3 text-left font-semibold">落札件数</th><th className="px-4 py-3 text-left font-semibold">平均落札価格</th><th className="px-4 py-3 text-left font-semibold">最高落札価格（単品）</th><th className="px-4 py-3 text-left font-semibold">取得日</th></tr></thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">大島紬</td>
                  <td className="px-4 py-3 text-gray-700">300件（直近90日）</td>
                  <td className="px-4 py-3 font-medium">約2,684円</td>
                  <td className="px-4 py-3 font-medium">88,000円（本場大島紬の訪問着・未使用品）</td>
                  <td className="px-4 py-3 text-gray-700">2026年11月4日</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">結城紬</td>
                  <td className="px-4 py-3 text-gray-700">300件（直近90日）</td>
                  <td className="px-4 py-3 font-medium">約8,997円</td>
                  <td className="px-4 py-3 font-medium">79,750円（本場結城紬の袷の着物・未使用品）</td>
                  <td className="px-4 py-3 text-gray-700">2026年11月5日</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">牛首紬</td>
                  <td className="px-4 py-3 text-gray-700">16件（直近90日）</td>
                  <td className="px-4 py-3 font-medium">約20,725円</td>
                  <td className="px-4 py-3 font-medium">155,000円（栗山吉三郎の紅型染めの夏牛首紬・新品の着物）</td>
                  <td className="px-4 py-3 text-gray-700">2026年11月6日</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">塩沢紬</td>
                  <td className="px-4 py-3 text-gray-700">14件（直近30日）</td>
                  <td className="px-4 py-3 font-medium">約3,570円</td>
                  <td className="px-4 py-3 font-medium">75,000円（初代 林宗平作の本場塩沢紬・出品名に「新品」）</td>
                  <td className="px-4 py-3 text-gray-700">2026年10月29日</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">久米島紬</td>
                  <td className="px-4 py-3 text-gray-700">11件（直近90日）</td>
                  <td className="px-4 py-3 font-medium">約23,747円</td>
                  <td className="px-4 py-3 font-medium">165,000円（浦崎キク作の本場久米島紬・色無地・2026年6月18日落札）</td>
                  <td className="px-4 py-3 text-gray-700">2026年11月9日</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            出典：オークファン（aucfan.com）・Yahoo!オークション落札相場。牛首紬・塩沢紬・久米島紬は落札件数が少なく、平均は参考値です。塩沢紬は直近30日、ほかは直近90日の集計です。
          </p>
        </div>
      </section>

      {/* 証紙の見分け方 */}
      <section id="shoshi" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="text-lg md:text-xl font-bold mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-[#c9a76c] rounded-full inline-block" />
            大島紬の証紙の見分け方
          </h3>
          <p className="text-sm md:text-base mb-6 leading-relaxed">
            大島紬の価値を判断するうえで最も重要なのが「証紙」です。証紙は産地や製法を証明する公的なラベルであり、買取価格に大きく影響します。大島紬には主に3種類の証紙があり、それぞれ発行元・デザイン・品質が異なります。
          </p>
          <div className="space-y-4">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h4 className="font-bold text-[#6b4c8a] mb-2 text-base">
                地球印（本場奄美大島紬）
              </h4>
              <ul className="text-sm leading-relaxed text-gray-700 space-y-1">
                <li><strong>発行元：</strong>本場奄美大島紬協同組合（鹿児島県奄美大島）</li>
                <li><strong>デザインの特徴：</strong>地球儀のマークが描かれた証紙。最も伝統的な産地の証明</li>
                <li><strong>品質の違い：</strong>泥染め・手織りの最高級品が多く、買取価格も最も高い傾向。テーチ木（車輪梅）と泥を使った伝統的な泥染めが特徴</li>
              </ul>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h4 className="font-bold text-[#6b4c8a] mb-2 text-base">
                旗印（本場大島紬）
              </h4>
              <ul className="text-sm leading-relaxed text-gray-700 space-y-1">
                <li><strong>発行元：</strong>本場大島紬織物協同組合（鹿児島県本土）</li>
                <li><strong>デザインの特徴：</strong>旗のマークが描かれた証紙</li>
                <li><strong>品質の違い：</strong>鹿児島市周辺で生産。奄美産に次いで高い評価を受ける。機械織りの製品もあるため、証紙の記載内容をよく確認することが重要</li>
              </ul>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h4 className="font-bold text-[#6b4c8a] mb-2 text-base">
                鶴印（本場大島紬）
              </h4>
              <ul className="text-sm leading-relaxed text-gray-700 space-y-1">
                <li><strong>発行元：</strong>都城織物事業協同組合（宮崎県都城市）</li>
                <li><strong>デザインの特徴：</strong>鶴のマークが描かれた証紙</li>
                <li><strong>品質の違い：</strong>都城で生産される大島紬。生産量は少ないが、手織りの良品も存在する</li>
              </ul>
            </div>
          </div>
          <div className="mt-6 bg-[#faf8f5] border border-[#e8ddd0] rounded-xl p-5">
            <p className="text-sm leading-relaxed text-gray-700">
              <strong className="text-[#6b4c8a]">証紙の見方のポイント：</strong>
              証紙に記載されている「<strong>経緯絣（たてよこがすり）</strong>」は縦糸・横糸ともに手作業で絣を合わせた手織りの最高級品で、買取価格も高額になります。一方、「<strong>緯絣（よこがすり）</strong>」は横糸のみに絣を使用したもので、比較的安価な価格帯となります。証紙がない場合でも専門の査定員であれば織りや染めから判断できますが、証紙があることで買取価格が大幅にアップする可能性があります。
            </p>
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

      {/* この着物を売るなら（条件別CTA） */}
      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-[#faf7f3] border border-[#e8ddd0] rounded-xl p-6 md:p-7">
            <h2 className="text-lg md:text-xl font-bold text-[#6b4c8a] mb-4 flex items-center gap-2">
              <span className="w-1.5 h-7 bg-[#6b4c8a] rounded-full inline-block" />
              大島紬を売るなら｜状況別のおすすめ買取方法
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed mb-5">
              大島紬は証紙・作家・状態によって評価が大きく変わります。あなたの状況に合わせて、最適な売り方を選ぶことをおすすめします。
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <Link href="/ranking/" className="block bg-white border border-[#e8ddd0] rounded-lg p-5 hover:border-[#6b4c8a] transition-colors group">
                <p className="text-xs font-bold text-[#c9a76c] mb-1">証紙あり・作家物・状態が良い</p>
                <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] text-sm mb-1">複数社の相見積もりで高価買取を狙う</h3>
                <p className="text-xs text-gray-600">価値の高い大島紬は業者で査定額の差が出やすいため、おすすめ買取業者ランキングで複数社を比較するのが有利です。</p>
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
              href="/articles/kagoshima/"
              className="card hover:border-[#6b4c8a] transition-colors group block"
            >
              <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] mb-2 text-sm">
                鹿児島の着物買取相場
              </h3>
              <p className="text-xs text-gray-600">
                本場大島紬の産地・鹿児島／奄美大島の着物買取相場とおすすめ業者を解説。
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
              href="/articles/obi-price/"
              className="card hover:border-[#6b4c8a] transition-colors group block"
            >
              <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] mb-2 text-sm">
                帯の買取相場
              </h3>
              <p className="text-xs text-gray-600">
                袋帯・名古屋帯・丸帯の買取価格と、西陣織・博多織の高額買取情報。
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 section-primary-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-xl md:text-2xl font-bold mb-4">
            大島紬の正確な価値を知りたい方へ
          </h2>
          <p className="text-sm md:text-base text-gray-600 mb-6 max-w-2xl mx-auto leading-relaxed">
            大島紬の買取相場はあくまで目安です。種類・マルキ数・作家・状態によって実際の査定額は大きく変わります。着物専門の査定員がいる信頼できる業者に無料査定を依頼して、お手持ちの大島紬の正確な価値をご確認ください。
          </p>
          <Link href="/ranking/" className="btn-cta text-base">
            おすすめ買取業者ランキングを見る
          </Link>
        </div>
      </section>

      <SoubaNote />
      <ThemeArticles current="/articles/oshima-tsumugi/" />
    </>
  );
}
