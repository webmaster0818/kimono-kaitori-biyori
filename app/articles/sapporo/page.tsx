import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SoubaNote from "../../components/SoubaNote";

import ThemeArticles from "../../components/ThemeArticles";
export const metadata: Metadata = {
  title: "着物買取 札幌のおすすめ業者4選｜北海道の出張・宅配対応",
  description:
    "札幌・北海道で着物を売るならどこがおすすめ？出張買取・宅配買取に対応した着物買取業者4選を比較。口コミ・評判・買取実績をまとめました。",
  alternates: {
    canonical: "https://kimonokaitori-biyori.com/articles/sapporo/",
  },
  openGraph: { images: ["/og-default.png"],
    title: "着物買取 札幌のおすすめ業者4選｜北海道の出張・宅配対応",
    description:
      "札幌・北海道で着物を売るならどこがおすすめ？出張買取・宅配買取に対応した着物買取業者4選を比較。口コミ・評判・買取実績をまとめました。",
    url: "https://kimonokaitori-biyori.com/articles/sapporo/",
    siteName: "着物の買取びより",
    type: "article",
    locale: "ja_JP",
  },
};

const faqs = [
  {
    question: "札幌で着物の出張買取に来てもらえますか？",
    answer:
      "出張買取に対応している業者を選べば、札幌市内から依頼できます。ただし出張の対応エリアは業者ごとに異なり、北海道を対応エリアに含めていない業者もあります（ウリエルの出張買取の対応エリアは公式サイトで関東・中部・近畿と岡山県と案内されています／2026年11月30日確認）。申し込む前に、各社の公式サイトで北海道が対応エリアに入っているかをご確認ください。",
  },
  {
    question: "北海道の地方都市でも着物買取に来てくれますか？",
    answer:
      "出張買取の対応エリアは業者ごとに異なります。旭川・函館・帯広・釧路・北見などにお住まいの場合は、各社の公式サイトで対応エリアをご確認ください。宅配買取の受付地域と送料の条件も業者ごとに異なるため、各社の公式サイトでご確認ください。",
  },
  {
    question: "北海道の気候で保管していた着物でも売れますか？",
    answer:
      "北海道は本州に比べて湿度が低いため、着物の保存状態が良好なケースが多く見られます。カビやシミが少ない着物は高評価につながります。ただし暖房による乾燥しすぎも生地を傷める原因になるため、適切な保管が重要です。",
  },
  {
    question: "札幌で着物を持ち込める店舗はありますか？",
    answer:
      "持ち込みができるかは業者ごとに異なります。店舗の場所と予約の要否は各社の公式サイトでご確認ください。なおティファナの店舗は東京・埼玉にあり、公式サイトの対応エリアは「東京都内中心、近郊エリア」と記載されています（2026年11月29日確認）ので、札幌からは宅配買取での利用になります。",
  },
  {
    question: "冬場でも着物の出張買取をしてもらえますか？",
    answer:
      "出張買取に対応している業者であれば冬場も依頼できますが、大雪や吹雪の場合は日程変更になることがあります。冬場に外出が難しい場合は、出張買取または宅配買取が選択肢になります。対応エリアは各社の公式サイトでご確認ください。",
  },
];

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://kimonokaitori-biyori.com/og-image.png",
  headline: "着物買取 札幌のおすすめ業者4選｜北海道の出張・宅配対応",
  description:
    "札幌・北海道で着物を高く売るためのおすすめ買取業者4選。宅配・出張買取の対応も充実。",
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
    "@id": "https://kimonokaitori-biyori.com/articles/sapporo/",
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
      name: "札幌の着物買取",
      item: "https://kimonokaitori-biyori.com/articles/sapporo/",
    },
  ],
};

