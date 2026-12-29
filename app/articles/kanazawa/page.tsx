import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SoubaNote from "../../components/SoubaNote";

export const metadata: Metadata = {
  title: "着物買取 金沢のおすすめ業者5選｜加賀友禅に強い石川県の業者",
  description:
    "金沢・石川県で着物を売るならどこがおすすめ？加賀友禅に強い着物買取業者5選を比較。出張買取・宅配対応の業者を口コミ・評判とともにご紹介します。",
  alternates: {
    canonical: "https://kimonokaitori-biyori.com/articles/kanazawa/",
  },
  openGraph: { images: ["/og-default.png"],
    title: "着物買取 金沢のおすすめ業者5選｜加賀友禅に強い石川県の業者",
    description:
      "金沢・石川県で着物を売るならどこがおすすめ？加賀友禅に強い着物買取業者5選を比較。出張買取・宅配対応の業者を口コミ・評判とともにご紹介します。",
    url: "https://kimonokaitori-biyori.com/articles/kanazawa/",
    siteName: "着物の買取びより",
    type: "article",
    locale: "ja_JP",
  },
};

const faqs = [
  {
    question: "金沢で加賀友禅を高く売れる業者はどこですか？",
    answer:
      "加賀友禅を高く売るには、着物専門の査定員がいる業者に依頼するのが最善です。着物専門の査定員がいる業者であれば、作家名・証紙の有無・状態を総合的に評価して適正価格をつけてくれます。",
  },
  {
    question: "金沢市内で着物の持ち込み買取はできますか？",
    answer:
      "はい、金沢市内で持ち込み買取が可能です。店舗の場所と予約の要否は業者ごとに異なるため、各社の公式サイトの店舗検索でご確認ください。",
  },
  {
    question: "石川県の能登地方からでも着物買取を依頼できますか？",
    answer:
      "はい、能登地方からでも買取を依頼できます。出張の対応エリアは業者ごとに異なるため、七尾市・輪島市・珠洲市・羽咋市などからの依頼は各社の公式サイトでご確認ください（ウリエルの公式の着物買取ページに記載の対応エリアに石川県は含まれていません）。宅配買取も選択肢になります（受付地域と送料の条件は各社の公式サイトでご確認ください）。",
  },
  {
    question: "加賀友禅の証紙がなくても買い取ってもらえますか？",
    answer:
      "証紙がなくても買取は可能です。ただし、証紙がないと産地・作家の証明が難しくなるため、査定額が下がる傾向があります。加賀友禅の場合、落款（作家のサイン）が着物に直接入っていることも多いため、落款が確認できれば証紙なしでも適正な評価が受けられます。詳しくは当サイトの証紙ガイドをご参照ください。",
  },
  {
    question: "金沢で着物以外に帯や和装小物も売れますか？",
    answer:
      "はい、主要な買取業者はいずれも帯・帯締め・帯揚げ・草履・かんざしなどの和装小物も買取対象です。特に加賀友禅の帯や九谷焼の帯留めなど、石川県の伝統工芸品と組み合わせた和装品は高額査定が期待できます。着物とセットで出すと、コーディネートとしての価値も加算されます。",
  },
];

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://kimonokaitori-biyori.com/og-image.png",
  headline: "着物買取 金沢のおすすめ業者5選｜加賀友禅に強い石川県の業者",
  description:
    "金沢・石川県で着物を高く売るためのおすすめ買取業者5選。加賀友禅の落札相場も解説。",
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
    "@id": "https://kimonokaitori-biyori.com/articles/kanazawa/",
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
      name: "金沢の着物買取",
      item: "https://kimonokaitori-biyori.com/articles/kanazawa/",
    },
  ],
};

