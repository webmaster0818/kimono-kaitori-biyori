import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SoubaNote from "../../components/SoubaNote";

export const metadata: Metadata = {
  title: "着物買取 広島のおすすめ業者4選｜中国地方の出張・宅配対応",
  description:
    "広島で着物を売るならどこがおすすめ？中国地方の着物買取業者4選を比較。出張買取・宅配買取に対応した業者の口コミ・評判・買取実績をまとめました。",
  alternates: {
    canonical: "https://kimonokaitori-biyori.com/articles/hiroshima/",
  },
  openGraph: { images: ["/og-default.png"],
    title: "着物買取 広島のおすすめ業者4選｜中国地方の出張・宅配対応",
    description:
      "広島で着物を売るならどこがおすすめ？中国地方の着物買取業者4選を比較。出張買取・宅配買取に対応した業者の口コミ・評判・買取実績をまとめました。",
    url: "https://kimonokaitori-biyori.com/articles/hiroshima/",
    siteName: "着物の買取びより",
    type: "article",
    locale: "ja_JP",
  },
};

const faqs = [
  {
    question: "広島市内で着物の出張買取は可能ですか？",
    answer:
      "出張買取に対応している業者を選べば、広島市内から依頼できます。ただし出張の対応エリアは業者ごとに異なります。たとえばウリエルは出張買取専門ですが、公式サイトで案内されている対応エリアは関東・中部・近畿と岡山県で、広島県は含まれていません（2026年11月30日確認）。申し込む前に、各社の公式サイトで広島県が対応エリアに入っているかをご確認ください。",
  },
  {
    question: "広島で備後絣（びんごがすり）は高く売れますか？",
    answer:
      "備後絣は広島県福山市を中心に生産される伝統的工芸品で、国の伝統的工芸品にも指定されています。状態が良く証紙付きであれば、一般的な着物よりも高額査定が期待できます。ただし、備後絣の価値を正しく理解できる査定員でなければ適正価格がつかない場合があるため、着物の査定実績を公式サイトで公開している業者に依頼することをおすすめします。",
  },
  {
    question: "広島県の郡部（呉市・尾道市など）でも買取依頼できますか？",
    answer:
      "出張買取の対応エリアは業者ごとに異なり、広島県内でも市町村によって対応が分かれます。呉市・尾道市・福山市・三原市・東広島市などにお住まいの場合は、各社の公式サイトで対応エリアをご確認ください。島嶼部（江田島市・大崎上島町など）からは宅配買取も選択肢になります。受付地域と送料の条件は業者ごとに異なるため、各社の公式サイトでご確認ください。",
  },
  {
    question: "広島で着物と一緒に帯や和装小物も買い取ってもらえますか？",
    answer:
      "はい、主要な買取業者はいずれも帯・帯締め・帯揚げ・草履・バッグなどの和装小物も買取対象としています。着物とセットで出すと、コーディネートとしての価値が認められ、単品で売るよりも高額になることがあります。和装小物の買取可否は業者ごとに異なるため、各社の公式サイトでご確認ください。",
  },
  {
    question: "広島の着物買取で注意すべきポイントはありますか？",
    answer:
      "広島では訪問営業で着物の買取を持ちかけてくる業者に注意が必要です。信頼できる業者は自ら営業訪問をすることはありません。また、リサイクルショップよりも着物専門の査定員がいる業者を選ぶことで、適正価格での買取が可能です。必ず複数社に査定を依頼し、口コミや評判を確認してからご利用ください。",
  },
];

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://kimonokaitori-biyori.com/og-image.png",
  headline: "着物買取 広島のおすすめ業者4選｜中国地方の出張・宅配対応",
  description:
    "広島・中国地方で着物を高く売るためのおすすめ買取業者4選。出張・宅配の対応状況を比較。",
  datePublished: "2026-05-17",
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
    "@id": "https://kimonokaitori-biyori.com/articles/hiroshima/",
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
      name: "広島の着物買取",
      item: "https://kimonokaitori-biyori.com/articles/hiroshima/",
    },
  ],
};