export default function SapporoPage() {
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
          { label: "札幌の着物買取" },
        ]}
      />

      {/* Hero */}
      <section className="py-12 md:py-16 section-primary-light" style={{ backgroundImage: "linear-gradient(135deg, rgba(248,243,250,0.45), rgba(252,248,242,0.40)), url('/images/heroes/sapporo.jpg')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center">
            <span className="inline-block px-4 py-1.5 text-xs font-semibold rounded-full bg-[#6b4c8a] text-white mb-4 tracking-wide">
              2026年最新版
            </span>
            <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-4">
              <span className="text-gradient">着物買取 札幌</span>
              <br className="md:hidden" />
              <span className="block mt-2 text-lg md:text-2xl text-gray-700">
                おすすめ業者4選｜北海道の出張・宅配対応
              </span>
            </h1>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              札幌・北海道で着物を売りたい方に向けて、出張買取・宅配買取に対応したおすすめ業者4選を比較。北海道ならではの着物事情や高く売るコツもまとめました。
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
                <li><a href="#overview" className="text-[#6b4c8a] hover:underline">1. 札幌・北海道の着物買取事情</a></li>
                <li><a href="#recommended" className="text-[#6b4c8a] hover:underline">2. 札幌のおすすめ着物買取業者4選</a></li>
                <li><a href="#comparison" className="text-[#6b4c8a] hover:underline">3. 4社の買取方法・対応エリア比較</a></li>
                <li><a href="#market" className="text-[#6b4c8a] hover:underline">4. 着物の種類別の落札相場</a></li>
                <li><a href="#area" className="text-[#6b4c8a] hover:underline">5. 北海道の出張買取対応エリア</a></li>
                <li><a href="#tips" className="text-[#6b4c8a] hover:underline">6. 札幌で着物を高く売るコツ</a></li>
                <li><a href="#faq" className="text-[#6b4c8a] hover:underline">7. よくある質問</a></li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* 札幌の着物買取事情 */}
      <section id="overview" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            札幌・北海道の着物買取事情
          </h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed">
            <p>
              札幌は北海道最大の都市であり、着物買取業者も充実しています。北海道は本州に比べて湿度が低いため、着物の保存状態が良好なケースが多く、<strong>高額査定につながりやすい地域</strong>です。
            </p>
            <p>
              一方で、北海道は広大なため地方都市では持ち込みできる買取店が限られます。そのため出張買取や宅配買取が選ばれやすい地域です。ただし出張の対応エリアは業者ごとに異なり、北海道を対応エリアに含めていない業者もあります（ウリエルの出張買取の対応エリアは公式サイトで関東・中部・近畿と岡山県と案内されています／2026年11月30日確認）。
            </p>
            <p>
              札幌市内では大通・すすきの・琴似エリアに買取店が集中。JRや地下鉄の駅から徒歩圏内の店舗が多く、持ち込み買取も便利です。
            </p>
          </div>

          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5 text-center">
              <p className="text-2xl font-bold text-[#6b4c8a] mb-1">低湿度</p>
              <p className="text-xs text-gray-600">着物の保存に適した気候</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5 text-center">
              <p className="text-2xl font-bold text-[#c9a76c] mb-1">出張・宅配</p>
              <p className="text-xs text-gray-600">広大なエリアをカバー</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5 text-center">
              <p className="text-2xl font-bold text-[#e8a0b6] mb-1">190万人</p>
              <p className="text-xs text-gray-600">札幌市の人口規模</p>
            </div>
          </div>
        </div>
      </section>

      {/* おすすめ5選 */}
      <section id="recommended" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            札幌のおすすめ着物買取業者4選
          </h2>

          <div className="space-y-6">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#c9a76c] text-white text-xs font-bold px-3 py-1 rounded-full">第1位</span>
                <h3 className="text-lg font-bold text-[#6b4c8a]">買取大吉</h3>
              </div>
              <p className="text-sm leading-relaxed text-gray-700 mb-4">
                全国2,700店舗以上を展開する買取専門店です。当サイトのレビューで公式確認した買取方法は店舗・出張・催事で、宅配買取には対応していません。札幌市内の店舗の場所と出張の対応エリアは、公式サイトの店舗検索でご確認ください。
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">買取方法</p>
                  <p className="font-semibold">店舗・出張・催事</p>
                </div>
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">札幌の店舗</p>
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
                <span className="bg-[#6b4c8a] text-white text-xs font-bold px-3 py-1 rounded-full">第3位</span>
                <h3 className="text-lg font-bold text-[#6b4c8a]">ティファナ</h3>
              </div>
              <p className="text-sm leading-relaxed text-gray-700 mb-4">
                東京を中心に展開するリユース企業です。公式サイトに記載されている出張の対応エリアは「東京都内中心、近郊エリア」で、店舗も東京・埼玉にあります。一時停止していた宅配買取は、申込みの受付が再開しています（公式サイト 2026年12月25日確認）。ただし、宅配の取扱アイテム一覧に着物の記載はありません。北海道から利用したい場合は、着物を送れるかを申込み前に公式へ確認してください。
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
                <span className="bg-[#6b4c8a] text-white text-xs font-bold px-3 py-1 rounded-full">第4位</span>
                <h3 className="text-lg font-bold text-[#6b4c8a]">ヒカカク</h3>
              </div>
              <p className="text-sm leading-relaxed text-gray-700 mb-4">
                複数の買取業者から一括で見積もりが取れる比較サイト。北海道の業者を含む多数の提携先から最高額を提示してくれた業者を選べます。業者選びに迷ったらまずここで比較することをおすすめします。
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
            4社の買取方法・対応エリア比較
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#6b4c8a] text-white">
                  <th className="px-4 py-3 text-left font-semibold rounded-tl-lg">業者名</th>
                  <th className="px-4 py-3 text-left font-semibold">持ち込み</th>
                  <th className="px-4 py-3 text-left font-semibold">出張</th>
                  <th className="px-4 py-3 text-left font-semibold">宅配</th>
                  <th className="px-4 py-3 text-left font-semibold rounded-tr-lg">北海道の対応力</th>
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
                  <td className="px-4 py-3 text-gray-400">-</td>
                  <td className="px-4 py-3 text-gray-400">-</td>
                  <td className="px-4 py-3 text-gray-700">北海道は店舗・出張の対象外（宅配は着物の可否を要確認）</td>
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
      <section id="market" className="py-10">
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
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">大島紬</td>
                  <td className="px-4 py-3 text-gray-700">300件（直近90日）</td>
                  <td className="px-4 py-3 font-medium">約2,684円</td>
                  <td className="px-4 py-3 text-gray-700">88,000円（本場大島紬の訪問着・未使用品）</td>
                  <td className="px-4 py-3 text-gray-700">2026年11月4日</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">袋帯（正絹）</td>
                  <td className="px-4 py-3 text-gray-700">6,842件（直近30日）</td>
                  <td className="px-4 py-3 font-medium">約5,014円</td>
                  <td className="px-4 py-3 text-gray-700">607,200円（明綴れ・全通柄の袋帯）</td>
                  <td className="px-4 py-3 text-gray-700">2026年11月3日</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">黒留袖</td>
                  <td className="px-4 py-3 text-gray-700">1,225件（直近30日）</td>
                  <td className="px-4 py-3 font-medium">約2,733円</td>
                  <td className="px-4 py-3 text-gray-700">154,000円（人間国宝・森口華弘の作品）</td>
                  <td className="px-4 py-3 text-gray-700">2026年10月18日</td>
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
            北海道の出張買取対応エリア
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
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">札幌市内</td>
                  <td className="px-4 py-3 text-gray-700">中央区・北区・東区・白石区・豊平区・西区</td>
                  <td className="px-4 py-3 font-medium text-green-600">全社対応・即日可能</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">道央エリア</td>
                  <td className="px-4 py-3 text-gray-700">小樽・千歳・恵庭・江別・北広島</td>
                  <td className="px-4 py-3 font-medium text-green-600">ほぼ全社対応</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">道北・道東</td>
                  <td className="px-4 py-3 text-gray-700">旭川・帯広・釧路・北見</td>
                  <td className="px-4 py-3 font-medium text-green-600">主要業者対応</td>
                </tr>
                <tr className="bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] rounded-bl-lg">道南エリア</td>
                  <td className="px-4 py-3 text-gray-700">函館・室蘭・苫小牧</td>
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
            札幌で着物を高く売るコツ
          </h2>
          <div className="space-y-5">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">コツ1：宅配買取も選択肢に入れる</h3>
              <p className="text-sm leading-relaxed text-gray-700">北海道は広大なため、地域によっては出張買取が難しい場合があります。宅配買取なら持ち込みや出張が難しい地域からも申し込めます。受付地域と送料の条件は業者ごとに異なるため、各社の公式サイトでご確認ください。</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">コツ2：証紙やたとう紙を一緒に出す</h3>
              <p className="text-sm leading-relaxed text-gray-700">大島紬や結城紬など産地証紙がある着物は、証紙の有無で買取額が大きく変わります。保管時のたとう紙（畳紙）も一緒に出してください。</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">コツ3：暖房による乾燥に注意</h3>
              <p className="text-sm leading-relaxed text-gray-700">北海道の冬は暖房を多用するため、室内が極端に乾燥することがあります。正絹の着物は乾燥しすぎると生地が傷むため、売却を決めたら早めに査定に出してください。</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">コツ4：着物専門の業者を選ぶ</h3>
              <p className="text-sm leading-relaxed text-gray-700">総合リサイクルショップでは着物の価値を見落とされることがあります。着物に詳しい人が査定するかを、申し込む前に確認することをおすすめします。</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">コツ5：複数社で見積もりを比較</h3>
              <p className="text-sm leading-relaxed text-gray-700">ヒカカクの一括比較を使えば複数業者の見積もりを一度に取得可能。業者によって得意ジャンルが異なるため、3社以上の比較がおすすめです。</p>
            </div>
          </div>
        </div>
      </section>

      {/* 押し買い予防 */}
      <section id="oshigai" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            札幌で訪問買取（押し買い）トラブルに遭わないために
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            「不用品を何でも買い取ります」と突然自宅を訪ね、着物や貴金属を強引に安値で買い取っていく、いわゆる「押し買い」は、特定商取引法の「訪問購入」として規制されています。消費者が頼んでいないのに自宅に来て勧誘する行為（不招請勧誘）自体が禁止されているため、約束のない飛び込みの買取業者はその場で断るのが最も安全です。
          </p>
          <ul className="space-y-2 text-sm text-gray-700 mb-4">
            <li className="bg-white border border-[#e8ddd0] rounded-xl p-3">約束のない訪問買取は、玄関を開けずに断る。応対する場合も会社名・古物商許可を確認する</li>
            <li className="bg-white border border-[#e8ddd0] rounded-xl p-3">「着物を見せるだけのつもりが貴金属も査定させてほしいと言われた」が典型的な流れ。売る気のない品は見せない・渡さない</li>
            <li className="bg-white border border-[#e8ddd0] rounded-xl p-3">万一契約しても、契約書面を受け取った日を含め8日間はクーリング・オフ（無条件解約）ができ、期間中は品物の引き渡しを拒むことができます</li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            不安を感じたら、<a href="https://www.city.sapporo.jp/shohi/01-shohi/01-soudan/details/telephone.html" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">札幌市消費者センター</a>（相談専用電話 011-728-2121）または全国共通の消費者ホットライン「<span className="font-bold">188</span>」に相談してください。※連絡先は2026年7月に公式サイトで確認。押し買いの手口や対処法は<Link href="/articles/trouble-prevention/" className="text-[#6b4c8a] underline">着物買取のトラブル回避ガイド</Link>で詳しく解説しています。
          </p>
          <p className="text-xs text-gray-500 leading-relaxed">
            なお、全国の織物・着物の実売データ（公開オークション落札相場）の一覧と調査方法は<Link href="/articles/souba-method/" className="text-[#6b4c8a] underline">相場データの調査方法</Link>をご覧ください。
          </p>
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
              <p className="text-xs text-gray-600">買取大吉などおすすめの業者を比較。</p>
            </Link>
            <Link href="/articles/takuhai-kaitori/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] mb-2 text-sm">宅配買取の流れ</h3>
              <p className="text-xs text-gray-600">宅配買取の手順と注意点を詳しく解説。</p>
            </Link>
            <Link href="/articles/shutcho-kaitori/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] mb-2 text-sm">出張買取の流れ</h3>
              <p className="text-xs text-gray-600">出張買取の手順とメリットを詳しく解説。</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 section-primary-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-xl md:text-2xl font-bold mb-4">
            札幌で着物を売るなら、まず無料査定から
          </h2>
          <p className="text-sm md:text-base text-gray-600 mb-6 max-w-2xl mx-auto leading-relaxed">
            北海道の低湿度環境で保存状態の良い着物は高額査定のチャンス。複数業者の無料査定で最高額をご確認ください。
          </p>
          <Link href="/ranking/" className="btn-cta text-base">
            おすすめ買取業者ランキングへ
          </Link>
        </div>
      </section>

      <SoubaNote />
      <ThemeArticles current="/articles/sapporo/" />
    </>
  );
}
