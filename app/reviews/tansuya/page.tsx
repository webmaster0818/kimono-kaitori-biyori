import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SoubaNote from "../../components/SoubaNote";
import GoogleReviewNote from "../../components/GoogleReviewNote";

const TITLE = "たんす屋の着物買取｜宅配・持ち込みの条件と口コミの掲載状況";
const DESC =
  "リユース着物専門のたんす屋の買取を、公式サイトの記載で確認しました。宅配買取は絹の着物・帯10点以上、ウールと喪の着付け関連は対象外、支払いは振込のみ。Googleクチコミの評価・件数も確認日つきで掲載します。";
const URL = "https://kimonokaitori-biyori.com/reviews/tansuya/";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: {
    images: ["/og-default.png"],
    title: TITLE,
    description: DESC,
    url: URL,
    siteName: "着物の買取びより",
    type: "article",
    locale: "ja_JP",
  },
};

const faqs: { question: string; answer: string }[] = [
  {
    question: "たんす屋の宅配買取は1点から送れますか？",
    answer:
      "送れません。公式サイトは「宅配買取は絹の着物・帯10点以上から承ります（着物1点、帯1点と数えます）」と案内しています（2026年12月8日確認）。",
  },
  {
    question: "たんす屋の宅配買取に送料はかかりますか？",
    answer:
      "佐川急便の着払いで送る場合、発送の送料と振込手数料はたんす屋が負担し、査定も無料です。買取が成立せず返却してもらう場合の送料は利用者の負担です（2026年12月8日確認）。",
  },
  {
    question: "ウールの着物や喪服も買い取ってもらえますか？",
    answer:
      "公式サイトは「ウール素材の着物・帯、黒喪服・色喪服を含む、喪の着付け関連一式は査定対象外」としています（2026年12月8日確認）。",
  },
  {
    question: "買取金額は現金で受け取れますか？",
    answer:
      "受け取れません。公式サイトは支払い方法を銀行口座への振込のみとし、現金での受け渡しには対応していないと案内しています（2026年12月8日確認）。",
  },
];

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  image: "https://kimonokaitori-biyori.com/og-image.png",
  headline: TITLE,
  description: DESC,
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  author: { "@type": "Organization", name: "着物の買取びより 編集部", url: "https://kimonokaitori-biyori.com/author/" },
  publisher: { "@type": "Organization", name: "着物の買取びより", url: "https://kimonokaitori-biyori.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": URL },
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://kimonokaitori-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "業者レビュー", item: "https://kimonokaitori-biyori.com/reviews/" },
    { "@type": "ListItem", position: 3, name: "たんす屋", item: URL },
  ],
};

const SRC_MAIN = "https://tansuya.jp/kimono-kaitori/";
const SRC_DELIVERY = "https://tansuya.jp/kimono-kaitori/delivery-purchase/";

