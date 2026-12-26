import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

import ThemeArticles from "../../components/ThemeArticles";
export const metadata: Metadata = {
  title: "着物のLINE査定ができる業者｜公式で確認した受付時間・送る写真・対応していない業者",
  description:
    "着物をLINEで査定できる業者を公式サイトで確認しました。たんす屋・おたからや・バイセル・コメ兵の受付時間と対象、LINE査定に対応していない業者、送る写真と注意点をまとめています。",
  alternates: {
    canonical: "https://kimonokaitori-biyori.com/articles/line-appraisal/",
  },
  openGraph: { images: ["/og-default.png"],
    title: "着物のLINE査定ができる業者｜公式で確認した受付時間・送る写真・対応していない業者",
    description: "着物をLINEで査定できる業者と、対応していない業者を公式サイトの記載で整理しました。",
    url: "https://kimonokaitori-biyori.com/articles/line-appraisal/",
    siteName: "着物の買取びより",
    type: "article",
    locale: "ja_JP",
  },
};

const faqs = [
  {
    question: "LINE査定の結果と実際の買取額は同じですか？",
    answer: "同じとは限りません。たんす屋は「詳しい状態確認が必要なため、最終金額は現物査定後にお伝えします」、おたからやはLINE査定の額を「あくまでその日の概算の金額」と案内しています（2026年12月26日確認）。写真では裏地の状態や生地の傷みが分かりにくいため、金額が決まるのは実物を見せたあとと考えてください。",
  },
  {
    question: "買取大吉やウリエルはLINE査定に対応していますか？",
    answer: "買取大吉は、公式サイトのトップページ・着物買取・よくある質問・お問い合わせの各ページにLINE査定の案内がありませんでした。ウリエルは店舗買取のページにだけ「LINE査定」のボタンがあり、着物買取と出張買取のページには案内がありません（いずれも2026年12月26日確認）。どちらも、着物の査定は電話か問い合わせフォームで申し込むのが確実です。",
  },
  {
    question: "LINE査定は24時間いつでも送れますか？",
    answer: "受付時間は業者によって違います。おたからやは写真やメッセージを24時間受け付けており、19時以降の申し込みには翌日9時以降に返信すると案内しています。コメ兵の受付時間は10時から17時で、受付状況によって翌営業日の回答になります（2026年12月26日確認）。",
  },
  {
    question: "LINE査定だけして、売らなくてもよいですか？",
    answer: "売らなくても問題ありません。おたからやは「売らずに金額を知るだけでも大丈夫です」と案内しています（2026年12月26日確認）。着物を送る前であれば、返送料もかかりません。",
  },
  {
    question: "ウールの着物や喪服もLINEで査定してもらえますか？",
    answer: "業者の対象品目によります。たんす屋は、ウール素材の着物・帯と、喪の着付け関連一式を査定の対象外としています（2026年12月26日確認）。対象外の品物は、LINEで写真を送っても金額が付きません。送る前に、公式サイトの対象品目を確認してください。",
  },
];

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://kimonokaitori-biyori.com/og-image.png",
  headline: "着物のLINE査定ができる業者｜公式サイトで確認した受付時間と注意点",
  description: "着物をLINEで査定できる業者と、対応していない業者を公式サイトの記載で整理しました。",
  datePublished: "2026-04-26",
  dateModified: "2026-12-26",
  author: { "@type": "Organization", name: "着物の買取びより 編集部", url: "https://kimonokaitori-biyori.com/author/" },
  publisher: { "@type": "Organization", name: "着物の買取びより", url: "https://kimonokaitori-biyori.com", logo: { "@type": "ImageObject", url: "https://kimonokaitori-biyori.com/logo.png" } },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://kimonokaitori-biyori.com/articles/line-appraisal/" },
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
    { "@type": "ListItem", position: 3, name: "LINE査定", item: "https://kimonokaitori-biyori.com/articles/line-appraisal/" },
  ],
};

