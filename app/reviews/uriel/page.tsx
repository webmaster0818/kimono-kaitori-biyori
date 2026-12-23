import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SoubaNote from "../../components/SoubaNote";
import GoogleReviewNote from "../../components/GoogleReviewNote";

import ThemeArticles from "../../components/ThemeArticles";
export const metadata: Metadata = {
  title: "ウリエルの着物買取｜出張買取の評判・口コミを検証",
  description:
    "ウリエルの着物買取サービスを検証。運営は株式会社クオーレ。出張買取・催事買取に対応し、関東・中部・近畿・岡山の対応エリア、クーリングオフ8日間、即現金払いの実力を口コミとともにレビュー。",
  alternates: {
    canonical: "https://kimonokaitori-biyori.com/reviews/uriel/",
  },
  openGraph: { images: ["/og-default.png"],
    title: "ウリエルの着物買取｜出張買取の評判・口コミを検証",
    description:
      "ウリエルの出張買取専門の着物買取サービスを検証。口コミ・評判・買取実績を公開情報と実売データにもとづいてレビュー。",
    url: "https://kimonokaitori-biyori.com/reviews/uriel/",
    siteName: "着物の買取びより",
    type: "article",
  },
};

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://kimonokaitori-biyori.com/og-image.png",
  headline: "ウリエルの着物買取｜出張買取の評判・口コミを検証",
  description:
    "ウリエルの着物買取サービスを検証。運営は株式会社クオーレ。出張買取・催事買取に対応。口コミ・評判を公開情報と実売データにもとづいてレビュー。",
  datePublished: "2026-04-15",
  dateModified: "2026-12-17",
  author: { "@type": "Organization", name: "着物の買取びより 編集部", url: "https://kimonokaitori-biyori.com/author/" },
  publisher: {
    "@type": "Organization",
    name: "着物の買取びより",
    url: "https://kimonokaitori-biyori.com",
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://kimonokaitori-biyori.com/reviews/uriel/",
  },
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "ウリエルの出張買取は本当に無料ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "はい、ウリエルの出張買取は査定料・出張料・キャンセル料すべて無料です。査定の結果、金額に納得できなければ無料でお断りできます。",
      },
    },
    {
      "@type": "Question",
      name: "ウリエルの出張買取の対応エリアはどこですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ウリエルは関東（茨城・栃木・埼玉・千葉・東京・神奈川）、中部（岐阜・静岡・愛知）、近畿（三重・兵庫・京都・滋賀・大阪・奈良・和歌山）、中国（岡山）に対応しています。",
      },
    },
    {
      "@type": "Question",
      name: "ウリエルで女性の査定員を希望できますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "はい、公式サイトは「女性スタッフに対応してもらいたい」という希望を事前に受け付けると案内しています。一人暮らしの女性や高齢の方でも安心して出張買取を利用できます。予約時にお申し出ください。",
      },
    },
    {
      "@type": "Question",
      name: "ウリエルのクーリングオフ制度について教えてください",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ウリエルの出張買取では、特定商取引法に基づくクーリングオフ制度が適用されます。契約日を含めて8日間以内であれば、無条件で契約を解除し、品物を返却してもらえます。",
      },
    },
    {
      "@type": "Question",
      name: "ウリエルでは着物以外のものも一緒に査定してもらえますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "はい、ウリエルでは着物と一緒にブランド品、貴金属、骨董品、切手、お酒など幅広い品物をまとめて査定してもらえます。まとめ売りで査定額がアップするキャンペーンを行っていることもあります。",
      },
    },
  ],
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
      name: "業者レビュー",
      item: "https://kimonokaitori-biyori.com/reviews/",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "ウリエル",
      item: "https://kimonokaitori-biyori.com/reviews/uriel/",
    },
  ],
};

const localBusinessStructuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "ウリエル",
  "description": "ウリエルは株式会社クオーレが運営する着物買取ブランドです。出張買取・催事買取に対応し、関東・中部・近畿・岡山エリアをカバー。",
};

// A8（着物の出張買取ウリエル）の提供コード。href・img・パラメータは改変しない。
const A8_URIEL_LINK =
  `<a href="https://px.a8.net/svt/ejp?a8mat=4B82L4+5URZG2+5O4W+HVFKY" rel="nofollow">【着物の出張買取ウリエル】</a> <img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4B82L4+5URZG2+5O4W+HVFKY" alt="">`;