export default function KanazawaPage() {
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
          { label: "金沢の着物買取" },
        ]}
      />

      {/* Hero */}
      <section className="py-12 md:py-16 section-primary-light" style={{ backgroundImage: "linear-gradient(135deg, rgba(248,243,250,0.45), rgba(252,248,242,0.40)), url('/images/heroes/kanazawa.jpg')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center">
            <span className="inline-block px-4 py-1.5 text-xs font-semibold rounded-full bg-[#6b4c8a] text-white mb-4 tracking-wide">
              2026年最新版
            </span>
            <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-4">
              <span className="text-gradient">着物買取 金沢</span>
              <br className="md:hidden" />
              <span className="block mt-2 text-lg md:text-2xl text-gray-700">
                おすすめ業者5選｜加賀友禅に強い石川県の業者
              </span>
            </h1>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              金沢・石川県で着物を売りたい方に向けて、加賀友禅・牛首紬などの伝統工芸品に強いおすすめ業者5選を比較。石川県は日本有数の着物産地であり、適正な価値を見極められる専門業者選びが高額買取の鍵です。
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
                <li><a href="#overview" className="text-[#6b4c8a] hover:underline">1. 金沢・石川県の着物買取事情</a></li>
                <li><a href="#recommended" className="text-[#6b4c8a] hover:underline">2. 金沢のおすすめ着物買取業者5選</a></li>
                <li><a href="#comparison" className="text-[#6b4c8a] hover:underline">3. 5社の買取方法・対応エリア比較</a></li>
                <li><a href="#kaga-yuzen" className="text-[#6b4c8a] hover:underline">4. 加賀友禅の落札相場と査定のポイント</a></li>
                <li><a href="#traditional" className="text-[#6b4c8a] hover:underline">5. 石川県のその他の伝統工芸品と買取</a></li>
                <li><a href="#market" className="text-[#6b4c8a] hover:underline">6. 着物の種類別の落札相場</a></li>
                <li><a href="#tips" className="text-[#6b4c8a] hover:underline">7. 金沢で着物を高く売る5つのコツ</a></li>
                <li><a href="#faq" className="text-[#6b4c8a] hover:underline">8. よくある質問</a></li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* 金沢・石川県の着物買取事情 */}
      <section id="overview" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            金沢・石川県の着物買取事情
          </h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed">
            <p>
              金沢は加賀百万石の城下町として栄えた歴史を持ち、日本有数の着物文化の中心地です。<strong>加賀友禅</strong>は石川県を代表する伝統的工芸品であり、京友禅と並ぶ日本三大友禅の一つとして世界的にも高い評価を受けています。
            </p>
            <p>
              石川県には加賀友禅のほかにも、<strong>牛首紬（うしくびつむぎ）</strong>や<strong>加賀繍（かがぬい）</strong>といった伝統工芸品があり、いずれも高額での買取が期待できます。ただし、これらの伝統工芸品の価値を正しく評価できる査定員でなければ、本来の価値に見合った査定額がつかない可能性があります。
            </p>
            <p>
              金沢では大手買取業者の進出が進んでおり、持ち込み買取・出張買取・宅配買取のいずれも利用できます。特に加賀友禅については、作家名・落款・証紙の確認ができる専門査定員のいる業者を選ぶことが重要です。
            </p>
          </div>

          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5 text-center">
              <p className="text-2xl font-bold text-[#6b4c8a] mb-1">加賀友禅</p>
              <p className="text-xs text-gray-600">日本三大友禅の一つ</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5 text-center">
              <p className="text-2xl font-bold text-[#c9a76c] mb-1">牛首紬</p>
              <p className="text-xs text-gray-600">国の伝統的工芸品</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5 text-center">
              <p className="text-2xl font-bold text-[#e8a0b6] mb-1">専門査定</p>
              <p className="text-xs text-gray-600">伝統工芸品に精通した業者</p>
            </div>
          </div>
        </div>
      </section>

      {/* おすすめ5選 */}
      <section id="recommended" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            金沢のおすすめ着物買取業者5選
          </h2>
          <p className="text-sm md:text-base mb-6 leading-relaxed">
            金沢・石川県で加賀友禅をはじめとする着物の買取実績が豊富な5社をご紹介します。いずれも査定料・出張費・キャンセル料が無料です。
          </p>
          <p className="text-xs text-gray-500 mb-6">※ 当サイトはアフィリエイトプログラムに参加しています。詳しくは<Link href="/content-policy/" className="text-[#6b4c8a] hover:underline">コンテンツ制作ポリシー</Link>をご覧ください。</p>

          <div className="space-y-6">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#c9a76c] text-white text-xs font-bold px-3 py-1 rounded-full">第1位</span>
                <h3 className="text-lg font-bold text-[#6b4c8a]">買取大吉</h3>
              </div>
              <p className="text-sm leading-relaxed text-gray-700 mb-4">
                全国2,700店舗以上を展開する買取専門店です。当サイトのレビューで公式確認した買取方法は店舗・出張・催事で、宅配買取には対応していません。金沢市内の店舗の場所と出張の対応エリアは、公式サイトの店舗検索でご確認ください。
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">買取方法</p>
                  <p className="font-semibold">店舗・出張・催事</p>
                </div>
                <div className="bg-[#faf8f5] rounded-lg p-3">
                  <p className="text-gray-500 mb-1">強み</p>
                  <p className="font-semibold">加賀友禅に精通</p>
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
                東京を中心に展開するリユース企業です。公式サイトに記載されている出張の対応エリアは「東京都内中心、近郊エリア」で、店舗も東京・埼玉にあります。一時停止していた宅配買取は、申込みの受付が再開しています（公式サイト 2026年12月25日確認）。ただし、宅配の取扱アイテム一覧に着物の記載はありません。石川県から利用したい場合は、着物を送れるかを申込み前に公式へ確認してください。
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
                買取価格の比較サイトで、複数の業者から一括で見積もりを取れます。加賀友禅のような高額着物は業者によって査定額が大きく異なるため、比較サイトで幅広く見積もりを取ることが重要です。利用料は完全無料です。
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

      {/* 5社比較表 */}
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
                  <th className="px-4 py-3 text-left font-semibold rounded-tr-lg">金沢の対応力</th>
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
                  <td className="px-4 py-3 text-gray-700">石川県は店舗・出張の対象外（宅配は着物の可否を要確認）</td>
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

      {/* 加賀友禅の買取相場 */}
      <section id="kaga-yuzen" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            加賀友禅の落札相場と査定のポイント
          </h2>
          <p className="text-sm md:text-base mb-6 leading-relaxed">
            加賀友禅は日本三大友禅の一つであり、着物買取市場でも非常に高い人気があります。作家や状態によって価格が大きく異なります。種類別・作家別の落札データは<Link href="/articles/kaga-yuzen/" className="text-[#6b4c8a] hover:underline">加賀友禅の買取相場ガイド</Link>をご覧ください。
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
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">加賀友禅</td>
                  <td className="px-4 py-3 text-gray-700">121件（直近90日）</td>
                  <td className="px-4 py-3 font-medium">約18,052円</td>
                  <td className="px-4 py-3 text-gray-700">198,000円（本加賀友禅作家 毎田仁郎の振袖）</td>
                  <td className="px-4 py-3 text-gray-700">2026年11月7日</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3 leading-relaxed">
            出典：オークファン（aucfan.com）・Yahoo!オークション落札相場を当サイトが集計。地域別の集計ではありません。最高落札価格には、件数・平均の集計期間より前の落札が含まれる場合があります。落札価格は業者の買取査定額とは違います。売買の手数料や業者の利益が入るため、査定額はこれより低くなるのが普通です。この記事の後半に掲載している加賀友禅・牛首紬の落札実績とは、集計した時期が異なります。集計の条件とほかの種類の数値は<Link href="/articles/kimono-market-price/" className="text-[#6b4c8a] underline">着物の種類別の買取相場と実売データ</Link>をご覧ください。
          </p>

          <div className="mt-6 bg-white border border-[#e8ddd0] rounded-xl p-5">
            <p className="text-sm leading-relaxed">
              <strong className="text-[#6b4c8a]">加賀友禅の高額査定ポイント：</strong>
              加賀友禅の査定では、(1)作家名と落款、(2)加賀友禅の証紙（石川県染色組合発行）、(3)状態（シミ・色あせの有無）、(4)サイズ（身丈160cm以上は需要が高い）が重視されます。これらの情報を事前に確認しておくと、スムーズに査定が進みます。
            </p>
          </div>
        </div>
      </section>

      {/* 石川県のその他の伝統工芸品 */}
      <section id="traditional" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            石川県のその他の伝統工芸品と買取
          </h2>

          <div className="space-y-4">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-3 text-base">牛首紬（うしくびつむぎ）</h3>
              <p className="text-sm leading-relaxed text-gray-700">
                石川県白山市（旧白峰村）で生産される絹織物で、国の伝統的工芸品に指定されています。玉繭（二頭の蚕が一つの繭を作ったもの）から紡がれた太い糸を使い、釘に引っかけても破れないほどの丈夫さから「釘抜き紬」とも呼ばれます。生産量が少なく、希少価値が高い織物です。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-3 text-base">加賀繍（かがぬい）</h3>
              <p className="text-sm leading-relaxed text-gray-700">
                金沢で受け継がれてきた伝統的な刺繍技法で、絹糸や金糸を使った立体的な刺繍が特徴です。着物の帯や半衿、和装小物に施されることが多く、繊細な手仕事の技術が高く評価されています。加賀繍が施された帯は、一般的な帯よりも高額での買取が期待できます。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-3 text-base">能登上布（のとじょうふ）</h3>
              <p className="text-sm leading-relaxed text-gray-700">
                石川県中能登町で生産される麻織物で、国の重要無形文化財に指定されています。盛夏用の着物として愛用されており、現在は生産者が極めて少なく、非常に希少な織物です。証紙付きの能登上布は、麻の着物としては最高クラスの買取価格が期待できます。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 買取相場一覧 */}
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
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">加賀友禅</td>
                  <td className="px-4 py-3 text-gray-700">121件（直近90日）</td>
                  <td className="px-4 py-3 font-medium">約18,052円</td>
                  <td className="px-4 py-3 text-gray-700">198,000円（本加賀友禅作家 毎田仁郎の振袖）</td>
                  <td className="px-4 py-3 text-gray-700">2026年11月7日</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">牛首紬</td>
                  <td className="px-4 py-3 text-gray-700">16件（直近90日）</td>
                  <td className="px-4 py-3 font-medium">約20,725円</td>
                  <td className="px-4 py-3 text-gray-700">155,000円（栗山吉三郎の紅型染めの夏牛首紬・新品の着物）</td>
                  <td className="px-4 py-3 text-gray-700">2026年11月6日</td>
                </tr>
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
            出典：オークファン（aucfan.com）・Yahoo!オークション落札相場を当サイトが集計。地域別の集計ではありません。最高落札価格には、件数・平均の集計期間より前の落札が含まれる場合があります。落札件数が少ない種類の平均は参考値です。集計の条件とほかの種類の数値は<Link href="/articles/kimono-market-price/" className="text-[#6b4c8a] underline">着物の種類別の買取相場と実売データ</Link>をご覧ください。
          </p>
        </div>
      </section>

      {/* 高く売るコツ */}
      <section id="tips" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            金沢で着物を高く売る5つのコツ
          </h2>

          <div className="space-y-5">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">コツ1：加賀友禅の証紙・落款を確認する</h3>
              <p className="text-sm leading-relaxed text-gray-700">
                加賀友禅には石川県染色組合が発行する証紙と、作家の落款が入っています。これらが揃っていれば真贋の証明になり、査定額が大幅にアップします。<Link href="/articles/certificate-guide/" className="text-[#6b4c8a] hover:underline">証紙の見方</Link>を事前に確認しておいてください。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">コツ2：着物専門の査定員に依頼する</h3>
              <p className="text-sm leading-relaxed text-gray-700">
                加賀友禅や牛首紬は、作家や織元によって価値が大きく変わります。総合リサイクルショップでは伝統工芸品の価値が見逃されることが多いため、着物に詳しい人が査定するかを、申し込む前に確認することをおすすめします。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">コツ3：複数社に見積もりを取る</h3>
              <p className="text-sm leading-relaxed text-gray-700">
                加賀友禅のような高額着物は業者によって査定額に大きな差が出ます。最低3社以上に見積もりを依頼し、ヒカカクの一括査定も活用して最高額を引き出してください。<Link href="/articles/sell-high-tips/" className="text-[#6b4c8a] hover:underline">高く売るコツ</Link>も参考にしてください。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">コツ4：セットで査定に出す</h3>
              <p className="text-sm leading-relaxed text-gray-700">
                加賀友禅の着物と帯・帯締めなどをセットで出すと、コーディネートとしての価値が加算されます。また、加賀繍の帯や九谷焼の帯留めなど石川の伝統工芸品と合わせると更に評価が高まります。
              </p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">コツ5：北陸の湿気対策を徹底する</h3>
              <p className="text-sm leading-relaxed text-gray-700">
                石川県は日本海側の気候で湿度が高く、着物にカビやシミが発生しやすい環境です。たとう紙で包み、桐たんすで保管するのが理想的。状態が悪化する前に売却を検討することも重要です。<Link href="/articles/storage-guide/" className="text-[#6b4c8a] hover:underline">保管ガイド</Link>もご確認ください。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 石川の織物 実売データ */}
      <section id="orimono-data" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            金沢ゆかりの織物と実売データ
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            金沢を含む石川県の染織「加賀友禅」「牛首紬」「能登上布」については、当サイトが公開オークション（ヤフオク!の落札相場）で実際の取引価格を調査し、各専門ページに実売データを掲載しています。売却前の相場感の目安にご覧ください。
          </p>
          <div className="space-y-4 mb-4">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-1 text-base">
                <Link href="/articles/kaga-yuzen/" className="hover:underline">加賀友禅の買取相場と実売データ</Link>
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">公開オークションの落札実績では、加賀友禅全般は平均 約9,659円・最高 275,000円でした（件数・取得日・出典は専門ページに記載）。落款・証紙の有無で評価は大きく変わります。</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-1 text-base">
                <Link href="/articles/ushikubi-tsumugi/" className="hover:underline">牛首紬の買取相場と実売データ</Link>
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">公開オークションの落札実績では、牛首紬全般は平均 約19,493円・最高 242,000円でした（件数・取得日・出典は専門ページに記載）。生産量が少なく、証紙付きは高評価です。</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-1 text-base">
                <Link href="/articles/noto-jofu/" className="hover:underline">能登上布の買取相場と実売データ</Link>
              </h3>
              <p className="text-sm leading-relaxed text-gray-700">公開オークションの落札実績では、能登上布は平均 約19,263円・最高 165,000円でした（件数・取得日・出典は専門ページに記載）。本麻手織・証紙付きの品が上限を押し上げています。</p>
            </div>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            ※実売価格は個人間取引（オークション）の成立価格で、買取査定額はこれより低くなるのが一般的です。数値の集め方は<Link href="/articles/souba-method/" className="text-[#6b4c8a] underline">相場データの調査方法</Link>をご覧ください。
          </p>
        </div>
      </section>

      {/* 押し買い予防 */}
      <section id="oshigai" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />
            金沢で訪問買取（押し買い）トラブルに遭わないために
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            「不用品を何でも買い取ります」と突然自宅を訪ね、着物や貴金属を強引に安値で買い取っていく、いわゆる「押し買い」は、特定商取引法の「訪問購入」として規制されています。消費者が頼んでいないのに自宅に来て勧誘する行為（不招請勧誘）自体が禁止されているため、約束のない飛び込みの買取業者はその場で断るのが最も安全です。
          </p>
          <ul className="space-y-2 text-sm text-gray-700 mb-4">
            <li className="bg-white border border-[#e8ddd0] rounded-xl p-3">約束のない訪問買取は、玄関を開けずに断る。応対する場合も会社名・古物商許可を確認する</li>
            <li className="bg-white border border-[#e8ddd0] rounded-xl p-3">「着物を見せるだけのつもりが貴金属も査定させてほしいと言われた」が典型的な流れ。売る気のない品は見せない・渡さない</li>
            <li className="bg-white border border-[#e8ddd0] rounded-xl p-3">万一契約しても、契約書面を受け取った日を含め8日間はクーリング・オフ（無条件解約）ができ、期間中は品物の引き渡しを拒むことができます</li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed">
            不安を感じたら、<a href="https://www4.city.kanazawa.lg.jp/soshikikarasagasu/divercityjinkenseisakuka/gyomuannai/1/1/6226.html" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">金沢市近江町消費生活センター</a>（専用ダイヤル 076-232-0070）または全国共通の消費者ホットライン「<span className="font-bold">188</span>」に相談してください。※連絡先は2026年7月に公式サイトで確認。押し買いの手口や対処法は<Link href="/articles/trouble-prevention/" className="text-[#6b4c8a] underline">着物買取のトラブル回避ガイド</Link>で詳しく解説しています。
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
            <Link href="/articles/kaga-yuzen/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] mb-2 text-sm">加賀友禅の買取相場</h3>
              <p className="text-xs text-gray-600">加賀友禅の特徴・作家・買取相場を解説。</p>
            </Link>
            <Link href="/articles/yuzen-types/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] mb-2 text-sm">友禅の種類と買取相場</h3>
              <p className="text-xs text-gray-600">京友禅・加賀友禅・東京友禅の違いと相場を比較。</p>
            </Link>
            <Link href="/ranking/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] mb-2 text-sm">着物買取おすすめランキング</h3>
              <p className="text-xs text-gray-600">おすすめ5社を比較。口コミ・評判・実績まで。</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 section-primary-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-xl md:text-2xl font-bold mb-4">
            金沢で着物を売るなら、まず無料査定から
          </h2>
          <p className="text-sm md:text-base text-gray-600 mb-6 max-w-2xl mx-auto leading-relaxed">
            加賀友禅・牛首紬など石川県の伝統工芸品は専門査定員に見てもらうことが大切。複数業者の無料査定で最高額をご確認ください。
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