const howToStructuredData = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "着物をLINE査定で売る手順",
  description: "LINEのトーク画面で写真を送るだけで概算買取額がわかるLINE査定の手順を4ステップで解説。",
  totalTime: "PT10M",
  estimatedCost: { "@type": "MonetaryAmount", currency: "JPY", value: "0" },
  tool: [
    { "@type": "HowToTool", name: "スマートフォン（LINE対応）" },
    { "@type": "HowToTool", name: "対応業者のLINE公式アカウント" },
  ],
  step: [
    { "@type": "HowToStep", position: 1, name: "業者の公式LINEを友だち追加", text: "買取業者のLINE公式アカウントを、公式サイトのQRコードやリンクから友だち追加します。着物のLINE査定に対応しているかを、先に公式サイトで確認します。", url: "https://kimonokaitori-biyori.com/articles/line-appraisal/#step1" },
    { "@type": "HowToStep", position: 2, name: "着物の写真を撮影", text: "着物全体・柄のアップ・証紙の3枚を最低限撮影。明るい場所で背景は無地が理想です。", url: "https://kimonokaitori-biyori.com/articles/line-appraisal/#step2" },
    { "@type": "HowToStep", position: 3, name: "トーク画面で送信＋情報入力", text: "写真を送り、年代・サイズ・購入時の価格・状態を簡単にテキストで送ります。スタンプではなく具体情報を文章で送ると精度UP。", url: "https://kimonokaitori-biyori.com/articles/line-appraisal/#step3" },
    { "@type": "HowToStep", position: 4, name: "査定結果と次ステップの案内", text: "概算の買取額が返信されます。返信までの時間は業者によって違います。納得できれば、店頭・出張・宅配のいずれかで実物の査定に進みます。", url: "https://kimonokaitori-biyori.com/articles/line-appraisal/#step4" },
  ],
};