export default function UrielReviewPage() {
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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessStructuredData),
        }}
      />

      <Breadcrumb
        items={[
          { label: "業者レビュー", href: "/reviews/" },
          { label: "ウリエル" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 pb-16">
        {/* ヒーローセクション */}
        <header className="mb-12 rounded-2xl p-6 md:p-10 border border-[#e8ddd0]" style={{ backgroundImage: "linear-gradient(135deg, rgba(248,243,250,0.45), rgba(252,248,242,0.40)), url('/images/heroes/uriel.jpg')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block bg-[#c9a76c] text-white text-xs font-bold px-3 py-1 rounded-full">
              出張買取特化
            </span>
            <time dateTime="2026-04-15" className="text-xs text-gray-500">
              2026年4月15日
            </time>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            ウリエルの着物買取
            <br className="md:hidden" />
            <span className="text-[#6b4c8a]">出張買取の評判・口コミ</span>
            を検証
          </h1>
          <p className="text-gray-600 leading-relaxed">
            ウリエルは株式会社クオーレが運営する着物買取ブランドで、出張買取・催事買取に対応しています。
            店頭・持込は川崎の1店舗で、出張買取が中心です。
            関東・中部・近畿・岡山エリアに対応し、即現金払い・クーリングオフ8日間など安心の体制を整えています。
            本記事では、公式サイトで確認したサービス内容と、Googleクチコミの評価・件数（確認日つき）をもとにウリエルを検証します。
          </p>
        </header>

        {/* 目次 */}
        <nav className="bg-[#faf8f5] border border-[#e8ddd0] rounded-lg p-6 mb-12">
          <h2 className="text-lg font-bold text-gray-900 mb-4">目次</h2>
          <ol className="space-y-2 text-sm text-[#6b4c8a]">
            <li>
              <a href="#overview" className="hover:underline">
                1. ウリエルの基本情報
              </a>
            </li>
            <li>
              <a href="#google-reviews" className="hover:underline">
                2. ウリエルの口コミの掲載状況（Googleクチコミの実査）
              </a>
            </li>
            <li>
              <a href="#merit-demerit" className="hover:underline">
                3. メリット・デメリットまとめ
              </a>
            </li>
            <li>
              <a href="#flow" className="hover:underline">
                4. ウリエルの出張買取の流れ
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:underline">
                5. よくある質問（FAQ）
              </a>
            </li>
          </ol>
        </nav>

        {/* 基本情報 */}
        <section id="overview" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            ウリエルの基本情報
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <tbody>
                <tr className="border-b border-[#e8ddd0]">
                  <th className="bg-[#faf8f5] text-left px-4 py-3 font-medium text-gray-700 w-1/3">
                    運営会社
                  </th>
                  <td className="px-4 py-3">
                    株式会社クオーレ（CUORE GROUP INC.）
                    <br />
                    <span className="text-xs text-gray-500">
                      ※「ウリエル」は株式会社クオーレが運営する買取ブランド名です
                    </span>
                  </td>
                </tr>
                <tr className="border-b border-[#e8ddd0]">
                  <th className="bg-[#faf8f5] text-left px-4 py-3 font-medium text-gray-700">
                    本社所在地
                  </th>
                  <td className="px-4 py-3">愛知県大府市柊山町8-53-2</td>
                </tr>
                <tr className="border-b border-[#e8ddd0]">
                  <th className="bg-[#faf8f5] text-left px-4 py-3 font-medium text-gray-700">
                    設立
                  </th>
                  <td className="px-4 py-3">平成23年（2011年）3月</td>
                </tr>
                <tr className="border-b border-[#e8ddd0]">
                  <th className="bg-[#faf8f5] text-left px-4 py-3 font-medium text-gray-700">
                    買取方法
                  </th>
                  <td className="px-4 py-3">出張買取・催事買取</td>
                </tr>
                <tr className="border-b border-[#e8ddd0]">
                  <th className="bg-[#faf8f5] text-left px-4 py-3 font-medium text-gray-700">
                    対応エリア
                  </th>
                  <td className="px-4 py-3">
                    関東（茨城・栃木・埼玉・千葉・東京・神奈川）／中部（岐阜・静岡・愛知）／近畿（三重・兵庫・京都・滋賀・大阪・奈良・和歌山）／中国（岡山）
                  </td>
                </tr>
                <tr className="border-b border-[#e8ddd0]">
                  <th className="bg-[#faf8f5] text-left px-4 py-3 font-medium text-gray-700">
                    対応品目
                  </th>
                  <td className="px-4 py-3">
                    振袖、訪問着、留袖、小紋、紬、帯、和装小物、反物
                  </td>
                </tr>
                <tr className="border-b border-[#e8ddd0]">
                  <th className="bg-[#faf8f5] text-left px-4 py-3 font-medium text-gray-700">
                    特徴
                  </th>
                  <td className="px-4 py-3">出張買取が中心（店頭は川崎の1店舗）・出張料と査定料は無料</td>
                </tr>
                <tr className="border-b border-[#e8ddd0]">
                  <th className="bg-[#faf8f5] text-left px-4 py-3 font-medium text-gray-700">
                    手数料
                  </th>
                  <td className="px-4 py-3">
                    査定料・出張料・キャンセル料すべて無料
                  </td>
                </tr>
                <tr className="border-b border-[#e8ddd0]">
                  <th className="bg-[#faf8f5] text-left px-4 py-3 font-medium text-gray-700">
                    入金方法
                  </th>
                  <td className="px-4 py-3">出張時はその場で現金払い</td>
                </tr>
                <tr className="border-b border-[#e8ddd0]">
                  <th className="bg-[#faf8f5] text-left px-4 py-3 font-medium text-gray-700">
                    クーリングオフ
                  </th>
                  <td className="px-4 py-3">8日間対応</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-gray-500 bg-[#faf8f5] border border-[#e8ddd0] rounded-md px-4 py-3 leading-relaxed">
            ※本ページに記載のサービス情報（運営会社・買取方法・対応エリア・手数料・クーリングオフ等）は、公式サイト（uriel-cuore.co.jp）で2026年7月に確認しています。対応エリアや実施中のサービスは変動する場合がありますので、ご利用前に必ず公式サイトで最新の内容をご確認ください。
          </p>
          <p className="mt-4 text-gray-600 leading-relaxed">
            ウリエルは、愛知県大府市に本社を置く株式会社クオーレ（CUORE GROUP INC.）が運営する買取ブランドです。
            出張買取・催事買取が中心で、店頭・持込買取は川崎の1店舗のみです（公式は「※川崎店以外の店舗は現在準備中です。」と記載・
            <a href="https://www.uriel-cuore.co.jp/shop/" target="_blank" rel="noopener noreferrer" className="underline">公式の店頭買取ページ</a>・2026年12月4日確認）。着物の査定では、産地・技法・作家・状態を
            総合的に判断し、適正な価格を提示してくれます。申し込みのときに、女性スタッフの対応を希望することもできます。
          </p>
        </section>


        {/* 口コミの掲載状況（Googleクチコミの実査・2026-11-18） */}
        <section id="google-reviews" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            ウリエルの口コミの掲載状況（Googleクチコミの実査）
          </h2>

          <GoogleReviewNote slug="uriel" />

          <div className="mt-6 rounded-lg border border-gray-200 bg-white p-5 text-sm leading-relaxed text-gray-700">
            <p className="font-bold text-gray-900 mb-2">Googleクチコミ以外の掲載状況（2026年12月4日確認）</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                口コミの評価：ヒカカク！「ウリエル」<strong>2.67点・3件</strong>（
                <a href="https://hikakaku.com/company/23566/" target="_blank" rel="noopener noreferrer" className="underline">ヒカカク！のウリエルのページ</a>
                ）。同ページの古物商許可番号「愛知県公安委員会 第542791100800号」が、運営会社クオーレの許可番号と一致することを確認しています。3件のため傾向としては読めません。
              </li>
              <li>
                公式サイトの「お客様の声」：<strong>279件</strong>（10件×27ページ＋9件・
                <a href="https://www.uriel-cuore.co.jp/voice/" target="_blank" rel="noopener noreferrer" className="underline">公式のお客様の声</a>
                ）。着物以外の品目やキャンペーン当選者のコメントを含み、公式が選んで掲載している内容です。
              </li>
            </ul>
            <p className="mt-2 text-gray-500">口コミ本文は著作権が投稿者にあるため転載していません。</p>
          </div>
        </section>



        {/* メリット・デメリット */}
        <section id="merit-demerit" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            メリット・デメリットまとめ
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#faf8f5] border border-[#e8ddd0] rounded-lg p-6">
              <h3 className="text-lg font-bold text-[#6b4c8a] mb-4 flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#6b4c8a] text-white text-sm">
                  ○
                </span>
                メリット
              </h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4c8a] mt-0.5 shrink-0">&#10003;</span>
                  <span>
                    出張料・査定料が無料で、金額を聞いて断ってもキャンセル料はかからない（公式の出張買取ページ）
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4c8a] mt-0.5 shrink-0">&#10003;</span>
                  <span>
                    女性スタッフの対応を希望できる（申し込み時に伝える）
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4c8a] mt-0.5 shrink-0">&#10003;</span>
                  <span>
                    出張買取でその場で即現金払い。振込を待つ必要がない
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4c8a] mt-0.5 shrink-0">&#10003;</span>
                  <span>
                    クーリングオフ8日間で安心。売った後でも取り消せる
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4c8a] mt-0.5 shrink-0">&#10003;</span>
                  <span>
                    着物以外の品物もまとめて査定でき、まとめ売りで査定額アップも
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-[#e8ddd0] rounded-lg p-6">
              <h3 className="text-lg font-bold text-red-600 mb-4 flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-600 text-white text-sm">
                  ×
                </span>
                デメリット
              </h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5 shrink-0">&#10007;</span>
                  <span>
                    対応エリアが関東・中部・近畿・岡山に限られ、その他の地方では利用しにくい
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5 shrink-0">&#10007;</span>
                  <span>
                    土日の予約が取りにくい場合がある（特に繁忙期）
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5 shrink-0">&#10007;</span>
                  <span>
                    ウール・化繊など正絹以外の着物は買取不可の場合がある
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5 shrink-0">&#10007;</span>
                  <span>
                    実店舗がないため、自分の都合で気軽に持ち込むことができない
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 出張買取の流れ */}
        <section id="flow" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            ウリエルの出張買取の流れ
          </h2>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#c9a76c] text-white font-bold text-sm">
                  1
                </span>
                <div className="w-px h-full bg-[#e8ddd0] mt-2" />
              </div>
              <div className="pb-6">
                <h3 className="font-bold text-gray-900 mb-2">
                  電話・Webで申し込み
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  電話またはWebフォームから出張買取を申し込みます。売りたい着物の種類や点数、
                  希望の訪問日時を伝えます。女性スタッフの対応を希望する場合は、このときに伝えます。
                  スタッフが対応エリアを確認し、最短で翌日の訪問予約が取れます。
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#c9a76c] text-white font-bold text-sm">
                  2
                </span>
                <div className="w-px h-full bg-[#e8ddd0] mt-2" />
              </div>
              <div className="pb-6">
                <h3 className="font-bold text-gray-900 mb-2">
                  査定員が自宅を訪問
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  予約日時に査定員が自宅を訪問します。玄関先での対応も可能です。
                  着物を一点一点確認し、産地・技法・状態・市場相場を総合的に判断して査定します。
                  査定にかかる時間は10〜20点で30分〜1時間が目安です。
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#c9a76c] text-white font-bold text-sm">
                  3
                </span>
                <div className="w-px h-full bg-[#e8ddd0] mt-2" />
              </div>
              <div className="pb-6">
                <h3 className="font-bold text-gray-900 mb-2">
                  査定額の提示・交渉
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  査定額が提示されます。各着物の査定根拠を詳しく説明してもらえます。
                  金額に納得できない場合は一部だけ売る、または全てキャンセルすることも可能。
                  キャンセル料は一切かかりません。
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#c9a76c] text-white font-bold text-sm">
                  4
                </span>
                <div className="w-px h-full bg-[#e8ddd0] mt-2" />
              </div>
              <div className="pb-6">
                <h3 className="font-bold text-gray-900 mb-2">
                  契約・即現金払い
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  査定額に同意したら、本人確認書類を提示して契約書にサイン。
                  その場で現金を受け取れます。契約書の控えも渡されます。
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#c9a76c] text-white font-bold text-sm">
                  5
                </span>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">
                  クーリングオフ期間（8日間）
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  出張買取では特定商取引法に基づき、契約日を含めて8日間のクーリングオフが適用されます。
                  期間内であれば理由を問わず契約を解除し、着物を返却してもらえます。
                  ウリエルではクーリングオフの説明も丁寧に行ってくれるため安心です。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* こんな人におすすめ */}
        <section className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            ウリエルはこんな人におすすめ
          </h2>

          <div className="bg-[#faf8f5] border border-[#e8ddd0] rounded-lg p-6">
            <ul className="space-y-4 text-sm text-gray-700">
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#c9a76c] text-white text-xs shrink-0 mt-0.5">
                  1
                </span>
                <div>
                  <span className="font-bold text-gray-900">
                    自宅で金額を聞いてから決めたい方
                  </span>
                  <p className="mt-1 text-gray-600">
                    出張料・査定料が無料で、査定額に納得できなければその場で断れます（キャンセル料なし・公式の出張買取ページ）。
                    他社と金額を比べたいときは、同じ品物で複数社に見積もりを取ってください。
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#c9a76c] text-white text-xs shrink-0 mt-0.5">
                  2
                </span>
                <div>
                  <span className="font-bold text-gray-900">
                    自宅まで来てほしい方・重い着物を運べない方
                  </span>
                  <p className="mt-1 text-gray-600">
                    出張買取専門のため、自宅にいながら査定から現金受取まで完結します。
                    大量の着物がある場合や高齢の方に特におすすめです。
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#c9a76c] text-white text-xs shrink-0 mt-0.5">
                  3
                </span>
                <div>
                  <span className="font-bold text-gray-900">
                    女性査定員に来てほしい方
                  </span>
                  <p className="mt-1 text-gray-600">
                    公式は、女性スタッフの対応を希望できると案内しています。
                    申し込みのときに伝えてください。
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#c9a76c] text-white text-xs shrink-0 mt-0.5">
                  4
                </span>
                <div>
                  <span className="font-bold text-gray-900">
                    即日で現金を受け取りたい方
                  </span>
                  <p className="mt-1 text-gray-600">
                    出張買取ではその場で即現金払い。銀行振込を待つ必要がなく、
                    急ぎで現金化したい場合にも対応できます。
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* 独自の強みセクション */}
        <section className="mb-12">
          <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-[#e8ddd0]">
            ウリエルの出張買取で事前に頼めること
          </h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            公式の出張買取ページに記載がある内容です（2026年12月17日確認）。
          </p>
          <div className="space-y-3">
            <div className="bg-[#faf8f5] border border-[#e8ddd0] rounded-lg p-4">
              <p className="text-sm font-bold text-gray-900 mb-1">玄関先での査定に対応</p>
              <p className="text-sm text-gray-700">
                公式の出張買取ページに「「女性スタッフに対応してもらいたい」「部屋に上がらず玄関で査定してほしい」など、事前にご希望いただくこともできます。」と記載があります。申し込みの時点で伝えてください（<a href="https://www.uriel-cuore.co.jp/visit/" target="_blank" rel="noopener noreferrer" className="underline">公式の出張買取ページ</a>・2026年12月17日確認）。
              </p>
            </div>
            <div className="bg-[#faf8f5] border border-[#e8ddd0] rounded-lg p-4">
              <p className="text-sm font-bold text-gray-900 mb-1">電話は24時間対応</p>
              <p className="text-sm text-gray-700">
                問い合わせ電話は24時間受付しています。日中忙しい方でも、夜間や早朝に予約・相談が可能です。
              </p>
            </div>
            <div className="bg-[#faf8f5] border border-[#e8ddd0] rounded-lg p-4">
              <p className="text-sm font-bold text-gray-900 mb-1">買取金額7倍キャンペーン（抽選・2名）</p>
              <p className="text-sm text-gray-700">
                全員の買取金額が7倍になるキャンペーンではありません。公式の案内では、2026年12月1日から12月31日までに広告・Webサイトを見て申し込んだ出張買取1回の成約金額が5,000円以上の人から<strong>抽選で2名</strong>に、買取金額を含めて7倍の金額を還元するもので、1回の当せんにつき10万円が上限です（<a href="https://www.uriel-cuore.co.jp/campaign/" target="_blank" rel="noopener noreferrer" className="underline">公式のキャンペーンページ</a>・2026年12月17日確認）。
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            よくある質問（FAQ）
          </h2>

          <div className="space-y-3">
            <details className="group border border-[#e8ddd0] rounded-lg overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer px-5 py-4 bg-[#faf8f5] hover:bg-[#f5f0eb] transition-colors">
                <span className="font-medium text-gray-900 text-sm pr-4">
                  Q. ウリエルの出張買取は本当に無料ですか？
                </span>
                <span className="text-[#6b4c8a] group-open:rotate-180 transition-transform text-lg shrink-0">
                  &#9662;
                </span>
              </summary>
              <div className="px-5 py-4 text-sm text-gray-600 leading-relaxed">
                A.
                はい、ウリエルの出張買取は査定料・出張料・キャンセル料すべて無料です。
                査定の結果、金額に納得できなければその場で無料でお断りできます。
                後から追加の費用を請求されることもありません。
              </div>
            </details>

            <details className="group border border-[#e8ddd0] rounded-lg overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer px-5 py-4 bg-[#faf8f5] hover:bg-[#f5f0eb] transition-colors">
                <span className="font-medium text-gray-900 text-sm pr-4">
                  Q. ウリエルの出張買取の対応エリアはどこですか？
                </span>
                <span className="text-[#6b4c8a] group-open:rotate-180 transition-transform text-lg shrink-0">
                  &#9662;
                </span>
              </summary>
              <div className="px-5 py-4 text-sm text-gray-600 leading-relaxed">
                A.
                ウリエルは関東（茨城・栃木・埼玉・千葉・東京・神奈川）、
                中部（岐阜・静岡・愛知）、近畿（三重・兵庫・京都・滋賀・大阪・奈良・和歌山）、
                中国（岡山）に対応しています。対応可否はエリアによって異なるため、
                お住まいの地域が対象かどうかは申し込み時にご確認ください。
              </div>
            </details>

            <details className="group border border-[#e8ddd0] rounded-lg overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer px-5 py-4 bg-[#faf8f5] hover:bg-[#f5f0eb] transition-colors">
                <span className="font-medium text-gray-900 text-sm pr-4">
                  Q. ウリエルで女性の査定員を希望できますか？
                </span>
                <span className="text-[#6b4c8a] group-open:rotate-180 transition-transform text-lg shrink-0">
                  &#9662;
                </span>
              </summary>
              <div className="px-5 py-4 text-sm text-gray-600 leading-relaxed">
                A.
                はい、公式サイトは「女性スタッフに対応してもらいたい」という希望を事前に受け付けると案内しています。
                予約時に「女性査定員を希望」とお伝えください。一人暮らしの女性や高齢の方でも
                安心して出張買取を利用できるよう配慮されています。
                ただし、エリアや日程によっては対応できない場合もあるため、早めの予約をおすすめします。
              </div>
            </details>

            <details className="group border border-[#e8ddd0] rounded-lg overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer px-5 py-4 bg-[#faf8f5] hover:bg-[#f5f0eb] transition-colors">
                <span className="font-medium text-gray-900 text-sm pr-4">
                  Q. ウリエルのクーリングオフ制度について教えてください
                </span>
                <span className="text-[#6b4c8a] group-open:rotate-180 transition-transform text-lg shrink-0">
                  &#9662;
                </span>
              </summary>
              <div className="px-5 py-4 text-sm text-gray-600 leading-relaxed">
                A.
                ウリエルの出張買取では、特定商取引法に基づくクーリングオフ制度が適用されます。
                契約日を含めて8日間以内であれば、理由を問わず無条件で契約を解除し、
                品物を返却してもらえます。返却にかかる送料もウリエルが負担します。
                契約時にクーリングオフに関する書面も交付されます。
              </div>
            </details>

            <details className="group border border-[#e8ddd0] rounded-lg overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer px-5 py-4 bg-[#faf8f5] hover:bg-[#f5f0eb] transition-colors">
                <span className="font-medium text-gray-900 text-sm pr-4">
                  Q. ウリエルでは着物以外のものも一緒に査定してもらえますか？
                </span>
                <span className="text-[#6b4c8a] group-open:rotate-180 transition-transform text-lg shrink-0">
                  &#9662;
                </span>
              </summary>
              <div className="px-5 py-4 text-sm text-gray-600 leading-relaxed">
                A.
                はい、ウリエルでは着物と一緒にブランド品、貴金属、骨董品、切手、お酒など
                幅広い品物をまとめて査定してもらえます。出張買取の際に一度にすべて査定してもらえるため、
                手間が省けます。まとめ売りで査定額がアップするキャンペーンを実施していることもあるので、
                公式サイトで最新情報を確認するのがおすすめです。
              </div>
            </details>
          </div>
        </section>

        {/* まとめ */}
        <section className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            まとめ：ウリエルの出張買取を使う前に確認したいこと
          </h2>
          <div className="bg-[#faf8f5] border border-[#e8ddd0] rounded-lg p-6">
            <p className="text-gray-700 text-sm leading-relaxed mb-4">
              ウリエルは出張買取が中心の買取サービスで、店頭・持込は川崎の1店舗です。出張料・査定料は無料で、金額に納得できなければ断れます。
              女性スタッフの対応を希望でき、クーリングオフ8日間、即現金払いなど、利用者に寄り添ったサービス設計が魅力です。
            </p>
            <p className="text-gray-700 text-sm leading-relaxed mb-4">
              一方で、対応エリアが関東・中部・近畿・岡山に限られている点や、正絹以外の着物は買取不可の場合がある点には
              注意が必要です。対応エリアに入っているかを公式の対応エリア一覧で確かめてから申し込んでください。
            </p>
            <p className="text-gray-700 text-sm leading-relaxed">
              まずは電話やWebで気軽に問い合わせてみてはいかがでしょうか。
              査定料・キャンセル料は無料なので、他社と比較するための一つの選択肢として
              利用する価値は十分にあります。
            </p>
          </div>
        </section>

        {/* 公式サイトへの申し込み導線（A8・2026-12-02設置。提供されたコードを改変せずそのまま出力） */}
        <section className="mb-12">
          <div className="bg-[#faf8f5] border border-[#e8ddd0] rounded-lg p-6">
            <p className="text-xs text-gray-500 font-bold mb-2">PR</p>
            <p className="text-gray-700 text-sm leading-relaxed mb-4">
              ウリエルの出張買取は公式サイトから申し込めます。査定料・出張料・キャンセル料はすべて無料で、
              査定額に納得できなければ無料で断れます（公式サイトで確認した内容です）。
              対応エリアや実施中のキャンペーンは変わりますので、申し込みの前に公式サイトで最新の内容をご確認ください。
            </p>
            <div
              className="text-sm font-bold [&_a]:text-[#6b4c8a] [&_a]:underline"
              dangerouslySetInnerHTML={{ __html: A8_URIEL_LINK }}
            />
          </div>
        </section>

        {/* 関連ページ */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            関連ページ
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <Link
              href="/ranking/"
              className="block bg-white border border-[#e8ddd0] rounded-lg p-5 hover:bg-[#faf8f5] transition-colors group"
            >
              <span className="text-xs text-[#6b4c8a] font-medium">
                ランキング
              </span>
              <p className="text-sm font-bold text-gray-900 mt-1 group-hover:text-[#6b4c8a] transition-colors">
                着物買取おすすめ業者ランキング
              </p>
            </Link>
            <Link
              href="/reviews/daikichi/"
              className="block bg-white border border-[#e8ddd0] rounded-lg p-5 hover:bg-[#faf8f5] transition-colors group"
            >
              <span className="text-xs text-[#c9a76c] font-medium">
                レビュー
              </span>
              <p className="text-sm font-bold text-gray-900 mt-1 group-hover:text-[#6b4c8a] transition-colors">
                買取大吉の着物買取｜口コミ・評判
              </p>
            </Link>
            <Link
              href="/reviews/tifana/"
              className="block bg-white border border-[#e8ddd0] rounded-lg p-5 hover:bg-[#faf8f5] transition-colors group"
            >
              <span className="text-xs text-[#e8a0b6] font-medium">
                レビュー
              </span>
              <p className="text-sm font-bold text-gray-900 mt-1 group-hover:text-[#6b4c8a] transition-colors">
                ティファナの着物買取｜口コミ・評判
              </p>
            </Link>
          </div>
        </section>
      </article>

      <SoubaNote />
      <ThemeArticles current="/reviews/uriel/" />
    </>
  );
}