export default function HiroshimaPage() {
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
          { label: "広島の着物買取" },
        ]}
      />

      {/* Hero */}
      <section className="py-12 md:py-16 section-primary-light" style={{ backgroundImage: "linear-gradient(135deg, rgba(248,243,250,0.45), rgba(252,248,242,0.40)), url('/images/heroes/hiroshima.jpg')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center">
            <span className="inline-block px-4 py-1.5 text-xs font-semibold rounded-full bg-[#6b4c8a] text-white mb-4 tracking-wide">
              2026年最新版
            </span>
            <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-4">
              <span className="text-gradient">着物買取 広島</span>
              <br className="md:hidden" />
              <span className="block mt-2 text-lg md:text-2xl text-gray-700">
                おすすめ業者4選｜中国地方の出張・宅配対応
              </span>
            </h1>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              広島県で着物を売りたい方に向けて、広島県から依頼できるおすすめ業者4選を比較。各社の特徴、対応エリア、買取実績をまとめました。備後絣をはじめとする中国地方の伝統工芸品も適正価格で査定してもらうためのポイントを解説します。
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
                  <a href="#overview" className="text-[#6b4c8a] hover:underline">
                    1. 広島の着物買取事情
                  </a>
                </li>
                <li>
                  <a href="#recommended" className="text-[#6b4c8a] hover:underline">
                    2. 広島のおすすめ着物買取業者4選
                  </a>
                </li>
                <li>
                  <a href="#comparison" className="text-[#6b4c8a] hover:underline">
                    3. 4社の買取方法・対応エリア比較
                  </a>
                </li>
                <li>
                  <a href="#area" className="text-[#6b4c8a] hover:underline">
                    4. 広島県内の出張買取対応エリア
                  </a>
                </li>
                <li>
                  <a href="#market" className="text-[#6b4c8a] hover:underline">
                    5. 着物の種類別の落札相場
                  </a>
                </li>
                <li>
                  <a href="#traditional" className="text-[#6b4c8a] hover:underline">
                    6. 中国地方の伝統工芸品と買取ポイント
                  </a>
                </li>
                <li>
                  <a href="#tips" className="text-[#6b4c8a] hover:underline">
                    7. 広島で着物を高く売る5つのコツ
                  </a>
                </li>
                <li>
                  <a href="#local-support" className="text-[#6b4c8a] hover:underline">
                    8. 広島市の相談窓口｜訪問購入のクーリング・オフ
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

      {/* 広島の着物買取事情 */}
      <section id="overview" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            広島の着物買取事情
          </h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed">
            <p>
              広島県は中国地方最大の都市・広島市を擁し、約280万人の人口を持つ地域です。世界遺産の厳島神社や原爆ドームなど観光資源も豊富で、外国人観光客による中古着物の需要も高まっています。
            </p>
            <p>
              広島県は<strong>備後絣（びんごがすり）</strong>の産地として知られ、伝統的な着物文化が根付いています。福山市を中心に生産されてきた備後絣は、国の伝統的工芸品に指定されており、コレクターからの需要があります。また、宮島での和装体験も人気で、中古着物の流通市場は活発です。
            </p>
            <p>
              一方で、東京や大阪と比べると専門買取業者の数が限られるため、<strong>出張買取や宅配買取を活用する</strong>ことが広島での着物買取の重要なポイントです。大手買取業者であれば広島県全域に対応しているため、都市部以外にお住まいの方でも安心です。
            </p>
          </div>

          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5 text-center">
              <p className="text-2xl font-bold text-[#6b4c8a] mb-1">280万人</p>
              <p className="text-xs text-gray-600">広島県の人口規模</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5 text-center">
              <p className="text-2xl font-bold text-[#c9a76c] mb-1">備後絣</p>
              <p className="text-xs text-gray-600">国指定の伝統工芸品</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5 text-center">
              <p className="text-2xl font-bold text-[#e8a0b6] mb-1">無料出張</p>
              <p className="text-xs text-gray-600">広島県全域に対応</p>
            </div>
          </div>
        </div>
      </section>

      {/* おすすめ4選 */}
      <section id="recommended" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            広島のおすすめ着物買取業者4選
          </h2>
          <p className="text-sm md:text-base mb-6 leading-relaxed">
            広島県から依頼できる4社をご紹介します。出張買取の対応エリアは業者ごとに異なるため、各社の公式サイトで確認した内容を記載しています（2026年11月29日〜30日確認）。
          </p>
          <p className="text-xs text-gray-500 mb-6">※ 当サイトはアフィリエイトプログラムに参加しています。詳しくは<Link href="/content-policy/" className="text-[#6b4c8a] hover:underline">コンテンツ制作ポリシー</Link>をご覧ください。</p>

          <div className="space-y-6">
            {/* 買取大吉 */}
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#c9a76c] text-white text-xs font-bold px-3 py-1 rounded-full">第1位</span>
                <h3 className="text-lg font-bold text-[#6b4c8a]">買取大吉</h3>
              </div>
              <p className="text-sm leading-relaxed text-gray-700 mb-4">
                全国2,700店舗以上を展開する買取専門店です。当サイトのレビューで公式確認した買取方法は店舗・出張・催事で、宅配買取には対応していません。広島市内の店舗の場所と出張の対応エリアは、公式サイトの店舗検索でご確認ください。
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">買取方法</p>
                  <p className="font-semibold">店舗・出張・催事</p>
                </div>
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">広島市内店舗</p>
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

            {/* RECLO */}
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

            {/* ティファナ */}
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#6b4c8a] text-white text-xs font-bold px-3 py-1 rounded-full">第3位</span>
                <h3 className="text-lg font-bold text-[#6b4c8a]">ティファナ</h3>
              </div>
              <p className="text-sm leading-relaxed text-gray-700 mb-4">
                東京を中心に展開するリユース企業です。公式サイトに記載されている出張の対応エリアは「東京都内中心、近郊エリア」で、店舗も東京・埼玉にあります。一時停止していた宅配買取は、申込みの受付が再開しています（公式サイト 2026年12月25日確認）。ただし、宅配の取扱アイテム一覧に着物の記載はありません。広島県から利用したい場合は、着物を送れるかを申込み前に公式へ確認してください。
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

            {/* ヒカカク */}
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#6b4c8a] text-white text-xs font-bold px-3 py-1 rounded-full">第4位</span>
                <h3 className="text-lg font-bold text-[#6b4c8a]">ヒカカク</h3>
              </div>
              <p className="text-sm leading-relaxed text-gray-700 mb-4">
                買取価格の比較サイトとして知られるヒカカクは、広島エリアの複数の買取業者から一括で見積もりを取ることができます。自分で1社ずつ問い合わせる手間が省け、最も高い査定額を提示した業者を選べます。広島のように専門業者が限られるエリアでは、比較サイトで幅広く見積もりを取ることが高額買取への近道です。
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

      {/* 4社比較表 */}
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
                  <th className="px-4 py-3 text-left font-semibold rounded-tr-lg">広島の対応力</th>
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
                  <td className="px-4 py-3 text-gray-700">広島県は店舗・出張の対象外（宅配は着物の可否を要確認）</td>
                </tr>
                <tr className="bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] rounded-bl-lg">ヒカカク</td>
                  <td className="px-4 py-3 text-gray-400">-</td>
                  <td className="px-4 py-3 text-gray-400">-</td>
                  <td className="px-4 py-3 text-gray-400">-</td>
                  <td className="px-4 py-3 text-gray-700 rounded-br-lg">一括見積もり比較サービス</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 出張買取対応エリア */}
      <section id="area" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            広島県内の出張買取対応エリア
          </h2>
          <p className="text-sm md:text-base mb-6 leading-relaxed">
            広島県内での出張買取対応エリアを地域別にまとめました。広島市内はもちろん、県内の主要都市で出張買取が可能です。
          </p>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#c9a76c] text-white">
                  <th className="px-4 py-3 text-left font-semibold rounded-tl-lg">エリア</th>
                  <th className="px-4 py-3 text-left font-semibold">主な地域</th>
                  <th className="px-4 py-3 text-left font-semibold rounded-tr-lg">出張買取の対応状況</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">広島市内</td>
                  <td className="px-4 py-3 text-gray-700">中区・南区・西区・東区・安佐南区・安佐北区</td>
                  <td className="px-4 py-3 font-medium text-green-600">全社対応・最短翌日</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">県東部</td>
                  <td className="px-4 py-3 text-gray-700">福山市・尾道市・三原市・府中市</td>
                  <td className="px-4 py-3 font-medium text-green-600">主要業者が対応</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">県西部</td>
                  <td className="px-4 py-3 text-gray-700">呉市・東広島市・竹原市・廿日市市</td>
                  <td className="px-4 py-3 font-medium text-green-600">主要業者が対応</td>
                </tr>
                <tr className="bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] rounded-bl-lg">島嶼部</td>
                  <td className="px-4 py-3 text-gray-700">江田島市・大崎上島町など</td>
                  <td className="px-4 py-3 font-medium text-gray-500 rounded-br-lg">宅配買取で対応</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 bg-white border border-[#e8ddd0] rounded-xl p-5">
            <p className="text-sm leading-relaxed">
              <strong className="text-[#6b4c8a]">広島県で出張買取を利用するメリット：</strong>
              広島県は東西に長く、市街地から離れた地域も多いため、出張買取や宅配買取が選ばれやすい地域です。ただし出張の対応エリアは業者ごとに異なり、広島県を対応エリアに含めていない業者もあります（ウリエルの公式案内は関東・中部・近畿と岡山県まで／2026年11月30日確認）。島嶼部にお住まいの方や出張の対象外の地域の方は、宅配買取もご検討ください（受付地域と送料の条件は各社の公式サイトでご確認ください）。
            </p>
          </div>
        </div>
      </section>

      {/* 買取相場 */}
      <section id="market" className="py-10 section-light">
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
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">振袖</td>
                  <td className="px-4 py-3 text-gray-700">2,666件（直近30日）</td>
                  <td className="px-4 py-3 font-medium">約6,269円</td>
                  <td className="px-4 py-3 text-gray-700">275,000円（藤娘きぬたやの総絞り振袖）</td>
                  <td className="px-4 py-3 text-gray-700">2026年10月20日</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">訪問着</td>
                  <td className="px-4 py-3 text-gray-700">2,297件（直近30日）</td>
                  <td className="px-4 py-3 font-medium">約4,820円</td>
                  <td className="px-4 py-3 text-gray-700">363,000円（加賀友禅・初代 由水十久の未使用品）</td>
                  <td className="px-4 py-3 text-gray-700">2026年10月19日</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">黒留袖</td>
                  <td className="px-4 py-3 text-gray-700">1,225件（直近30日）</td>
                  <td className="px-4 py-3 font-medium">約2,733円</td>
                  <td className="px-4 py-3 text-gray-700">154,000円（人間国宝・森口華弘の作品）</td>
                  <td className="px-4 py-3 text-gray-700">2026年10月18日</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">色留袖</td>
                  <td className="px-4 py-3 text-gray-700">295件（直近30日）</td>
                  <td className="px-4 py-3 font-medium">約4,169円</td>
                  <td className="px-4 py-3 text-gray-700">200,000円（江戸時代のアンティーク）</td>
                  <td className="px-4 py-3 text-gray-700">2026年10月18日</td>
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

      {/* 中国地方の伝統工芸品 */}
      <section id="traditional" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            中国地方の伝統工芸品と買取ポイント
          </h2>
          <p className="text-sm md:text-base mb-6 leading-relaxed">
            広島県・中国地方には独自の染織技術を持つ伝統工芸品が多く存在します。これらは一般的な着物よりも高額で買取される可能性があります。
          </p>

          <div className="space-y-4">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-3 text-base">備後絣（びんごがすり）</h3>
              <p className="text-sm leading-relaxed text-gray-700">
                広島県福山市を中心に生産される伝統的工芸品で、国の伝統的工芸品に指定されています。綿糸を使った素朴な風合いが特徴で、普段着として愛用されてきました。現在は生産量が減少しており、希少価値が高まっています。証紙付きの備後絣は、一般的な木綿着物よりも高い査定額が期待できます。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-3 text-base">広島の絞り染め・藍染め</h3>
              <p className="text-sm leading-relaxed text-gray-700">
                広島県では古くから藍染めの技術が伝わっており、独特の深い藍色が特徴の着物や帯が作られています。手作業による絞り染めの着物は、機械染めと比べて希少性が高く、コレクターからの需要もあります。作家名や工房名が分かるものは、より高い査定額が期待できます。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-3 text-base">近隣の伝統工芸品（弓浜絣・石州和紙等）</h3>
              <p className="text-sm leading-relaxed text-gray-700">
                中国地方には広島県だけでなく、鳥取県の弓浜絣・倉吉絣、島根県の石州和紙を使った和装品、山口県の萩焼帯留めなど、多様な伝統工芸品があります。広島にお住まいの方がこれらの着物や帯をお持ちの場合も、着物専門の査定員に依頼すれば価値を正しく評価してもらえます。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 高く売るコツ */}
      <section id="tips" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            広島で着物を高く売る5つのコツ
          </h2>

          <div className="space-y-5">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">
                コツ1：複数の業者に無料査定を依頼する
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                広島でも最低3社以上に査定を依頼することをおすすめします。持ち込み・出張・宅配と異なる方法で見積もりを取ると比べやすくなります。広島県の場合、出張はエリアの確認が必要なので、宅配買取やヒカカクの一括査定を組み合わせると選択肢を広げられます。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">
                コツ2：証紙・証明書を必ず添える
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                産地証明の証紙、作家の落款、購入時の証明書があれば必ず一緒に出してください。特に備後絣など伝統工芸品は証紙の有無で査定額が大きく変わります。<Link href="/articles/certificate-guide/" className="text-[#6b4c8a] hover:underline">証紙・証明書ガイド</Link>も参考にしてください。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">
                コツ3：着物専門の査定員がいる業者を選ぶ
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                総合リサイクルショップよりも、着物の査定実績を公式サイトで公開している業者を選ぶことをおすすめします。中国地方の伝統的工芸品は、証紙や産地の知識がないと価値を見落とされることがあります。<Link href="/articles/appraisal-criteria/" className="text-[#6b4c8a] hover:underline">査定基準の解説</Link>もチェック。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">
                コツ4：帯や小物もまとめて査定に出す
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                着物と一緒に帯・帯締め・帯揚げ・草履などをセットで出すと付加価値が認められます。<Link href="/articles/accessories-price/" className="text-[#6b4c8a] hover:underline">和装小物の買取相場</Link>も事前にチェックしておくと安心です。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">
                コツ5：湿気対策をして保管状態を維持する
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">
                広島は瀬戸内海に面した温暖な気候で、夏場の湿度が高い地域です。着物にカビやシミが発生しやすいため、たとう紙で包み除湿剤を使って保管してください。ただし長期保管はリスクがあるため、売ると決めたら早めに行動することが大切です。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 相談窓口 */}
      <section id="local-support" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            広島市の相談窓口｜訪問購入のクーリング・オフ
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            自宅に業者を招く出張買取（訪問購入）は特定商取引法の対象で、契約書面を受け取った日を含めて<strong>8日間はクーリング・オフ（無条件解約）</strong>ができます。さらにクーリング・オフ期間中は、業者に着物など品物の引き渡しを拒むことができます（引渡し拒否権）。
          </p>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            「頼んでいないのに業者が来て買い取られた」「解約したいのに応じてくれない」といったトラブルに遭ったら、一人で抱え込まず<a href="https://www.city.hiroshima.lg.jp/living/soudan/1006026/1003215.html" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">広島市消費生活センター</a>（中区・アクア広島センター街8階）にご相談ください。全国共通の消費者ホットライン<strong>「188（いやや！）」</strong>に電話すると、お近くの相談窓口につながります。※2026年7月に公式サイトで確認
          </p>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            電話相談は<strong>082-225-3300</strong>（広島市消費生活センター・消費生活相談専用）へ。※電話番号も2026年7月に公式サイトで確認
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            押し買いの手口や対処法は<Link href="/articles/trouble-prevention/" className="text-[#6b4c8a] underline">着物買取のトラブル防止ガイド</Link>で詳しく解説しています。なお、織物・着物の種類ごとの実際の落札相場（実売データ）は<Link href="/articles/souba-method/" className="text-[#6b4c8a] underline">実売データの調査方法・一覧</Link>で公開しています。
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-10">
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
      <section className="py-10 section-light">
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
                着物買取業者を公式情報で比較。
              </p>
            </Link>
            <Link
              href="/articles/fukuoka/"
              className="card hover:border-[#6b4c8a] transition-colors group block"
            >
              <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] mb-2 text-sm">
                福岡の着物買取業者5選
              </h3>
              <p className="text-xs text-gray-600">
                福岡・九州エリアの着物買取おすすめ業者を比較。
              </p>
            </Link>
            <Link
              href="/articles/shutcho-kaitori/"
              className="card hover:border-[#6b4c8a] transition-colors group block"
            >
              <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] mb-2 text-sm">
                出張買取ガイド
              </h3>
              <p className="text-xs text-gray-600">
                出張買取のメリット・デメリットと利用の流れ。
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 section-primary-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-xl md:text-2xl font-bold mb-4">
            広島で着物を売るなら、まず無料査定から
          </h2>
          <p className="text-sm md:text-base text-gray-600 mb-6 max-w-2xl mx-auto leading-relaxed">
            広島県内なら出張買取・宅配買取で自宅にいながら査定が可能。複数業者の無料査定で最高額をご確認ください。
          </p>
          <Link href="/ranking/" className="btn-cta text-base">
            おすすめ買取業者ランキングへ
          </Link>
        </div>
      </section>

      <SoubaNote />
    </>
  );
}
