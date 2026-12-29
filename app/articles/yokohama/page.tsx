import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SoubaNote from "../../components/SoubaNote";

import ThemeArticles from "../../components/ThemeArticles";
export const metadata: Metadata = {
  title: "着物買取 横浜のおすすめ業者5選｜神奈川エリアの出張対応",
  description:
    "横浜・神奈川で着物を売るならどこがおすすめ？出張買取対応の着物買取業者5選を比較。口コミ・評判・買取実績をまとめました。",
  alternates: {
    canonical: "https://kimonokaitori-biyori.com/articles/yokohama/",
  },
  openGraph: { images: ["/og-default.png"],
    title: "着物買取 横浜のおすすめ業者5選｜神奈川エリアの出張対応",
    description:
      "横浜・神奈川で着物を売るならどこがおすすめ？出張買取対応の着物買取業者5選を比較。口コミ・評判・買取実績をまとめました。",
    url: "https://kimonokaitori-biyori.com/articles/yokohama/",
    siteName: "着物の買取びより",
    type: "article",
    locale: "ja_JP",
  },
};

const faqs = [
  {
    question: "横浜で着物の出張買取に来てもらえますか？",
    answer:
      "買取大吉とウリエルは神奈川県で出張買取を利用できます（ウリエルの公式の着物買取ページに記載の対応エリアに神奈川県が含まれています）。市区町村ごとの対応と費用は、申込前に各社の公式サイトでご確認ください。",
  },
  {
    question: "横浜市内で着物を持ち込める店舗はありますか？",
    answer:
      "はい、持ち込みに対応している業者があります。店舗の場所は業者ごとに異なるため、各社の公式サイトの店舗検索でご確認ください。なおティファナの店舗は東京・埼玉にあります。",
  },
  {
    question: "神奈川県で着物の宅配買取は利用できますか？",
    answer:
      "宅配買取に対応している業者を選べば利用できます。受付地域・送料・梱包キットの有無は業者ごとに異なるため、各社の公式サイトでご確認ください。ウリエルは出張・催事の買取で、宅配買取の案内は公式にありません。",
  },
  {
    question: "古い着物やシミがある着物でも買い取ってもらえますか？",
    answer:
      "はい、買取大吉やウリエルはシミ・汚れ・色褪せがある着物でも査定してくれます。正絹の素材や有名作家の作品であれば、多少の難があっても値段がつく可能性があります。まずは無料査定に出してみてください。",
  },
  {
    question: "横浜で着物と一緒に和装小物も売れますか？",
    answer:
      "はい、ほとんどの買取業者は着物と一緒に帯・帯締め・帯揚げ・草履・バッグなどの和装小物も買い取ってくれます。着物と帯をセットで出すと、コーディネートとしての付加価値が認められて査定額がアップする可能性があります。",
  },
];

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://kimonokaitori-biyori.com/og-image.png",
  headline: "着物買取 横浜のおすすめ業者5選｜神奈川エリアの出張対応",
  description:
    "横浜・神奈川で着物を高く売るためのおすすめ買取業者5選。出張買取対応も充実。",
  datePublished: "2026-04-26",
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
    "@id": "https://kimonokaitori-biyori.com/articles/yokohama/",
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
      name: "コラム",
      item: "https://kimonokaitori-biyori.com/articles/",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "横浜の着物買取",
      item: "https://kimonokaitori-biyori.com/articles/yokohama/",
    },
  ],
};