const linkCls = "text-[#6b4c8a] underline";
const thCls = "px-3 py-2 text-left font-semibold";
const tdCls = "px-3 py-2 text-gray-700 align-top";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "業者レビュー", href: "/reviews/" }, { label: "たんす屋" }]} />

      <section className="py-12 md:py-16 section-primary-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-4">
            <span className="text-gradient">たんす屋の着物買取</span>
            <span className="block mt-2 text-lg md:text-2xl text-gray-700">宅配・持ち込みの条件と口コミの掲載状況</span>
          </h1>
          <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            リユース着物専門のたんす屋が案内している買取の条件を、公式サイトの記載で確認しました。申し込む前に、点数の条件と対象外の品物を確かめておくと空振りを避けられます。
          </p>
          <p className="mt-3 text-xs text-gray-500">最終更新：2026年12月8日</p>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="card">
            <h2 className="text-lg font-bold text-[#6b4c8a] mb-4">この記事の目次</h2>
            <nav>
              <ol className="space-y-2 text-sm">
                <li><a href="#overview" className="text-[#6b4c8a] hover:underline">1. たんす屋の基本情報</a></li>
                <li><a href="#google-reviews" className="text-[#6b4c8a] hover:underline">2. たんす屋の口コミの掲載状況（Googleクチコミの実査）</a></li>
                <li><a href="#methods" className="text-[#6b4c8a] hover:underline">3. 買取の申し込み方法</a></li>
                <li><a href="#delivery" className="text-[#6b4c8a] hover:underline">4. 宅配買取の条件</a></li>
                <li><a href="#exclusions" className="text-[#6b4c8a] hover:underline">5. 対象外の品物と注意点</a></li>
                <li><a href="#faq" className="text-[#6b4c8a] hover:underline">6. よくある質問</a></li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      <section id="overview" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />たんす屋の基本情報
          </h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse text-sm">
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white"><th className={`${thCls} bg-[#faf7f3] w-36`}>運営会社</th><td className={tdCls}>たんす屋株式会社</td></tr>
                <tr className="border-b border-[#e8ddd0] bg-white"><th className={`${thCls} bg-[#faf7f3]`}>古物商許可</th><td className={tdCls}>神奈川県公安委員会許可 第452530012212号</td></tr>
                <tr className="border-b border-[#e8ddd0] bg-white"><th className={`${thCls} bg-[#faf7f3]`}>買取の対象</th><td className={tdCls}>着物・帯・羽織・コート類・男物。小物（帯締・帯揚）、長襦袢、浴衣もまとめて買い取ると案内しています。着物・和装品以外の買取は断っています。</td></tr>
                <tr className="border-b border-[#e8ddd0] bg-white"><th className={`${thCls} bg-[#faf7f3]`}>支払い方法</th><td className={tdCls}>銀行口座への振込のみ。買取成約後、約1週間で振り込むと案内しています。</td></tr>
                <tr className="border-b border-[#e8ddd0] bg-white"><th className={`${thCls} bg-[#faf7f3]`}>店舗数</th><td className={tdCls}>買取ページに「系列店舗を含め全国に34店舗」と「東京を中心に約40の店舗」の2つの記載があり、数が一致していません。</td></tr>
                <tr className="border-b border-[#e8ddd0] bg-white"><th className={`${thCls} bg-[#faf7f3]`}>問い合わせ</th><td className={tdCls}>買取専用 0120-529-012（平日10:00〜17:00、12:00〜13:00を除く）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">
            公式サイトは、値段がつかない品物も無料で引き取ること、査定結果に納得できない場合は一部の品だけでも返却に応じることを案内しています。返却時の送料は利用者の負担です。
          </p>
          <p className="text-xs text-gray-500 leading-relaxed">
            出典：<a href={SRC_MAIN} target="_blank" rel="noopener noreferrer" className={linkCls}>たんす屋 着物の高価買取</a>／<a href={SRC_DELIVERY} target="_blank" rel="noopener noreferrer" className={linkCls}>たんす屋 宅配買取</a>（いずれも2026年12月8日確認）。記載は変わることがあります。ご利用前に、公式サイトにて最新情報をご確認ください。
          </p>
        </div>
      </section>

      <section id="google-reviews" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />たんす屋の口コミの掲載状況（Googleクチコミの実査）
          </h2>
          <GoogleReviewNote slug="tansuya" />
          <p className="text-xs text-gray-500 mt-4 leading-relaxed">
            公式サイトにも利用者の声が掲載されていますが、当サイトでは口コミの本文を転載していません。
          </p>
        </div>
      </section>

      <section id="methods" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />買取の申し込み方法
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">公式サイトのよくある質問は、査定を受ける方法を次の5つと案内しています。</p>
          <ol className="list-decimal pl-5 space-y-2 text-sm md:text-base text-gray-700 mb-4">
            <li>LINEクイック査定（写真による事前の簡易査定。最終金額は現物を見てから）</li>
            <li>MEGAたんす屋に持ち込む</li>
            <li>買取品の預かりができる店舗に持ち込む</li>
            <li>たんす屋買取センター（平塚物流センター）に宅配で送る</li>
            <li>たんす屋買取センター（平塚物流センター）に直接持ち込む（事前予約制）</li>
          </ol>
          <h3 className="font-bold text-[#6b4c8a] mb-2 mt-6 text-base">店頭での預かり</h3>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">
            店頭では預かりのみで、査定結果は後日電話で知らされます。公式サイトは、町田駅前店・吉祥寺駅前店・横浜ビブレ店・手仕事屋・宇都宮店・所沢店・大宮高島屋店・名古屋栄三越店では店頭での預かりを行っていないと案内しています。
          </p>
          <h3 className="font-bold text-[#6b4c8a] mb-2 mt-6 text-base">査定にかかる期間</h3>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">
            公式サイトには期間の記載が3か所あり、目安が一致していません。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse text-sm">
              <thead><tr className="bg-[#6b4c8a] text-white"><th className={thCls}>記載の場所</th><th className={thCls}>期間の記載</th></tr></thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className={tdCls}>買取ページのお知らせ</td><td className={tdCls}>査定完了から結果の連絡まで2週間ほど（店舗で預けた品物はさらに時間がかかる場合あり）</td></tr>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className={tdCls}>宅配買取ページ</td><td className={tdCls}>商品到着後、1週間〜10日程度で査定</td></tr>
                <tr className="border-b border-[#e8ddd0] bg-white"><td className={tdCls}>買取ページのよくある質問</td><td className={tdCls}>商品到着後2日〜6日くらい（本部への持ち込みは予約制で即日対応）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">
            急ぐ場合は、申し込む前に買取専用の電話番号で現在の目安を確かめるのが確実です。
          </p>
        </div>
      </section>

      <section id="delivery" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />宅配買取の条件
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-gray-700 mb-4">
            <li><strong>点数</strong>：絹の着物・帯10点以上から（着物1点、帯1点と数える）。</li>
            <li><strong>費用</strong>：佐川急便の着払いで送れば、発送の送料・振込手数料・査定は無料。買取が成立せず返却する場合の送料は利用者の負担。</li>
            <li><strong>事前連絡</strong>：不要。ただし10箱以上は事前に連絡。沖縄・離島からは相談。</li>
            <li><strong>同封するもの</strong>：買取申込書、本人確認書類のコピー（運転免許証など）。</li>
            <li><strong>梱包</strong>：たとう紙から出してビニール袋に入れ、段ボールで送る。プラスチック・木製・金属製のケースでは受け付けない。</li>
            <li><strong>本人確認</strong>：買取額が1万円以上の場合は、後日郵送での本人確認が必要。</li>
            <li><strong>年齢</strong>：18歳未満からは買い取らない。</li>
          </ul>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">
            1〜9点だけ手放したい場合は宅配買取の条件に届きません。点数の条件がほかの業者でどう違うかは<Link href="/articles/recycle-shop/" className={linkCls}>リサイクルショップでの着物買取</Link>で比べています。
          </p>
          <p className="text-xs text-gray-500 leading-relaxed">
            出典：<a href={SRC_DELIVERY} target="_blank" rel="noopener noreferrer" className={linkCls}>たんす屋 宅配買取</a>（2026年12月8日確認）
          </p>
        </div>
      </section>

      <section id="exclusions" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />対象外の品物と注意点
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-gray-700 mb-4">
            <li><strong>ウール素材の着物・帯</strong>は査定の対象外です。</li>
            <li><strong>喪の着付け関連一式</strong>（黒喪服・色喪服を含む）は査定の対象外です。喪服を扱う業者は<Link href="/articles/mofuku/" className={linkCls}>喪服の買取</Link>にまとめています。</li>
            <li><strong>着物・和装品以外</strong>（貴金属・ブランド品など）は買い取りません。</li>
            <li><strong>連絡が取れない場合</strong>：預かり後、連絡に返事がない、または連絡先が分からず6か月以上たった場合は、たんす屋で処分すると案内しています。申込書の電話番号は正確に書いておく必要があります。</li>
          </ul>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">
            たんす屋の店舗で売られている品物の価格は、買取価格ではありません。着物の種類ごとに公開オークションで取引された価格の水準は<Link href="/articles/kimono-market-price/" className={linkCls}>種類別の落札データ</Link>に掲載しています（落札価格も買取店の査定額とは異なります）。
          </p>
        </div>
      </section>

      <section id="faq" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6">よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details key={index} className="bg-white border border-[#e8ddd0] rounded-xl overflow-hidden">
                <summary className="px-5 py-4 cursor-pointer font-semibold text-sm md:text-base">Q. {faq.question}</summary>
                <div className="px-5 pb-4 text-sm leading-relaxed text-gray-700 border-t border-[#e8ddd0] pt-4">A. {faq.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6">関連ページ</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Link href="/reviews/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">着物買取業者のレビュー一覧</h3>
              <p className="text-xs text-gray-600">各社のGoogleクチコミの実査と公式情報を比べます。</p>
            </Link>
            <Link href="/articles/recycle-shop/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">リサイクルショップでの着物買取</h3>
              <p className="text-xs text-gray-600">4社の公式条件を比較します。</p>
            </Link>
            <Link href="/articles/yukata/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">浴衣の買取</h3>
              <p className="text-xs text-gray-600">浴衣を扱う業者の公式の記載を確認します。</p>
            </Link>
          </div>
        </div>
      </section>

      <SoubaNote />
    </>
  );
}