export default function LineAppraisalPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "コラム", href: "/articles/" }, { label: "LINE査定" }]} />

      {/* Hero */}
      <section className="py-12 md:py-16 section-primary-light" style={{ backgroundImage: "linear-gradient(135deg, rgba(248,243,250,0.45), rgba(252,248,242,0.40)), url('/images/heroes/line-appraisal.jpg')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center">
            <span className="inline-block px-4 py-1.5 text-xs font-semibold rounded-full bg-[#6b4c8a] text-white mb-4 tracking-wide">2026年最新版</span>
            <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-4">
              <span className="text-gradient">着物のLINE査定ができる業者</span>
              <br className="md:hidden" />
              <span className="block mt-2 text-lg md:text-2xl text-gray-700">公式サイトで確認した受付時間と注意点</span>
            </h1>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              LINE査定は、着物の写真をLINEで送り、買取額の目安を教えてもらう方法です。着物の業者がすべて対応しているわけではありません。当サイトが2026年12月26日に各社の公式サイトを確認し、対応している業者と、対応を確認できない業者に分けました。
            </p>
            <p className="mt-3 text-xs text-gray-400">最終更新：2026年12月26日</p>
          </div>
        </div>
      </section>

      {/* 目次 */}
      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="card">
            <h2 className="text-lg font-bold text-[#6b4c8a] mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-[#c9a76c] rounded-full inline-block" />この記事の目次
            </h2>
            <nav>
              <ol className="space-y-2 text-sm">
                <li><a href="#what-is" className="text-[#6b4c8a] hover:underline">1. LINE査定とは？</a></li>
                <li><a href="#merit" className="text-[#6b4c8a] hover:underline">2. LINE査定のメリット・デメリット</a></li>
                <li><a href="#recommended" className="text-[#6b4c8a] hover:underline">3. LINE査定ができる業者と、確認できない業者</a></li>
                <li><a href="#how-to" className="text-[#6b4c8a] hover:underline">4. LINE査定の使い方ガイド</a></li>
                <li><a href="#photo-tips" className="text-[#6b4c8a] hover:underline">5. 査定精度を上げる撮影のコツ</a></li>
                <li><a href="#comparison" className="text-[#6b4c8a] hover:underline">6. LINE査定・写真査定・出張査定の比較</a></li>
                <li><a href="#faq" className="text-[#6b4c8a] hover:underline">7. よくある質問</a></li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* LINE査定とは */}
      <section id="what-is" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />LINE査定とは？
          </h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed">
            <p>LINE査定とは、LINEアプリを使って着物の写真を買取業者に送り、<strong>概算の買取額を教えてもらえるサービス</strong>です。業者の公式LINEアカウントを友だち追加し、着物の写真と簡単な情報をメッセージで送るだけで利用できます。</p>
            <p>電話や店舗に行く必要がなく、<strong>自宅にいながらスマホ1つで着物の価値がわかる</strong>手軽さが魅力です。概算額に納得したら、出張買取や宅配買取の正式査定に進むことができます。</p>
          </div>
          </div>
      </section>

      {/* メリット・デメリット */}
      <section id="merit" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />LINE査定のメリット・デメリット
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-green-600 mb-4 text-base">メリット</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2"><span className="text-green-600 mt-0.5 font-bold">&#10003;</span><span><strong>手軽</strong> - スマホから写真を送るだけ</span></li>
                <li className="flex items-start gap-2"><span className="text-green-600 mt-0.5 font-bold">&#10003;</span><span><strong>無料</strong> - 査定料は無料と案内する業者が多い</span></li>
                <li className="flex items-start gap-2"><span className="text-green-600 mt-0.5 font-bold">&#10003;</span><span><strong>発送前に分かる</strong> - 着物を送る前に概算が分かる</span></li>
                <li className="flex items-start gap-2"><span className="text-green-600 mt-0.5 font-bold">&#10003;</span><span><strong>比較しやすい</strong> - 複数業者に同時に送って比較できる</span></li>
                <li className="flex items-start gap-2"><span className="text-green-600 mt-0.5 font-bold">&#10003;</span><span><strong>断りやすい</strong> - 対面でないため気軽に断れる</span></li>
              </ul>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-red-600 mb-4 text-base">デメリット</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2"><span className="text-red-500 mt-0.5 font-bold">&#10007;</span><span><strong>概算額のみ</strong> - 実物査定で金額が変わることがある</span></li>
                <li className="flex items-start gap-2"><span className="text-red-500 mt-0.5 font-bold">&#10007;</span><span><strong>写真の質に依存</strong> - 暗い写真だと正確な査定が難しい</span></li>
                <li className="flex items-start gap-2"><span className="text-red-500 mt-0.5 font-bold">&#10007;</span><span><strong>返信待ち</strong> - 受付時間外は翌日以降の回答になることがある</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 対応業者 */}
      <section id="recommended" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />LINE査定ができる業者と、確認できない業者
          </h2>
          <h3 className="font-bold text-[#6b4c8a] mb-3 text-base">公式サイトにLINE査定の案内がある4社</h3>
          <p className="text-sm leading-relaxed text-gray-700 mb-4">着物を対象に写真での簡易査定を案内しているのは、4社のうちたんす屋です。おたからやは品物の種類を限定せずに受け付けています。並び順は優劣を表しません。</p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm min-w-[720px]">
              <thead>
                <tr className="bg-[#6b4c8a] text-white">
                  <th className="px-4 py-3 text-left font-semibold">業者</th>
                  <th className="px-4 py-3 text-left font-semibold">LINE査定の案内</th>
                  <th className="px-4 py-3 text-left font-semibold">受付時間</th>
                  <th className="px-4 py-3 text-left font-semibold">着物で使う前に確認したい点</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <td className="px-4 py-3 font-semibold"><Link href="/reviews/tansuya/" className="text-[#6b4c8a] hover:underline">たんす屋</Link></td>
                  <td className="px-4 py-3 text-gray-700">着物の専門店。写真を送ると「事前の簡易査定が可能」。最終金額は現物を見てから</td>
                  <td className="px-4 py-3 text-gray-700">受付時間の記載なし</td>
                  <td className="px-4 py-3 text-gray-700">ウールの着物・帯、喪の着付け関連一式は対象外。支払いは銀行振込のみ</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <td className="px-4 py-3 font-semibold"><Link href="/reviews/otakaraya/" className="text-[#6b4c8a] hover:underline">おたからや</Link></td>
                  <td className="px-4 py-3 text-gray-700">「どんなお品物でも査定いたします」と案内。査定料・手数料は無料</td>
                  <td className="px-4 py-3 text-gray-700">24時間（19時以降の申し込みは翌日9時以降に返信）</td>
                  <td className="px-4 py-3 text-gray-700">品目の例に着物は挙がっていない。査定額は概算。LINEから店頭・出張の査定を予約できる。12月31日〜1月3日は休業（一部店舗を除く）</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <td className="px-4 py-3 font-semibold"><Link href="/reviews/buysell/" className="text-[#6b4c8a] hover:underline">バイセル</Link></td>
                  <td className="px-4 py-3 text-gray-700">宅配買取のページに「LINE査定あります」と掲載</td>
                  <td className="px-4 py-3 text-gray-700">受付時間の記載なし</td>
                  <td className="px-4 py-3 text-gray-700">着物買取のページにはLINE査定の案内がない。着物も受け付けるかは電話で確認する</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <td className="px-4 py-3 font-semibold"><Link href="/reviews/komehyo/" className="text-[#6b4c8a] hover:underline">コメ兵</Link></td>
                  <td className="px-4 py-3 text-gray-700">「LINEで査定」のページあり。査定後は店舗・宅配・出張から選べる</td>
                  <td className="px-4 py-3 text-gray-700">10時〜17時（受付状況により翌営業日に回答）</td>
                  <td className="px-4 py-3 text-gray-700">写真の撮り方の案内はバッグ・時計・財布・ジュエリーのみ。着物が対象かは記載を確認できない</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-gray-500">出典：<a href="https://tansuya.jp/kimono-kaitori/" target="_blank" rel="noopener noreferrer" className="underline">たんす屋 着物買取</a>／<a href="https://www.otakaraya.jp/line_assessment/" target="_blank" rel="noopener noreferrer" className="underline">おたからや LINE査定</a>／<a href="https://buysell-kaitori.com/delivery/" target="_blank" rel="noopener noreferrer" className="underline">バイセル 宅配買取</a>／<a href="https://komehyo.jp/include_html/kaitori/line/" target="_blank" rel="noopener noreferrer" className="underline">コメ兵 LINEで査定</a>（いずれも2026年12月26日確認）</p>

          <h3 className="font-bold text-[#6b4c8a] mt-10 mb-3 text-base">着物のLINE査定に対応していない・確認できない業者</h3>
          <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
            <ul className="space-y-3 text-sm leading-relaxed text-gray-700">
              <li><Link href="/reviews/fukuchan/" className="font-bold text-[#6b4c8a] hover:underline">福ちゃん</Link>：公式のLINEの案内に「LINE査定・写真査定は対応しておりません。」と明記（12月24日確認）。LINEは相談と申し込みの窓口です。</li>
              <li><Link href="/reviews/daikichi/" className="font-bold text-[#6b4c8a] hover:underline">買取大吉</Link>：トップページ・着物買取・よくある質問・お問い合わせの各ページに、LINE査定の案内がありません。</li>
              <li><Link href="/reviews/uriel/" className="font-bold text-[#6b4c8a] hover:underline">ウリエル</Link>：店舗買取のページにだけ「LINE査定」のボタンがあります。着物買取と出張買取のページには案内がありません。</li>
              <li><Link href="/reviews/tifana/" className="font-bold text-[#6b4c8a] hover:underline">ティファナ</Link>：「LINE見積もり」はありますが、撮影方法を案内している品目はブランドの洋服・靴・バッグなどで、着物の記載がありません。</li>
              <li><Link href="/reviews/reclo/" className="font-bold text-[#6b4c8a] hover:underline">RECLO（リクロ）</Link>：買取サイトがメンテナンス中です。着物の受付も公式サイトで確認できていません。</li>
            </ul>
            <p className="mt-4 text-xs text-gray-500">福ちゃん以外は2026年12月26日に各社の公式サイトで確認しました。店舗ごとの対応は異なる場合があります。</p>
          </div>
        </div>
      </section>

      {/* 使い方ガイド */}
      <section id="how-to" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />LINE査定の使い方ガイド
          </h2>
          <div className="space-y-4">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5 flex items-start gap-4">
              <span className="bg-[#6b4c8a] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
              <div>
                <h3 className="font-bold text-[#6b4c8a] mb-1">公式LINEを友だち追加</h3>
                <p className="text-sm text-gray-700">業者のウェブサイトからQRコードを読み取るか、LINE ID検索で友だち追加します。</p>
              </div>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5 flex items-start gap-4">
              <span className="bg-[#6b4c8a] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
              <div>
                <h3 className="font-bold text-[#6b4c8a] mb-1">着物の写真を撮影</h3>
                <p className="text-sm text-gray-700">着物の全体像、証紙、落款、シミ・汚れがある場合はその部分も撮影します。自然光のもとで撮るのがベスト。</p>
              </div>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5 flex items-start gap-4">
              <span className="bg-[#6b4c8a] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
              <div>
                <h3 className="font-bold text-[#6b4c8a] mb-1">写真と情報をLINEで送信</h3>
                <p className="text-sm text-gray-700">写真とともに、着物の種類・素材・サイズ・購入時期などの情報をメッセージで送ります。</p>
              </div>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5 flex items-start gap-4">
              <span className="bg-[#c9a76c] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">4</span>
              <div>
                <h3 className="font-bold text-[#6b4c8a] mb-1">概算額の回答を受け取る</h3>
                <p className="text-sm text-gray-700">査定員から概算の買取額が返信されます。時間は業者と受付時間によって違います。</p>
              </div>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5 flex items-start gap-4">
              <span className="bg-[#c9a76c] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">5</span>
              <div>
                <h3 className="font-bold text-[#6b4c8a] mb-1">正式査定に進む or 断る</h3>
                <p className="text-sm text-gray-700">概算額に納得したら店頭・出張・宅配の査定に進みます。納得できなければ断ってかまいません。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 撮影のコツ */}
      <section id="photo-tips" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />査定精度を上げる撮影のコツ
          </h2>
          <div className="space-y-5">
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">自然光で撮影する</h3>
              <p className="text-sm leading-relaxed text-gray-700">蛍光灯の下では着物の色が正確に映らないことがあります。窓際の自然光のもとで撮影すると、実際の色に近い写真になります。</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">全体と部分の両方を撮る</h3>
              <p className="text-sm leading-relaxed text-gray-700">着物を広げた全体像に加えて、柄のアップ、証紙、落款、タグなどの部分写真も撮ってください。1枚だけよりも、状態や技法を伝えやすくなります。</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">シミ・汚れはそのまま撮影する</h3>
              <p className="text-sm leading-relaxed text-gray-700">シミや汚れを隠して撮影すると、実物査定時にギャップが生まれます。そのまま写した方が概算額と実際の買取額の差が少なくなり、スムーズです。</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">証紙は必ず撮影する</h3>
              <p className="text-sm leading-relaxed text-gray-700">証紙は産地や技法を確かめる手がかりになります。証紙が見つかったら、文字が読めるようにアップで撮影して送ってください。</p>
            </div>
            <div className="bg-white border border-[#e8ddd0] rounded-xl p-5">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-base">着物の情報をテキストで補足</h3>
              <p className="text-sm leading-relaxed text-gray-700">素材（正絹・化繊）、購入時期、購入場所、着用回数などを写真と一緒にテキストで伝えると、写真で分からない点を補えます。</p>
            </div>
          </div>
        </div>
      </section>

      {/* 比較表 */}
      <section id="comparison" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />LINE査定・写真査定・出張査定の比較
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#6b4c8a] text-white">
                  <th className="px-4 py-3 text-left font-semibold rounded-tl-lg">比較項目</th>
                  <th className="px-4 py-3 text-left font-semibold">LINE査定</th>
                  <th className="px-4 py-3 text-left font-semibold">写真査定（メール）</th>
                  <th className="px-4 py-3 text-left font-semibold rounded-tr-lg">出張査定</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">手軽さ</td>
                  <td className="px-4 py-3 text-green-600 font-medium">非常に手軽</td>
                  <td className="px-4 py-3 text-gray-700">やや手軽</td>
                  <td className="px-4 py-3 text-gray-700">予約が必要</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">査定精度</td>
                  <td className="px-4 py-3 text-gray-700">概算（中程度）</td>
                  <td className="px-4 py-3 text-gray-700">概算（中程度）</td>
                  <td className="px-4 py-3 text-green-600 font-medium">正確（高い）</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">結果までの時間</td>
                  <td className="px-4 py-3 text-green-600 font-medium">業者の受付時間による</td>
                  <td className="px-4 py-3 text-gray-700">業者による</td>
                  <td className="px-4 py-3 text-gray-700">訪問当日</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-[#faf8f5] hover:bg-white transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a]">必要な連絡先</td>
                  <td className="px-4 py-3 text-gray-700">LINEの友だち追加</td>
                  <td className="px-4 py-3 text-gray-700">メールアドレスが必要</td>
                  <td className="px-4 py-3 text-gray-700">住所が必要</td>
                </tr>
                <tr className="bg-white hover:bg-[#faf8f5] transition-colors">
                  <td className="px-4 py-3 font-semibold text-[#6b4c8a] rounded-bl-lg">おすすめ場面</td>
                  <td className="px-4 py-3 text-gray-700">まず値段を知りたい時</td>
                  <td className="px-4 py-3 text-gray-700">LINEを使わない方</td>
                  <td className="px-4 py-3 text-gray-700 rounded-br-lg">確実に売りたい時</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6 bg-white border border-[#e8ddd0] rounded-xl p-5">
            <p className="text-sm leading-relaxed">
              <strong className="text-[#6b4c8a]">おすすめの流れ：</strong>
              まずLINE査定で概算額を確認し、複数業者を比較。条件の合う業者に実物の査定を依頼する、という順番にすると、着物を送る前に金額の目安を比べられます。
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />よくある質問
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details key={index} className="bg-white border border-[#e8ddd0] rounded-xl overflow-hidden group">
                <summary className="px-5 py-4 cursor-pointer font-semibold text-sm md:text-base hover:bg-[#faf8f5] transition-colors list-none flex items-center justify-between">
                  <span className="flex items-center gap-3"><span className="text-[#c9a76c] font-bold text-lg">Q.</span>{faq.question}</span>
                  <span className="text-[#6b4c8a] text-xl ml-4 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <div className="px-5 pb-4 text-sm leading-relaxed text-gray-700 border-t border-[#e8ddd0] pt-4">
                  <span className="text-[#6b4c8a] font-bold mr-1">A.</span>{faq.answer}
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
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />関連ページ
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Link href="/ranking/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] mb-2 text-sm">着物買取おすすめランキング</h3>
              <p className="text-xs text-gray-600">買取大吉・ウリエルなどおすすめ5社を比較。</p>
            </Link>
            <Link href="/articles/photo-appraisal/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] mb-2 text-sm">写真査定のやり方ガイド</h3>
              <p className="text-xs text-gray-600">撮影のコツと査定精度を上げる方法を解説。</p>
            </Link>
            <Link href="/articles/bulk-appraisal/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] group-hover:text-[#5a3d75] mb-2 text-sm">一括査定おすすめ</h3>
              <p className="text-xs text-gray-600">複数業者の見積もりで最高額を狙う方法。</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 section-primary-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-xl md:text-2xl font-bold mb-4">まずはLINE査定で着物の価値をご確認ください</h2>
          <p className="text-sm md:text-base text-gray-600 mb-6 max-w-2xl mx-auto leading-relaxed">
            LINE査定の額は概算です。買取方法・対応エリア・手数料もあわせて比べてください。
          </p>
          <Link href="/ranking/" className="btn-cta text-base">おすすめ買取業者ランキングへ</Link>
        </div>
      </section>
      <ThemeArticles current="/articles/line-appraisal/" />
    </>
  );
}