export default function YokohamaPage() {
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
          { label: "コラム", href: "/articles/" },
          { label: "横浜の着物買取" },
        ]}
      />

      {/* Hero */}
      <section className="py-12 md:py-16 section-primary-light" style={{ backgroundImage: "linear-gradient(135deg, rgba(248,243,250,0.45), rgba(252,248,242,0.40)), url('/images/heroes/yokohama.jpg')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center">
            <span className="inline-block px-4 py-1.5 text-xs font-semibold rounded-full bg-[#6b4c8a] text-white mb-4 tracking-wide">
              2026年最新版
            </span>
            <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-4">
              <span className="text-gradient">着物買取 横浜</span>
              <br className="md:hidden" />
              <span className="block mt-2 text-lg md:text-2xl text-gray-700">
                おすすめ業者5選｜神奈川エリアの出張対応
              </span>
            </h1>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              横浜・神奈川で着物を売りたい方に向けて、出張買取・持ち込み・宅配に対応したおすすめ業者5選を比較。横浜エリアならではの着物事情や高く売るコツもまとめました。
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
                <li><a href="#overview" className="text-[#6b4c8a] hover:underline">1. 横浜・神奈川の着物買取事情</a></li>
                <li><a href="#recommended" className="text-[#6b4c8a] hover:underline">2. 横浜のおすすめ着物買取業者5選</a></li>
                <li><a href="#comparison" className="text-[#6b4c8a] hover:underline">3. 5社の買取方法・対応エリア比較</a></li>
                <li><a href="#local-kimono" className="text-[#6b4c8a] hover:underline">4. 着物の種類別の落札相場</a></li>
                <li><a href="#area" className="text-[#6b4c8a] hover:underline">5. 神奈川県の出張買取対応エリア</a></li>
                <li><a href="#tips" className="text-[#6b4c8a] hover:underline">6. 横浜で着物を高く売るコツ</a></li>
                <li><a href="#faq" className="text-[#6b4c8a] hover:underline">7. よくある質問</a></li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* 横浜の着物買取事情 */}
      <section id="overview" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            横浜・神奈川の着物買取事情
          </h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed">
            <p>
              横浜は東京に次ぐ大都市であり、着物の買取需要も非常に高い地域です。横浜中華街や元町エリアには和装で訪れる方も多く、着物文化が息づいています。
            </p>
            <p>
              神奈川県は鎌倉・箱根などの観光地もあり、<strong>訪問着や付け下げなどフォーマル着物の需要が安定</strong>しています。横浜開港以来の歴史から、横浜スカーフなど絹製品との関わりも深い地域です。
            </p>
            <p>
              横浜市内には買取店が多数あり持ち込み買取に便利。郊外エリアへの出張買取も活発です。東京の業者も神奈川エリアをカバーしており選択肢が豊富です。
            </p>
          </div>

          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5 text-center">
              <p className="text-2xl font-bold text-[#6b4c8a] mb-1">370万人</p>
              <p className="text-xs text-gray-600">横浜市の人口規模</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5 text-center">
              <p className="text-2xl font-bold text-[#c9a76c] mb-1">東京近郊</p>
              <p className="text-xs text-gray-600">都内業者もカバーする好立地</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5 text-center">
              <p className="text-2xl font-bold text-[#e8a0b6] mb-1">絹の街</p>
              <p className="text-xs text-gray-600">開港以来の絹貿易の歴史</p>
            </div>
          </div>
        </div>
      </section>

      {/* おすすめ5選 */}
      <section id="recommended" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            横浜のおすすめ着物買取業者5選
          </h2>

          <div className="space-y-6">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#c9a76c] text-white text-xs font-bold px-3 py-1 rounded-full">第1位</span>
                <h3 className="text-lg font-bold text-[#6b4c8a]">買取大吉</h3>
              </div>
              <p className="text-sm leading-relaxed text-gray-700 mb-4">
                全国2,700店舗以上を展開する買取専門店です。当サイトのレビューで公式確認した買取方法は店舗・出張・催事で、宅配買取には対応していません。横浜市内の店舗の場所と出張の対応エリアは、公式サイトの店舗検索でご確認ください。
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">買取方法</p>
                  <p className="font-semibold">店舗・出張・催事</p>
                </div>
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">横浜の店舗</p>
                  <p className="font-semibold">公式の店舗検索で確認</p>
                </div>
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">査定料</p>
                  <p className="font-semibold text-green-600">無料</p>
                </div>
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">出張対応</p>
                  <p className="font-semibold">公式で要確認</p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#e8ddd0] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#6b4c8a] text-white text-xs font-bold px-3 py-1 rounded-full">第2位</span>
                <h3 className="text-lg font-bold text-[#6b4c8a]">ウリエル</h3>
              </div>
              <p className="text-sm leading-relaxed text-gray-700 mb-4">
                着物買取の業者で、当サイトのレビューで公式確認した買取方法は出張買取と催事買取です（宅配買取の案内は公式にありません。店頭は川崎の1店舗）。公式の対応エリアに神奈川県が含まれています。市区町村ごとの対応は申込前に公式サイトでご確認ください。
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">買取方法</p>
                  <p className="font-semibold">出張・催事</p>
                </div>
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">強み</p>
                  <p className="font-semibold">着物専門査定</p>
                </div>
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">査定料</p>
                  <p className="font-semibold text-green-600">無料</p>
                </div>
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">特徴</p>
                  <p className="font-semibold">大量買取に対応</p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#e8ddd0] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#6b4c8a] text-white text-xs font-bold px-3 py-1 rounded-full">第3位</span>
                <h3 className="text-lg font-bold text-[#6b4c8a]">RECLO（リクロ）</h3>
              </div>
              <p className="text-sm leading-relaxed text-gray-700 mb-4">
                RECLO（リクロ）の公式買取サービスはブランドバッグ・衣料・時計・ジュエリーなどのブランド品が中心で、当サイトが2026年7月に確認した時点では、公式サイトに着物買取の受付ページがありませんでした（<a href="/reviews/reclo/" className="text-[#6b4c8a] underline">RECLOのレビュー</a>）。2026年12月9日時点では買取サイトがメンテナンス中で、内容を確認できません。着物を宅配で売る場合は、着物の受付を公式サイトで確認できる業者を選んでください。
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">買取方法</p>
                  <p className="font-semibold">要確認</p>
                </div>
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">強み</p>
                  <p className="font-semibold">ブランド品が中心</p>
                </div>
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">送料</p>
                  <p className="font-semibold">要確認</p>
                </div>
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">特徴</p>
                  <p className="font-semibold">着物の受付は未確認</p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#e8ddd0] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#6b4c8a] text-white text-xs font-bold px-3 py-1 rounded-full">第4位</span>
                <h3 className="text-lg font-bold text-[#6b4c8a]">ティファナ</h3>
              </div>
              <p className="text-sm leading-relaxed text-gray-700 mb-4">
                東京を中心に展開するリユース企業です。店舗は東京・埼玉にあり、公式サイトに記載されている出張の対応エリアは「東京都内中心、近郊エリア」です。神奈川県が対象になるかは公式サイトでご確認ください。一時停止していた宅配買取は、申込みの受付が再開しています（公式サイト 2026年12月25日確認）。ただし、宅配の取扱アイテム一覧に着物の記載はないため、送れるかを申込み前に公式へ確認してください。
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">買取方法</p>
                  <p className="font-semibold">出張・店頭（東京中心）</p>
                </div>
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">対応エリア</p>
                  <p className="font-semibold">東京都内中心・近郊</p>
                </div>
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">査定料</p>
                  <p className="font-semibold text-green-600">無料</p>
                </div>
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">特徴</p>
                  <p className="font-semibold">宅配は着物の可否を要確認</p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#e8ddd0] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#6b4c8a] text-white text-xs font-bold px-3 py-1 rounded-full">第5位</span>
                <h3 className="text-lg font-bold text-[#6b4c8a]">ヒカカク</h3>
              </div>
              <p className="text-sm leading-relaxed text-gray-700 mb-4">
                複数の買取業者から一括で見積もりが取れる比較サイト。横浜・神奈川エリアの業者を含む多数の提携先から最高額を提示してくれた業者を選べます。効率的に最高値を見つけたい方におすすめ。
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">サービス種別</p>
                  <p className="font-semibold">一括査定比較</p>
                </div>
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">提携業者数</p>
                  <p className="font-semibold">多数</p>
                </div>
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">利用料</p>
                  <p className="font-semibold text-green-600">無料</p>
                </div>
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">特徴</p>
                  <p className="font-semibold">複数社を一括比較</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 比較表 */}
      <section id="comparison" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            5社の買取方法・対応エリア比較
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#6b4c8a] text-white">
                  <th className="px-4 py-3 text-left font-semibold rounded-tl-lg">業者名</th>
                  <th className="px-4 py-3 text-left font-semibold">持ち込み</th>
                  <th className="px-4 py-3 text-left font-semibold">出張</th>
                  <th className="px-4 py-3 text-left font-semibold">宅配</th>
                  <th className="px-4 py-3 text-left font-semibold rounded-tr-lg">横浜の対応力</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">買取大吉</td>
                  <td className="px-4 py-3 text-gray-400">-</td>
                  <td className="px-4 py-3 text-green-600 font-bold">&#10003;</td>
                  <td className="px-4 py-3 text-green-600 font-bold">&#10003;</td>
                  <td className="px-4 py-3 text-gray-700">店舗の場所・出張エリアは公式で要確認</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">ウリエル</td>
                  <td className="px-4 py-3 text-gray-400">-</td>
                  <td className="px-4 py-3 text-gray-400">-</td>
                  <td className="px-4 py-3 text-green-600 font-bold">&#10003;</td>
                  <td className="px-4 py-3 text-gray-700">神奈川県は公式の対応エリア内（出張・催事）</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">RECLO</td>
                  <td className="px-4 py-3 text-gray-400">-</td>
                  <td className="px-4 py-3 text-gray-400">-</td>
                  <td className="px-4 py-3 text-gray-400">-</td>
                  <td className="px-4 py-3 text-gray-700">着物の受付は公式で未確認（買取サイトはメンテナンス中）</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">ティファナ</td>
                  <td className="px-4 py-3 text-gray-400">-</td>
                  <td className="px-4 py-3 text-green-600 font-bold">&#10003;</td>
                  <td className="px-4 py-3 text-gray-400">-</td>
                  <td className="px-4 py-3 text-gray-700">出張は東京都内中心・近郊（宅配は着物の可否を要確認）</td>
                </tr>
                <tr className="bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] rounded-bl-lg">ヒカカク</td>
                  <td className="px-4 py-3 text-gray-400">-</td>
                  <td className="px-4 py-3 text-gray-400">-</td>
                  <td className="px-4 py-3 text-gray-400">-</td>
                  <td className="px-4 py-3 text-gray-700 rounded-br-lg">一括比較サービス</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 買取相場 */}
      <section id="local-kimono" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            着物の種類別の落札相場
          </h2>
          <p className="text-sm md:text-base mb-6 leading-relaxed">
            着物を売る前の目安として、当サイトが集計した公開オークションの落札データを種類別にまとめました。業者によって査定額には差があるため、複数社で比較することが重要です。
          </p>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#6b4c8a] text-white">
                  <th className="px-4 py-3 text-left font-semibold rounded-tl-lg">着物・帯の種類</th>
                  <th className="px-4 py-3 text-left font-semibold">落札件数</th>
                  <th className="px-4 py-3 text-left font-semibold">平均落札価格</th>
                  <th className="px-4 py-3 text-left font-semibold">最高落札価格（単品）</th>
                  <th className="px-4 py-3 text-left font-semibold rounded-tr-lg">集計日</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">訪問着</td>
                  <td className="px-4 py-3 text-gray-700">2,297件（直近30日）</td>
                  <td className="px-4 py-3 font-medium">約4,820円</td>
                  <td className="px-4 py-3 text-gray-700">363,000円（加賀友禅・初代 由水十久の未使用品）</td>
                  <td className="px-4 py-3 text-gray-700">2026年10月19日</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">振袖</td>
                  <td className="px-4 py-3 text-gray-700">2,666件（直近30日）</td>
                  <td className="px-4 py-3 font-medium">約6,269円</td>
                  <td className="px-4 py-3 text-gray-700">275,000円（藤娘きぬたやの総絞り振袖）</td>
                  <td className="px-4 py-3 text-gray-700">2026年10月20日</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">黒留袖</td>
                  <td className="px-4 py-3 text-gray-700">1,225件（直近30日）</td>
                  <td className="px-4 py-3 font-medium">約2,733円</td>
                  <td className="px-4 py-3 text-gray-700">154,000円（人間国宝・森口華弘の作品）</td>
                  <td className="px-4 py-3 text-gray-700">2026年10月18日</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">付け下げ</td>
                  <td className="px-4 py-3 text-gray-700">230件（直近30日）</td>
                  <td className="px-4 py-3 font-medium">約3,871円</td>
                  <td className="px-4 py-3 text-gray-700">107,800円（志ま亀の付け下げ）</td>
                  <td className="px-4 py-3 text-gray-700">2026年10月21日</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">袋帯（正絹）</td>
                  <td className="px-4 py-3 text-gray-700">6,842件（直近30日）</td>
                  <td className="px-4 py-3 font-medium">約5,014円</td>
                  <td className="px-4 py-3 text-gray-700">607,200円（明綴れ・全通柄の袋帯）</td>
                  <td className="px-4 py-3 text-gray-700">2026年11月3日</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3 leading-relaxed">
            出典：オークファン（aucfan.com）・Yahoo!オークション落札相場を当サイトが集計。地域別の集計ではありません。最高落札価格には、件数・平均の集計期間より前の落札が含まれる場合があります。落札価格は業者の買取査定額とは違います。売買の手数料や業者の利益が入るため、査定額はこれより低くなるのが普通です。集計の条件とほかの種類の数値は<Link href="/articles/kimono-market-price/" className="text-[#6b4c8a] underline">着物の種類別の買取相場と実売データ</Link>をご覧ください。
          </p>
        </div>
      </section>

      {/* 出張買取対応エリア */}
      <section id="area" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            神奈川県の出張買取対応エリア
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#6b4c8a] text-white">
                  <th className="px-4 py-3 text-left font-semibold rounded-tl-lg">エリア</th>
                  <th className="px-4 py-3 text-left font-semibold">主な地域</th>
                  <th className="px-4 py-3 text-left font-semibold rounded-tr-lg">対応状況</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">横浜市内</td>
                  <td className="px-4 py-3 text-gray-700">西区・中区・神奈川区・港北区・青葉区・戸塚区など</td>
                  <td className="px-4 py-3 font-medium text-green-600">全社対応・即日可能</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">川崎エリア</td>
                  <td className="px-4 py-3 text-gray-700">川崎区・中原区・高津区・宮前区・麻生区</td>
                  <td className="px-4 py-3 font-medium text-green-600">全社対応</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">湘南エリア</td>
                  <td className="px-4 py-3 text-gray-700">藤沢・鎌倉・茅ヶ崎・平塚・大磯</td>
                  <td className="px-4 py-3 font-medium text-green-600">ほぼ全社対応</td>
                </tr>
                <tr className="bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] rounded-bl-lg">県西エリア</td>
                  <td className="px-4 py-3 text-gray-700">小田原・箱根・秦野・南足柄</td>
                  <td className="px-4 py-3 font-medium text-green-600 rounded-br-lg">主要業者対応</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 高く売るコツ */}
      <section id="tips" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            横浜で着物を高く売るコツ
          </h2>
          <div className="space-y-5">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">コツ1：東京の業者も比較対象に</h3>
              <p className="text-sm leading-relaxed text-gray-700">横浜は東京に近いため、都内の大手買取業者も出張買取に対応しています。より多くの業者で比較することで最高額を引き出せます。</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">コツ2：証紙・たとう紙を一緒に出す</h3>
              <p className="text-sm leading-relaxed text-gray-700">産地の証紙やたとう紙（畳紙）があると査定額がアップします。購入時の領収書やブランドタグも保管している場合は一緒に出してください。</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">コツ3：着物専門の業者を選ぶ</h3>
              <p className="text-sm leading-relaxed text-gray-700">総合リサイクルショップでは着物の価値を見落とされることがあります。着物に詳しい人が査定するかを、申し込む前に確認することをおすすめします。</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">コツ4：帯と着物をセットで出す</h3>
              <p className="text-sm leading-relaxed text-gray-700">着物と帯をコーディネートとしてセットで出すと、単体よりも高額査定になる可能性があります。和装小物もまとめて出してください。</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">コツ5：ヒカカクで一括比較を活用</h3>
              <p className="text-sm leading-relaxed text-gray-700">ヒカカクの一括査定を使えば、複数業者の見積もりを一度に比較できます。横浜は業者の選択肢が多いため、比較するほど有利です。</p>
            </div>
          </div>
        </div>
      </section>

      {/* 相談窓口 */}
      <section id="local-support" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            横浜市の相談窓口｜訪問購入のクーリング・オフ
          </h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed text-gray-700">
            <p>
              自宅に業者を招く出張買取（訪問購入）は特定商取引法の対象で、契約書面を受け取った日を含めて<strong>8日間はクーリング・オフ（無条件解約）</strong>ができます。さらにクーリング・オフ期間中は、業者に着物など品物の引き渡しを拒むことができます（引渡し拒否権）。
            </p>
            <p>
              「頼んでいないのに業者が来て買い取られた」「解約したいのに応じてくれない」といったトラブルに遭ったら、一人で抱え込まず<a href="https://www.yokohama-consumer.or.jp/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">横浜市消費生活総合センター</a>（港南区上大岡西・ゆめおおおかオフィスタワー4階）にご相談ください。全国共通の消費者ホットライン<strong>「188（いやや！）」</strong>に電話すると、お近くの相談窓口につながります。※2026年7月に公式サイトで確認
            </p>
            <p>
              電話相談は<strong>045-845-6666</strong>（横浜市消費生活総合センター・相談専用／平日9時〜18時、土曜・日曜9時〜16時45分は電話相談のみ）へ。※電話番号も2026年7月に公式サイトで確認
            </p>
            <p>
              押し買いの手口や対処法は<Link href="/articles/trouble-prevention/" className="text-[#6b4c8a] underline">着物買取のトラブル防止ガイド</Link>で詳しく解説しています。なお、織物・着物の種類ごとの実際の落札相場（実売データ）は<Link href="/articles/souba-method/" className="text-[#6b4c8a] underline">実売データの調査方法・一覧</Link>で公開しています。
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
              <details key={index} className="bg-white border border-[#e8ddd0] rounded-xl overflow-hidden group">
                <summary className="px-5 py-4 cursor-pointer font-semibold text-sm md:text-base hover:bg-[#faf8f5] transition-colors list-none flex items-center justify-between">
                  <span className="flex items-center gap-3">
                    <span className="text-[#c9a76c] font-bold text-lg">Q.</span>
                    {faq.question}
                  </span>
                  <span className="text-[#6b4c8a] text-xl ml-4 group-open:rotate-45 transition-transform">+</span>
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
            <Link href="/ranking/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] mb-2 text-sm">着物買取おすすめランキング</h3>
              <p className="text-xs text-gray-600">買取大吉・ウリエルなどおすすめ5社を比較。</p>
            </Link>
            <Link href="/articles/tokyo/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] mb-2 text-sm">東京の着物買取業者5選</h3>
              <p className="text-xs text-gray-600">東京都内の着物買取おすすめ業者を比較。</p>
            </Link>
            <Link href="/articles/sell-high-tips/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] mb-2 text-sm">着物を高く売るコツ</h3>
              <p className="text-xs text-gray-600">査定額アップのための実践テクニック。</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 section-primary-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-xl md:text-2xl font-bold mb-4">
            横浜で着物を売るなら、まず無料査定から
          </h2>
          <p className="text-sm md:text-base text-gray-600 mb-6 max-w-2xl mx-auto leading-relaxed">
            横浜・神奈川エリアで着物を適正価格で買取。複数業者の無料査定で最高額をご確認ください。
          </p>
          <Link href="/ranking/" className="btn-cta text-base">
            おすすめ買取業者ランキングへ
          </Link>
        </div>
      </section>

      <SoubaNote />
      <ThemeArticles current="/articles/yokohama/" />
    </>
  );
}
