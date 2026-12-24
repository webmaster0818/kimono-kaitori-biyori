import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SoubaNote from "../../components/SoubaNote";
import GoogleReviewNote from "../../components/GoogleReviewNote";

import ThemeArticles from "../../components/ThemeArticles";
export const metadata: Metadata = {
  title: "福ちゃんの着物買取｜口コミ・評判・買取実績を検証",
  description:
    "福ちゃんの着物買取を公式サイトの記載で検証。出張・宅配・店舗の手数料、宅配の返送料、シミのある着物や作家物の扱い、レディースプラン、Googleクチコミの評価と件数を確認日つきでまとめました。",
  alternates: {
    canonical: "https://kimonokaitori-biyori.com/reviews/fukuchan/",
  },
  openGraph: { images: ["/og-default.png"],
    title: "福ちゃんの着物買取｜口コミ・評判・買取実績を検証",
    description:
      "福ちゃんの着物買取を公式サイトの記載とGoogleクチコミの評価・件数で検証。手数料、宅配の返送料、作家物の扱いを確認日つきでまとめました。",
    url: "https://kimonokaitori-biyori.com/reviews/fukuchan/",
    siteName: "着物の買取びより",
    type: "article",
  },
};

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://kimonokaitori-biyori.com/og-image.png",
  headline: "福ちゃんの着物買取｜口コミ・評判・買取実績を検証",
  description:
    "福ちゃんの着物買取を公式サイトの記載とGoogleクチコミの評価・件数で検証。手数料、宅配の返送料、作家物の扱いを確認日つきでまとめました。",
  datePublished: "2026-05-17",
  dateModified: "2026-12-24",
  author: { "@type": "Organization", name: "着物の買取びより 編集部", url: "https://kimonokaitori-biyori.com/author/" },
  publisher: {
    "@type": "Organization",
    name: "着物の買取びより",
    url: "https://kimonokaitori-biyori.com",
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://kimonokaitori-biyori.com/reviews/fukuchan/",
  },
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "福ちゃんの着物買取は無料で利用できますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "出張買取は査定料・出張料・キャンセル料が無料です。宅配買取も送料と査定料は無料ですが、金額に納得できず品物の返送を希望する場合は着払い（利用者負担）と案内されています（公式サイト・2026年12月24日確認）。",
      },
    },
    {
      "@type": "Question",
      name: "福ちゃんは着物のシミや汚れがあっても買取してくれますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "はい、シミ・汚れ・虫食いがある着物でも査定してもらえます。公式サイトは「シミや色褪せなど状態不良で、他店が買取できなかった着物でも福ちゃんではお買取できる可能性がございます。」と案内しています。状態によっては断られる場合もあります（2026年12月23日確認）。",
      },
    },
    {
      "@type": "Question",
      name: "福ちゃんはLINEやWEBで査定額の目安が分かりますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "福ちゃんはLINE査定・写真査定に対応していません。公式のLINEの案内に「LINE査定・写真査定は対応しておりません。」と書かれています。LINEでできるのは、買取の相談や申し込み、買取方法の診断です（2026年12月24日確認）。金額を知りたいときは、出張・宅配・店舗のいずれかで査定を受けてください。",
      },
    },
    {
      "@type": "Question",
      name: "福ちゃんの着物買取の対応エリアはどこですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "公式サイトは、出張・宅配・店舗の3つの方法で全国各地からの申し込みに対応し、訪問料は無料と案内しています。離島など訪問できる範囲や日程は、申し込みのときに確認してください（2026年12月24日確認）。",
      },
    },
    {
      "@type": "Question",
      name: "福ちゃんで着物を売る際に必要なものは何ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "本人確認書類が必要です。公式サイトは、運転免許証・在留カード・特別永住者証明書・資格確認書・マイナンバーカードのうち、いずれか一つを用意するよう案内しています。出張買取では、書類に記載された住所でのみ買い取るとも書かれています（2026年12月24日確認）。着物の証紙があれば一緒に出してください。",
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
      name: "福ちゃん",
      item: "https://kimonokaitori-biyori.com/reviews/fukuchan/",
    },
  ],
};

const localBusinessStructuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "福ちゃん",
  "description": "福ちゃんは、株式会社REGATEが運営する総合買取サービスです。着物の出張買取・宅配買取・店舗買取を案内しています。",
};

// A8（出張買取【福ちゃん】）の提供コード。href・img・パラメータは改変しない。
const A8_FUKUCHAN_LINK =
  `<a href="https://px.a8.net/svt/ejp?a8mat=4BIQI9+G24FOY+35HU+2N9KIA" rel="nofollow">価値ある価格と安心を　出張買取なら福ちゃん</a> <img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BIQI9+G24FOY+35HU+2N9KIA" alt="">`;

export default function FukuchanReviewPage() {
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
          { label: "福ちゃん" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 pb-16">
        {/* ヒーローセクション */}
        <header className="mb-12 rounded-2xl p-6 md:p-10 border border-[#e8ddd0]" style={{ backgroundImage: "linear-gradient(135deg, rgba(248,243,250,0.45), rgba(252,248,242,0.40)), url('/images/heroes/fukuchan.jpg')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block bg-[#6b4c8a] text-white text-xs font-bold px-3 py-1 rounded-full">
              業者レビュー
            </span>
            <time dateTime="2026-05-17" className="text-xs text-gray-500">
              2026年5月17日
            </time>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            福ちゃんの着物買取
            <br className="md:hidden" />
            <span className="text-[#6b4c8a]">口コミ・評判・買取実績</span>
            を検証
          </h1>
          <p className="text-gray-600 leading-relaxed">
            福ちゃんは、株式会社REGATEが運営する総合買取サービスです。着物は出張・宅配・店舗の3つの方法で買い取っています。本記事では、公式サイトで確認したサービス内容と、Googleクチコミの評価・件数（確認日つき）をもとに、福ちゃんの着物買取サービスを検証します。
          </p>
        </header>

        {/* 目次 */}
        <nav className="bg-[#faf8f5] border border-[#e8ddd0] rounded-lg p-6 mb-12">
          <h2 className="text-lg font-bold text-gray-900 mb-4">目次</h2>
          <ol className="space-y-2 text-sm text-[#6b4c8a]">
            <li>
              <a href="#overview" className="hover:underline">
                1. 福ちゃんの基本情報・会社概要
              </a>
            </li>
            <li>
              <a href="#features" className="hover:underline">
                2. サービスの特徴
              </a>
            </li>
            <li>
              <a href="#items" className="hover:underline">
                3. 買取対応品目
              </a>
            </li>
            <li>
              <a href="#market-price" className="hover:underline">
                4. 相場の調べ方
              </a>
            </li>
            <li>
              <a href="#google-reviews" className="hover:underline">
                5. 福ちゃんの口コミの掲載状況（Googleクチコミの実査）
              </a>
            </li>
            <li>
              <a href="#merit-demerit" className="hover:underline">
                6. メリット・デメリットまとめ
              </a>
            </li>
            <li>
              <a href="#recommend" className="hover:underline">
                7. こんな人におすすめ
              </a>
            </li>
            <li>
              <a href="#flow" className="hover:underline">
                8. 申し込み方法・買取の流れ
              </a>
            </li>
            <li>
              <a href="#comparison" className="hover:underline">
                9. 他社との比較表
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:underline">
                10. よくある質問（FAQ）
              </a>
            </li>
          </ol>
        </nav>

        {/* 基本情報 */}
        <section id="overview" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            福ちゃんの基本情報・会社概要
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <tbody>
                <tr className="border-b border-[#e8ddd0]">
                  <th className="bg-[#faf8f5] text-left px-4 py-3 font-medium text-gray-700 w-1/3">
                    運営会社
                  </th>
                  <td className="px-4 py-3">株式会社REGATE</td>
                </tr>
                <tr className="border-b border-[#e8ddd0]">
                  <th className="bg-[#faf8f5] text-left px-4 py-3 font-medium text-gray-700">
                    設立
                  </th>
                  <td className="px-4 py-3">2014年5月1日</td>
                </tr>
                <tr className="border-b border-[#e8ddd0]">
                  <th className="bg-[#faf8f5] text-left px-4 py-3 font-medium text-gray-700">
                    本社所在地
                  </th>
                  <td className="px-4 py-3">大阪府大阪市東成区中本3-10-6 REGATEビル</td>
                </tr>
                <tr className="border-b border-[#e8ddd0]">
                  <th className="bg-[#faf8f5] text-left px-4 py-3 font-medium text-gray-700">
                    グループ会社
                  </th>
                  <td className="px-4 py-3">株式会社BuySell Technologies（東証グロース上場・「バイセル」の運営会社）のグループ会社</td>
                </tr>
                <tr className="border-b border-[#e8ddd0]">
                  <th className="bg-[#faf8f5] text-left px-4 py-3 font-medium text-gray-700">
                    買取方法
                  </th>
                  <td className="px-4 py-3">出張買取・宅配買取・店頭買取</td>
                </tr>
                <tr className="border-b border-[#e8ddd0]">
                  <th className="bg-[#faf8f5] text-left px-4 py-3 font-medium text-gray-700">
                    対応エリア
                  </th>
                  <td className="px-4 py-3">全国（公式は「全国各地からのお申込みに対応」と案内）</td>
                </tr>
                <tr className="border-b border-[#e8ddd0]">
                  <th className="bg-[#faf8f5] text-left px-4 py-3 font-medium text-gray-700">
                    手数料
                  </th>
                  <td className="px-4 py-3">
                    査定料・出張料・キャンセル料・振込手数料は無料。宅配で品物の返送を希望する場合は着払い（利用者負担）
                  </td>
                </tr>
                <tr className="border-b border-[#e8ddd0]">
                  <th className="bg-[#faf8f5] text-left px-4 py-3 font-medium text-gray-700">
                    入金方法
                  </th>
                  <td className="px-4 py-3">
                    出張・店舗はその場で現金（高額の場合は振込になることがあります）、宅配は銀行振込。宅配の査定結果は、到着からおおむね1週間以内に電話で連絡
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-gray-500 bg-[#faf8f5] border border-[#e8ddd0] rounded-md px-4 py-3 leading-relaxed">
            ※本ページに記載のサービス情報（会社概要・買取方法・対応エリア・手数料・支払い・クーリングオフ）は、公式サイト（fuku-chan.info）で2026年12月24日に確認しています。最新の内容は公式サイトをご確認ください。
          </p>
          <p className="mt-4 text-gray-600 leading-relaxed">
            福ちゃんを運営する株式会社REGATEは、バイセルを運営する株式会社BuySell Technologiesのグループ会社です（会社概要に記載）。着物のほか、ブランド品・貴金属・切手・古銭・食器・カメラなども買い取っています。イメージキャラクターは鈴木福さんです。大阪の本社のほか、札幌・仙台・埼玉・千葉・東京・横浜・静岡・名古屋・京都・神戸・広島・福岡に事業所があります。
          </p>
        </section>

        {/* サービスの特徴 */}
        <section id="features" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            サービスの特徴
          </h2>
          <div className="space-y-6">
            <div className="bg-[#faf8f5] border border-[#e8ddd0] rounded-lg p-6">
              <h3 className="font-bold text-gray-900 mb-2">
                1. 経験が豊富な査定士が着物を査定
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                公式サイトは「着物買取の経験が豊富な査定士がどのような着物・帯・和装小物でも、しっかりと査定し価値に見合った買取価格をご提示いたします。」と案内しています。査定では、使われている素材（絹・ウールなど）や落款などを確認するとしています（2026年12月24日確認）。
              </p>
            </div>
            <div className="bg-[#faf8f5] border border-[#e8ddd0] rounded-lg p-6">
              <h3 className="font-bold text-gray-900 mb-2">
                2. 電話・WEB・LINEで申し込める
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                電話は24時間受付です（年末年始を除く）。WEBフォームとLINEでも相談・申し込みができます。ただし、公式は「LINE査定・写真査定は対応しておりません。」と案内しているため、写真を送って概算額を知ることはできません。年末年始の電話受付は、12月28日〜31日と1月2日〜3日が8時〜20時、1月1日が9時〜18時です。1月4日から24時間受付に戻ります（2026年12月24日確認）。
              </p>
            </div>
            <div className="bg-[#faf8f5] border border-[#e8ddd0] rounded-lg p-6">
              <h3 className="font-bold text-gray-900 mb-2">
                3. シミ・汚れがある着物でも買取対応
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                公式サイトは「シミや色褪せなど状態不良で、他店が買取できなかった着物でも福ちゃんではお買取できる可能性がございます。」と案内しています。あわせて「状態によっては買取をお断りする場合もございます。」とも書かれています（2026年12月23日確認）。
              </p>
            </div>
            <div className="bg-[#faf8f5] border border-[#e8ddd0] rounded-lg p-6">
              <h3 className="font-bold text-gray-900 mb-2">
                4. 作家物・高級織物の買取
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                公式サイトは「特に作家物の着物や大島紬や結城紬といった高級織物の着物なら高価格で買取させていただく事が可能です。」と案内し、人間国宝・玉那覇有公の琉球びんがた名古屋帯などの買取例を載せています（2026年12月23日確認）。他社より高いかどうかを示す公開データは確認できていないため、作家物は複数社の査定額を比べてください。
              </p>
            </div>
          </div>
        </section>

        {/* 買取対応品目 */}
        <section id="items" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            買取対応品目
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white border border-[#e8ddd0] rounded-lg p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-3">着物</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>振袖（成人式用・未使用品含む）</li>
                <li>訪問着・付け下げ</li>
                <li>留袖（黒留袖・色留袖）</li>
                <li>小紋・紬（大島紬・結城紬等）</li>
                <li>色無地・江戸小紋</li>
                <li>作家物（人間国宝・有名作家）</li>
                <li>アンティーク着物・ヴィンテージ着物</li>
              </ul>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-lg p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-3">帯・和装小物</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>袋帯・名古屋帯・半幅帯</li>
                <li>帯締め・帯揚げ</li>
                <li>草履・バッグ</li>
                <li>かんざし・帯留め</li>
                <li>和装コート・羽織</li>
                <li>反物・仕立て前の着物</li>
              </ul>
            </div>
          </div>
          <p className="mt-4 text-sm text-gray-600 leading-relaxed">
            ウールやポリエステルの着物を買い取るかどうかは、公式の着物買取ページでは明記を確認できませんでした（査定で素材を確認するとは書かれています。2026年12月24日確認）。化学繊維の着物は、申し込みのときに確認してください。着物以外では、ブランド品・貴金属・古銭・切手なども買取対象です。
          </p>
        </section>

        {/* 相場の調べ方 */}
        <section id="market-price" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            相場の調べ方
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed">このページでは、業者ごとの買取相場の表を掲載していません。以前の表は出典と取得日を示せない数値だったため外しました。着物の種類ごとの相場は、公開オークションの落札データ（出典・集計日つき）をまとめた<a href="/articles/kimono-market-price/" className="text-[#6b4c8a] underline">着物の買取相場ページ</a>で確認できます。実際の買取価格は、着物の状態・産地・作家・証紙の有無によって変わるため、複数の業者で査定を受けて比べてください。</p>
        </section>


        {/* 口コミの掲載状況（Googleクチコミの実査・2026-11-18） */}
        <section id="google-reviews" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            福ちゃんの口コミの掲載状況（Googleクチコミの実査）
          </h2>

          <GoogleReviewNote slug="fukuchan" />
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
                  <span>出張・宅配・店舗の3つの方法から選べる</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4c8a] mt-0.5 shrink-0">&#10003;</span>
                  <span>電話・WEB・LINEで相談や申し込みができる</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4c8a] mt-0.5 shrink-0">&#10003;</span>
                  <span>シミ・汚れがある着物も査定を相談できる（断られる場合あり）</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4c8a] mt-0.5 shrink-0">&#10003;</span>
                  <span>作家物・高級織物の買取を公式が案内している</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6b4c8a] mt-0.5 shrink-0">&#10003;</span>
                  <span>出張買取は査定料・出張料・キャンセル料が無料</span>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-[#e8ddd0] rounded-lg p-6">
              <h3 className="text-lg font-bold text-red-600 mb-4 flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-600 text-white text-sm">
                  x
                </span>
                デメリット
              </h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5 shrink-0">&#10007;</span>
                  <span>出張の訪問日は、混雑状況により希望に添えない場合がある</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5 shrink-0">&#10007;</span>
                  <span>宅配買取で品物を返してもらうときは、返送料が利用者負担（着払い）</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5 shrink-0">&#10007;</span>
                  <span>LINE査定・写真査定には対応していない</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 mt-0.5 shrink-0">&#10007;</span>
                  <span>店舗のない県がある。来店予約が必要な店舗もある</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* こんな人におすすめ */}
        <section id="recommend" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            こんな人におすすめ
          </h2>
          <div className="bg-[#faf8f5] border border-[#e8ddd0] rounded-lg p-6">
            <ul className="space-y-4 text-sm text-gray-700">
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#6b4c8a] text-white text-xs shrink-0 mt-0.5">1</span>
                <div>
                  <span className="font-bold text-gray-900">作家物や高級着物を適正価格で売りたい方</span>
                  <p className="mt-1 text-gray-600">公式が作家物や大島紬・結城紬の買取を案内しています。証紙や落款が分かるものを一緒に用意してください。</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#6b4c8a] text-white text-xs shrink-0 mt-0.5">2</span>
                <div>
                  <span className="font-bold text-gray-900">訪問の前に相談したい方</span>
                  <p className="mt-1 text-gray-600">電話・WEB・LINEで相談を受け付けています。写真やLINEでの査定には対応していないため、金額は出張・宅配・店舗の査定で確認します。</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#6b4c8a] text-white text-xs shrink-0 mt-0.5">3</span>
                <div>
                  <span className="font-bold text-gray-900">シミや汚れがある着物を売りたい方</span>
                  <p className="mt-1 text-gray-600">公式が、状態不良で他店が買取できなかった着物でも買取できる可能性があると案内しています（断られる場合もあります）。</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#6b4c8a] text-white text-xs shrink-0 mt-0.5">4</span>
                <div>
                  <span className="font-bold text-gray-900">一点一点丁寧に査定してほしい方</span>
                  <p className="mt-1 text-gray-600">公式は、経験が豊富な査定士が着物・帯・和装小物をしっかり査定すると案内しています。</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#6b4c8a] text-white text-xs shrink-0 mt-0.5">5</span>
                <div>
                  <span className="font-bold text-gray-900">女性の査定員を希望する方</span>
                  <p className="mt-1 text-gray-600">受付・訪問・アフターフォローを女性スタッフが担当する「出張買取レディースプラン」があります。女性のお客様限定・地域限定で、家族以外の男性は同席できません。査定士個人の指名はできません（公式サイト・2026年12月23日確認）。</p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* 申し込み方法・流れ */}
        <section id="flow" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            申し込み方法・買取の流れ
          </h2>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#6b4c8a] text-white font-bold text-sm">1</span>
                <div className="w-px h-full bg-[#e8ddd0] mt-2" />
              </div>
              <div className="pb-6">
                <h3 className="font-bold text-gray-900 mb-2">お問い合わせ・申し込み</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  電話、Webフォーム、LINEのいずれかで申し込み。出張買取の場合は訪問日時を予約します。LINEは相談と申し込みの窓口で、LINEや写真での査定には対応していません。
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#6b4c8a] text-white font-bold text-sm">2</span>
                <div className="w-px h-full bg-[#e8ddd0] mt-2" />
              </div>
              <div className="pb-6">
                <h3 className="font-bold text-gray-900 mb-2">査定</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  査定士が、着物の素材や落款などを確認して査定します。店舗へ持ち込む場合の査定時間は、公式が「15～30分を目安に」と案内しています（2026年12月24日確認）。出張で点数が多い場合は、予約のときに所要時間を聞いておくと予定を立てやすくなります。
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#6b4c8a] text-white font-bold text-sm">3</span>
                <div className="w-px h-full bg-[#e8ddd0] mt-2" />
              </div>
              <div className="pb-6">
                <h3 className="font-bold text-gray-900 mb-2">査定額の提示・成約</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  査定額に納得すれば、本人確認書類を提示して契約。出張・店頭買取の場合はその場で現金を受け取れます。宅配買取は指定口座に振り込まれます。断る場合のキャンセル料は無料ですが、宅配で返送を希望するときは着払い（利用者負担）です。
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#6b4c8a] text-white font-bold text-sm">4</span>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">クーリングオフ期間</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  出張買取の場合は特定商取引法に基づき、契約日から8日間のクーリングオフが適用されます。期間内であれば無条件で契約解除が可能です。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 他社との比較表 */}
        <section id="comparison" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            他社との比較表
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#6b4c8a] text-white">
                  <th className="px-3 py-3 text-left">項目</th>
                  <th className="px-3 py-3 text-center">福ちゃん</th>
                  <th className="px-3 py-3 text-center">バイセル</th>
                  <th className="px-3 py-3 text-center">ザ・ゴールド</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0]">
                  <td className="px-3 py-3 font-medium">LINE・写真での査定</td>
                  <td className="px-3 py-3 text-center">対応なし（相談・申し込みのみ）</td>
                  <td className="px-3 py-3 text-center">対応</td>
                  <td className="px-3 py-3 text-center">対応</td>
                </tr>
                <tr className="border-b border-[#e8ddd0]">
                  <td className="px-3 py-3 font-medium">出張スピード</td>
                  <td className="px-3 py-3 text-center">即日出張の案内あり（混雑時は希望日に添えない場合あり）</td>
                  <td className="px-3 py-3 text-center">最短即日</td>
                  <td className="px-3 py-3 text-center">要予約</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5]">
                  <td className="px-3 py-3 font-medium">シミ汚れ品</td>
                  <td className="px-3 py-3 text-center">相談可（断られる場合あり）</td>
                  <td className="px-3 py-3 text-center">査定可</td>
                  <td className="px-3 py-3 text-center">査定可</td>
                </tr>
                <tr className="border-b border-[#e8ddd0]">
                  <td className="px-3 py-3 font-medium">手数料</td>
                  <td className="px-3 py-3 text-center">無料（宅配の返送は利用者負担）</td>
                  <td className="px-3 py-3 text-center">無料（宅配の返送は利用者負担）</td>
                  <td className="px-3 py-3 text-center">完全無料</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5]">
                  <td className="px-3 py-3 font-medium">女性の査定員</td>
                  <td className="px-3 py-3 text-center">レディースプランあり（地域限定・指名は不可）</td>
                  <td className="px-3 py-3 text-center">在籍（地域・日による）</td>
                  <td className="px-3 py-3 text-center">要相談</td>
                </tr>
              </tbody>
            </table>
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
                <span className="font-medium text-gray-900 text-sm pr-4">Q. 福ちゃんの着物買取は無料で利用できますか？</span>
                <span className="text-[#6b4c8a] group-open:rotate-180 transition-transform text-lg shrink-0">&#9662;</span>
              </summary>
              <div className="px-5 py-4 text-sm text-gray-600 leading-relaxed">
                A. 出張買取は査定料・出張料・キャンセル料が無料です。宅配買取も送料と査定料は無料ですが、金額に納得できず品物の返送を希望する場合は着払い（利用者負担）と案内されています（公式サイト・2026年12月24日確認）。
              </div>
            </details>

            <details className="group border border-[#e8ddd0] rounded-lg overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer px-5 py-4 bg-[#faf8f5] hover:bg-[#f5f0eb] transition-colors">
                <span className="font-medium text-gray-900 text-sm pr-4">Q. シミや汚れがある着物でも買取してくれますか？</span>
                <span className="text-[#6b4c8a] group-open:rotate-180 transition-transform text-lg shrink-0">&#9662;</span>
              </summary>
              <div className="px-5 py-4 text-sm text-gray-600 leading-relaxed">
                A. はい、シミ・汚れ・虫食いがある着物でも査定してもらえます。公式サイトは「シミや色褪せなど状態不良で、他店が買取できなかった着物でも福ちゃんではお買取できる可能性がございます。」と案内しています。状態によっては断られる場合もあります（2026年12月23日確認）。
              </div>
            </details>

            <details className="group border border-[#e8ddd0] rounded-lg overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer px-5 py-4 bg-[#faf8f5] hover:bg-[#f5f0eb] transition-colors">
                <span className="font-medium text-gray-900 text-sm pr-4">Q. LINEやWEBで査定額の目安が分かりますか？</span>
                <span className="text-[#6b4c8a] group-open:rotate-180 transition-transform text-lg shrink-0">&#9662;</span>
              </summary>
              <div className="px-5 py-4 text-sm text-gray-600 leading-relaxed">
                A. 福ちゃんはLINE査定・写真査定に対応していません。公式のLINEの案内に「LINE査定・写真査定は対応しておりません。」と書かれています。LINEでできるのは、買取の相談や申し込み、買取方法の診断です（2026年12月24日確認）。金額を知りたいときは、出張・宅配・店舗のいずれかで査定を受けてください。
              </div>
            </details>

            <details className="group border border-[#e8ddd0] rounded-lg overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer px-5 py-4 bg-[#faf8f5] hover:bg-[#f5f0eb] transition-colors">
                <span className="font-medium text-gray-900 text-sm pr-4">Q. 福ちゃんの着物買取の対応エリアはどこですか？</span>
                <span className="text-[#6b4c8a] group-open:rotate-180 transition-transform text-lg shrink-0">&#9662;</span>
              </summary>
              <div className="px-5 py-4 text-sm text-gray-600 leading-relaxed">
                A. 公式サイトは、出張・宅配・店舗の3つの方法で全国各地からの申し込みに対応し、訪問料は無料と案内しています。離島など訪問できる範囲や日程は、申し込みのときに確認してください（2026年12月24日確認）。
              </div>
            </details>

            <details className="group border border-[#e8ddd0] rounded-lg overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer px-5 py-4 bg-[#faf8f5] hover:bg-[#f5f0eb] transition-colors">
                <span className="font-medium text-gray-900 text-sm pr-4">Q. 着物を売る際に必要なものは何ですか？</span>
                <span className="text-[#6b4c8a] group-open:rotate-180 transition-transform text-lg shrink-0">&#9662;</span>
              </summary>
              <div className="px-5 py-4 text-sm text-gray-600 leading-relaxed">
                A. 本人確認書類が必要です。公式サイトは、運転免許証・在留カード・特別永住者証明書・資格確認書・マイナンバーカードのうち、いずれか一つを用意するよう案内しています。出張買取では、書類に記載された住所でのみ買い取るとも書かれています（2026年12月24日確認）。着物の証紙があれば一緒に出してください。
              </div>
            </details>
          </div>
        </section>

        {/* まとめ */}
        <section className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            まとめ：福ちゃんを使う前に確認したいこと
          </h2>
          <div className="bg-[#faf8f5] border border-[#e8ddd0] rounded-lg p-6">
            <p className="text-gray-700 text-sm leading-relaxed mb-4">
              福ちゃんは、作家物や高級織物の買取を案内している総合買取サービスです。シミ・汚れがある着物の相談や、女性スタッフが対応するレディースプラン（女性限定・地域限定）があります。
            </p>
            <p className="text-gray-700 text-sm leading-relaxed mb-4">
              注意したいのは、宅配買取で品物を返してもらうときの返送料が利用者負担になる点です。金額を見て断る可能性があるなら、出張買取か店舗買取のほうが費用はかかりません。急ぎの場合は、申し込みのときに最短の訪問日を確認してください。
            </p>
            <p className="text-gray-700 text-sm leading-relaxed">
              福ちゃんを運営する株式会社REGATEは、バイセルを運営する株式会社BuySell Technologiesのグループ会社です。相見積もりを取るときは、この2社だけでなく、別のグループの業者も入れて比べてください。
            </p>
          </div>
        </section>

        {/* 公式サイトへの申し込み導線（A8・2026-12-14設置。提供されたコードを改変せずそのまま出力） */}
        <section className="mb-12">
          <div className="bg-[#faf8f5] border border-[#e8ddd0] rounded-lg p-6">
            <p className="text-xs text-gray-500 font-bold mb-2">PR</p>
            <p className="text-gray-700 text-sm leading-relaxed mb-4">
              福ちゃんの出張買取は公式サイトから申し込めます。査定料・出張料・キャンセル料は無料で、
              査定額に納得できなければ無料で断れます（公式サイトで確認した内容です）。
              対応エリアや実施中のキャンペーンは変わりますので、申し込みの前に公式サイトで最新の内容をご確認ください。
            </p>
            <div
              className="text-sm font-bold [&_a]:text-[#6b4c8a] [&_a]:underline"
              dangerouslySetInnerHTML={{ __html: A8_FUKUCHAN_LINK }}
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
              href="/reviews/buysell/"
              className="block bg-white border border-[#e8ddd0] rounded-lg p-5 hover:bg-[#faf8f5] transition-colors group"
            >
              <span className="text-xs text-[#c9a76c] font-medium">レビュー</span>
              <p className="text-sm font-bold text-gray-900 mt-1 group-hover:text-[#6b4c8a] transition-colors">
                バイセルの着物買取｜口コミ・評判
              </p>
            </Link>
            <Link
              href="/articles/buysell-vs-fukuchan/"
              className="block bg-white border border-[#e8ddd0] rounded-lg p-5 hover:bg-[#faf8f5] transition-colors group"
            >
              <span className="text-xs text-[#6b4c8a] font-medium">比較</span>
              <p className="text-sm font-bold text-gray-900 mt-1 group-hover:text-[#6b4c8a] transition-colors">
                バイセル vs 福ちゃん 比較
              </p>
            </Link>
            <Link
              href="/ranking/"
              className="block bg-white border border-[#e8ddd0] rounded-lg p-5 hover:bg-[#faf8f5] transition-colors group"
            >
              <span className="text-xs text-[#6b4c8a] font-medium">ランキング</span>
              <p className="text-sm font-bold text-gray-900 mt-1 group-hover:text-[#6b4c8a] transition-colors">
                着物買取おすすめ業者ランキング
              </p>
            </Link>
          </div>
        </section>
      </article>

      <SoubaNote />
      <ThemeArticles current="/reviews/fukuchan/" />
    </>
  );
}
