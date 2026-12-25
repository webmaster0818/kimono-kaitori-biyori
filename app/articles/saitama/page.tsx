import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

export const metadata: Metadata = {
  title: "【2026年最新】埼玉の着物買取おすすめ5選｜秩父銘仙を高く売る",
  description:
    "埼玉県で着物買取を依頼するならどこがおすすめ？秩父銘仙（伝統的工芸品）など埼玉が誇る織物の買取相場と、出張・持込・宅配に対応したおすすめ業者5選を比較。アンティーク銘仙の買取や証紙の重要性、高く売るコツも解説します。",
  alternates: {
    canonical: "https://kimonokaitori-biyori.com/articles/saitama/",
  },
  openGraph: { images: ["/og-default.png"],
    title: "【2026年最新】埼玉の着物買取おすすめ5選｜秩父銘仙を高く売る",
    description:
      "埼玉県で着物を高く売るためのおすすめ買取業者5選。秩父銘仙など地元織物・アンティーク着物の買取相場も解説。",
    url: "https://kimonokaitori-biyori.com/articles/saitama/",
    siteName: "着物の買取びより",
    type: "article",
    locale: "ja_JP",
  },
};

const faqs = [
  { question: "埼玉の秩父銘仙は高く売れますか？", answer: "はい、秩父銘仙は国の伝統的工芸品で、特に状態が良く柄が魅力的なものはアンティーク着物として人気があり、思わぬ高値がつくことがあります。銘仙は証紙よりも柄や状態が重視される傾向があるため、シミや傷みがあっても諦めずに査定へ出すのがおすすめです。" },
  { question: "アンティークの銘仙やシミのある着物も買取対象ですか？", answer: "はい、アンティーク銘仙は柄に価値があるため、多少のシミや傷みがあっても買取対象になります。大正ロマン・昭和レトロの大胆な柄は国内外のコレクターに人気で、状態が良ければ高評価です。判断に迷う着物もまとめて査定に出すと良いでしょう。" },
  { question: "埼玉県内で着物の出張買取は無料で来てもらえますか？", answer: "主要な着物買取業者であれば、さいたま市・川越市・秩父市・所沢市など県内全域で無料の出張買取に対応しています。買取大吉やウリエルは出張費・査定料・キャンセル料すべて無料で、自宅にいながら査定を受けられます。東京に近く対応も手厚いエリアです。" },
  { question: "埼玉で大量の着物をまとめて売れますか？", answer: "はい、出張買取を利用すれば点数制限なく大量の着物をまとめて売却できます。箪笥に眠っている着物・帯・和装小物をまとめて査定してもらうことで、1点ずつでは値がつきにくい品もまとめ買取で評価されるケースがあります。遺品整理や生前整理でまとまった量がある場合は、事前に点数を伝えておくとスムーズです。" },
  { question: "埼玉の着物買取で注意すべき点はありますか？", answer: "突然訪問してきて着物や貴金属の買取を持ちかける「押し買い」には注意してください。信頼できる業者が自ら飛び込み営業をすることはありません。古物商許可を持ち、口コミや実績が確認できる業者を選び、必ず複数社で相見積もりを取ってください。出張買取は契約日を含め8日間のクーリングオフ対象です。" },
];

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  image: "https://kimonokaitori-biyori.com/og-image.png",
  headline: "埼玉の着物買取おすすめ5選｜秩父銘仙を高く売る",
  description:
    "埼玉県で着物を高く売るためのおすすめ買取業者5選。秩父銘仙など地元織物・アンティーク着物の買取相場も解説。",
  datePublished: "2026-06-03",
  dateModified: "2026-06-03",
  author: { "@type": "Organization", name: "着物の買取びより 編集部", url: "https://kimonokaitori-biyori.com/author/" },
  publisher: {
    "@type": "Organization",
    name: "着物の買取びより",
    url: "https://kimonokaitori-biyori.com",
    logo: { "@type": "ImageObject", url: "https://kimonokaitori-biyori.com/logo.png" },
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://kimonokaitori-biyori.com/articles/saitama/",
  },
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
    { "@type": "ListItem", position: 2, name: "お役立ち情報", item: "https://kimonokaitori-biyori.com/articles/" },
    { "@type": "ListItem", position: 3, name: "埼玉の着物買取", item: "https://kimonokaitori-biyori.com/articles/saitama/" },
  ],
};

const orimono = [
  { name: "秩父銘仙（ちちぶめいせん）", note: "ほぐし捺染と玉虫効果が特徴の国の伝統的工芸品。大正ロマン・昭和レトロの柄が人気。" },
  { name: "アンティーク銘仙", note: "状態の良い大正〜昭和の銘仙はコレクター需要が高く、思わぬ高値がつくことも。" },
  { name: "正絹の訪問着・付下げ", note: "都市部に近く上質な着物も多い。証紙付き・作家物は高評価。" },
  { name: "帯・和装小物", note: "名古屋帯・袋帯や帯締め・帯揚げもまとめて査定対象。" },
];

export default function SaitamaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "お役立ち情報", href: "/articles/" }, { label: "埼玉の着物買取" }]} />

      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-12 rounded-2xl p-6 md:p-10 border border-[#e8ddd0]" style={{ backgroundImage: "linear-gradient(135deg, rgba(248,243,250,0.45), rgba(252,248,242,0.40)), url('/images/heroes/saitama.jpg')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block bg-[#c9a76c] text-white text-xs font-bold px-3 py-1 rounded-full">
              地域別ガイド
            </span>
            <time dateTime="2026-06-03" className="text-xs text-gray-500">2026年6月3日</time>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            埼玉の着物買取おすすめ<span className="text-[#6b4c8a]">5選</span>
            <br className="md:hidden" />
            秩父銘仙を高く売る
          </h1>
          <p className="text-gray-600 leading-relaxed">
            埼玉は、大正から昭和にかけて一世を風靡した「秩父銘仙」の産地として知られる着物の名産地です。表裏で色合いが変わる玉虫効果が美しい秩父銘仙は伝統的工芸品に指定され、近年はアンティーク着物としても人気が高まっています。とくにアンティーク需要のある銘仙は柄や状態で評価が大きく動くため、産地織物に詳しい専門業者での査定が有利です。この記事では、埼玉県内で着物を高く売るためのおすすめ業者5選と買取相場・高く売るコツを解説します。
          </p>
        </header>

        <div className="max-w-4xl mx-auto px-4 mt-4 mb-12">
          <div className="bg-[#faf7f3] border-l-4 border-[#6b4c8a] p-4 rounded-r-lg text-sm text-gray-700">
            <p className="font-bold text-gray-900 mb-1">この記事の結論</p>
            <p>埼玉で着物を高く売るなら、秩父銘仙やアンティーク着物に強い専門業者へ出張買取を依頼するのが最善です。状態や柄の魅力で評価が変わるため、シミがあっても諦めず、必ず2〜3社で相見積もりを取ることが重要です。</p>
          </div>
        </div>

        <nav className="bg-[#faf8f5] border border-[#e8ddd0] rounded-lg p-6 mb-12">
          <h2 className="text-lg font-bold text-gray-900 mb-4">目次</h2>
          <ol className="space-y-2 text-sm text-[#6b4c8a]">
            <li><a href="#orimono" className="hover:underline">1. 埼玉が誇る着物・織物と買取のポイント</a></li>
            <li><a href="#osusume" className="hover:underline">2. 埼玉の着物買取おすすめ業者5選</a></li>
            <li><a href="#houhou" className="hover:underline">3. 出張・持込・宅配の選び方</a></li>
            <li><a href="#kotsu" className="hover:underline">4. 埼玉で着物を高く売る3つのコツ</a></li>
            <li><a href="#faq" className="hover:underline">5. よくある質問（FAQ）</a></li>
          </ol>
        </nav>

        <section id="orimono" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            <span className="text-[#c9a76c]">1.</span> 埼玉が誇る着物・織物と買取のポイント
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-6">埼玉県秩父地方は養蚕が盛んで、「秩父銘仙」は国の伝統的工芸品に指定されています。ほぐし捺染による大胆でモダンな柄と、見る角度で色が変わる玉虫効果が特徴で、近年はアンティーク・レトロ着物として国内外で人気が高まっています。状態と柄の魅力が査定額を左右します。</p>
          <div className="space-y-3 mb-6">
            {orimono.map((o) => (
              <div key={o.name} className="border border-[#e8ddd0] rounded-lg p-4">
                <h3 className="font-bold text-gray-900 text-sm mb-1">{o.name}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{o.note}</p>
              </div>
            ))}
          </div>
          <div className="bg-[#faf8f5] border border-[#e8ddd0] rounded-lg p-6">
            <p className="text-[#6b4c8a] font-bold text-sm mb-2">産地物は「証紙」で価値が決まる</p>
            <p className="text-sm text-gray-700 leading-relaxed">秩父銘仙は証紙が残っていればプラス評価ですが、銘仙はアンティークとして柄や状態が重視される側面も大きい織物です。証紙・たとう紙の証明書があれば添えつつ、状態の良いものは柄が映えるよう査定へ出してください。</p>
          </div>
          <div className="mt-6 bg-[#faf7f3] border border-[#e8ddd0] rounded-lg p-6">
            <p className="text-[#6b4c8a] font-bold text-sm mb-2">埼玉ゆかりの織物と実売データ</p>
            <p className="text-sm text-gray-700 leading-relaxed">
              埼玉ゆかりの秩父銘仙について、当サイトが公開オークション（Yahoo!オークション落札相場・180日集計・2026年7月取得）で集計した実売データでは、「秩父銘仙」と明記された品の平均落札価格は約4,756円（14件・最高22,550円）、他産地を含む銘仙（全般）は平均約3,096円（1,750件・最高78,000円）でした。産地名入りの出品は件数が少なく平均が動きやすい点にご注意ください。また実売価格は個人間取引の落札額であり、買取業者の査定額とは異なります（一般に買取価格は実売より低くなります）。数値の内訳と出典は<Link href="/articles/chichibu-meisen/" className="text-[#6b4c8a] underline">秩父銘仙の買取相場</Link>を、実売データの集め方・一覧は<Link href="/articles/souba-method/" className="text-[#6b4c8a] underline">実売データの調査方法</Link>をご覧ください。
            </p>
          </div>
        </section>

        <section id="osusume" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            <span className="text-[#c9a76c]">2.</span> 埼玉の着物買取おすすめ業者5選
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-6">
            埼玉県内の着物買取は、産地織物の知識が豊富な全国対応の専門業者を選ぶのがポイントです。
            詳しい比較は<Link href="/ranking/" className="text-[#6b4c8a] underline">着物買取おすすめランキング</Link>もご覧ください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-[#e8ddd0] rounded-lg">
              <thead>
                <tr className="bg-[#faf8f5] text-gray-900">
                  <th className="p-3 text-left border-b border-[#e8ddd0]">業者</th>
                  <th className="p-3 text-left border-b border-[#e8ddd0]">特徴</th>
                  <th className="p-3 text-left border-b border-[#e8ddd0]">対応</th>
                </tr>
              </thead>
              <tbody className="text-gray-600">
                <tr><td className="p-3 border-b border-[#e8ddd0] font-medium">買取大吉</td><td className="p-3 border-b border-[#e8ddd0]">全国展開で実績豊富。持込・出張の両対応。</td><td className="p-3 border-b border-[#e8ddd0]">出張・持込（宅配買取は非対応）</td></tr>
                <tr><td className="p-3 border-b border-[#e8ddd0] font-medium">ウリエル</td><td className="p-3 border-b border-[#e8ddd0]">出張買取・催事買取に対応（店頭は川崎の1店舗）。</td><td className="p-3 border-b border-[#e8ddd0]">出張・催事</td></tr>
                <tr><td className="p-3 border-b border-[#e8ddd0] font-medium">RECLO</td><td className="p-3 border-b border-[#e8ddd0]">ブランド品（バッグ・衣料・時計・ジュエリー）が中心。着物の受付は公式サイトで確認できません（2026年7月確認。2026年12月10日時点は買取サイトがメンテナンス中）。</td><td className="p-3 border-b border-[#e8ddd0]">宅配（着物の取扱は要確認）</td></tr>
                <tr><td className="p-3 border-b border-[#e8ddd0] font-medium">ティファナ</td><td className="p-3 border-b border-[#e8ddd0]">幅広い品目を扱い、まとめ売りに対応。</td><td className="p-3 border-b border-[#e8ddd0]">出張・持込（宅配は申込みを受付中・着物の可否は要確認）</td></tr>
                <tr><td className="p-3 font-medium">ヒカカク！</td><td className="p-3">一括査定で複数社をまとめて比較できる。</td><td className="p-3">一括査定</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="houhou" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            <span className="text-[#c9a76c]">3.</span> 出張・持込・宅配の選び方
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="border border-[#e8ddd0] rounded-lg p-4">
              <h3 className="font-bold text-gray-900 text-sm mb-2">出張買取</h3>
              <p className="text-sm text-gray-600 leading-relaxed">点数が多い方に最適。埼玉県内は無料対応が一般的で、自宅で査定を受けられます。</p>
            </div>
            <div className="border border-[#e8ddd0] rounded-lg p-4">
              <h3 className="font-bold text-gray-900 text-sm mb-2">持込買取</h3>
              <p className="text-sm text-gray-600 leading-relaxed">その場で現金化したい方向け。主要都市の店舗で対応。少量なら手軽です。</p>
            </div>
            <div className="border border-[#e8ddd0] rounded-lg p-4">
              <h3 className="font-bold text-gray-900 text-sm mb-2">宅配買取</h3>
              <p className="text-sm text-gray-600 leading-relaxed">自分のペースで送れる。梱包キット無料の業者も。遠方でも利用しやすい方法です。</p>
            </div>
          </div>
        </section>

        <section id="kotsu" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            <span className="text-[#c9a76c]">4.</span> 埼玉で着物を高く売る3つのコツ
          </h2>
          <ol className="space-y-3 text-sm text-gray-700">
            <li className="border border-[#e8ddd0] rounded-lg p-4"><span className="font-bold text-[#6b4c8a]">① 証紙・証明書を必ず添える</span><br />秩父銘仙は柄の魅力と状態が査定の決め手。証紙があれば添え、シミがあっても諦めず査定に出してください。</li>
            <li className="border border-[#e8ddd0] rounded-lg p-4"><span className="font-bold text-[#6b4c8a]">② 2〜3社で相見積もりを取る</span><br />産地物に強い業者を含めて比較。<Link href="/articles/sell-high-tips/" className="text-[#6b4c8a] underline">高く売るコツ</Link>も参考に。</li>
            <li className="border border-[#e8ddd0] rounded-lg p-4"><span className="font-bold text-[#6b4c8a]">③ 早めに・まとめて売る</span><br />着物は時間とともに劣化します。帯・小物もセットで出すと評価が上がります。</li>
          </ol>
        </section>

        <section id="local-support" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            埼玉県で着物買取のトラブルにあったら（公的な相談先）
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            訪問買取（訪問購入）は特定商取引法の規制対象で、契約書面を受け取った日を含む8日間はクーリング・オフ（無条件解約）ができ、その期間中は着物や貴金属などの品物の引き渡しを拒むこともできます。強引な勧誘や査定額への不安など、業者とのトラブルで困ったときは、埼玉県が運営する
            <a href="https://www.pref.saitama.lg.jp/soshiki/b0304/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">埼玉県消費生活支援センター</a>
            （消費生活相談）に相談できます。また、全国共通の消費者ホットライン「<span className="font-bold">188</span>（いやや）」に局番なしでかけると、最寄りの消費生活相談窓口を案内してもらえます。※2026年7月に公式サイトで確認
          </p>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            電話相談は<span className="font-bold">048-261-0999</span>（埼玉県消費生活支援センター・相談専用／川口市上青木3-12-18 SKIPシティA1街区2階）へ。※電話番号も2026年7月に公式サイトで確認
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            契約前の不安がある場合は、当サイトの<Link href="/articles/trouble-prevention/" className="text-[#6b4c8a] underline">着物買取のトラブル回避ガイド</Link>もあわせてご覧ください。
          </p>
        </section>

        <section id="faq" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            <span className="text-[#c9a76c]">5.</span> よくある質問（FAQ）
          </h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.question} className="group border border-[#e8ddd0] rounded-lg overflow-hidden">
                <summary className="flex items-center justify-between cursor-pointer px-5 py-4 bg-[#faf8f5] hover:bg-[#f5f0eb] transition-colors">
                  <span className="font-medium text-gray-900 text-sm pr-4">Q. {f.question}</span>
                  <span className="text-[#6b4c8a] group-open:rotate-180 transition-transform text-lg shrink-0">&#9662;</span>
                </summary>
                <div className="px-5 py-4 text-sm text-gray-600 leading-relaxed">A. {f.answer}</div>
              </details>
            ))}
          </div>
        </section>

        <div className="text-center bg-gradient-to-r from-[#6b4c8a] to-[#8b6aaa] rounded-lg p-8 mb-12">
          <h3 className="text-white text-xl font-bold mb-3">埼玉の着物、まずは無料査定で価値を確認</h3>
          <p className="text-purple-100 text-sm mb-6 leading-relaxed">
            秩父銘仙やアンティーク着物は、専門業者の目で正しく評価されます。<br />
            信頼できる着物買取業者をランキングで比較してみてください。
          </p>
          <Link href="/ranking/" className="inline-block bg-[#c9a76c] text-white font-bold px-8 py-4 rounded-lg hover:bg-[#b8965b] transition-colors">
            おすすめ着物買取業者ランキングを見る
          </Link>
        </div>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">同じ関東の着物買取ガイド</h2>
          <p className="text-sm text-gray-600 mb-4">近隣エリアでお探しの方はこちらもご覧ください。地方ごとに地元の織物と買取のポイントをまとめています。</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <Link href="/articles/ibaraki/" className="block bg-white border border-[#e8ddd0] rounded-lg p-4 hover:bg-[#faf8f5] transition-colors group">
              <p className="text-sm font-bold text-gray-900 group-hover:text-[#6b4c8a] transition-colors">茨城の着物買取</p>
              <p className="text-xs text-gray-500 mt-1">茨城県内の着物買取おすすめ業者と地元の織物を解説</p>
            </Link>
            <Link href="/articles/tochigi/" className="block bg-white border border-[#e8ddd0] rounded-lg p-4 hover:bg-[#faf8f5] transition-colors group">
              <p className="text-sm font-bold text-gray-900 group-hover:text-[#6b4c8a] transition-colors">栃木の着物買取</p>
              <p className="text-xs text-gray-500 mt-1">栃木県内の着物買取おすすめ業者と地元の織物を解説</p>
            </Link>
            <Link href="/articles/gunma/" className="block bg-white border border-[#e8ddd0] rounded-lg p-4 hover:bg-[#faf8f5] transition-colors group">
              <p className="text-sm font-bold text-gray-900 group-hover:text-[#6b4c8a] transition-colors">群馬の着物買取</p>
              <p className="text-xs text-gray-500 mt-1">群馬県内の着物買取おすすめ業者と地元の織物を解説</p>
            </Link>
            <Link href="/articles/chiba/" className="block bg-white border border-[#e8ddd0] rounded-lg p-4 hover:bg-[#faf8f5] transition-colors group">
              <p className="text-sm font-bold text-gray-900 group-hover:text-[#6b4c8a] transition-colors">千葉の着物買取</p>
              <p className="text-xs text-gray-500 mt-1">千葉県内の着物買取おすすめ業者と地元の織物を解説</p>
            </Link>
            <Link href="/articles/tokyo/" className="block bg-white border border-[#e8ddd0] rounded-lg p-4 hover:bg-[#faf8f5] transition-colors group">
              <p className="text-sm font-bold text-gray-900 group-hover:text-[#6b4c8a] transition-colors">東京の着物買取</p>
              <p className="text-xs text-gray-500 mt-1">東京内の着物買取おすすめ業者と地元の織物を解説</p>
            </Link>
            <Link href="/articles/yokohama/" className="block bg-white border border-[#e8ddd0] rounded-lg p-4 hover:bg-[#faf8f5] transition-colors group">
              <p className="text-sm font-bold text-gray-900 group-hover:text-[#6b4c8a] transition-colors">神奈川の着物買取</p>
              <p className="text-xs text-gray-500 mt-1">神奈川県内の着物買取おすすめ業者と地元の織物を解説</p>
            </Link>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">埼玉を代表する織物の買取相場</h2>
          <p className="text-sm text-gray-600 mb-4">埼玉が誇る産地織物については、専門の解説ページで買取相場や見極めのポイントをまとめています。</p>
          <div className="grid sm:grid-cols-2 gap-3">
            <Link href="/articles/chichibu-meisen/" className="block bg-white border border-[#e8ddd0] rounded-lg p-5 hover:bg-[#faf8f5] transition-colors group">
              <span className="text-xs text-[#6b4c8a] font-medium">産地・織物</span>
              <p className="text-sm font-bold text-gray-900 mt-1 group-hover:text-[#6b4c8a] transition-colors">秩父銘仙の買取相場</p>
              <p className="text-xs text-gray-500 mt-1">国の伝統的工芸品。ほぐし捺染の鮮やかな絹織物の見極めと相場を解説</p>
            </Link>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">関連ページ</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <Link href="/articles/tsumugi-types/" className="block bg-white border border-[#e8ddd0] rounded-lg p-5 hover:bg-[#faf8f5] transition-colors group">
              <span className="text-xs text-[#6b4c8a] font-medium">産地・種類</span>
              <p className="text-sm font-bold text-gray-900 mt-1 group-hover:text-[#6b4c8a] transition-colors">紬の種類と買取相場</p>
            </Link>
            <Link href="/articles/certificate-guide/" className="block bg-white border border-[#e8ddd0] rounded-lg p-5 hover:bg-[#faf8f5] transition-colors group">
              <span className="text-xs text-[#c9a76c] font-medium">お役立ち情報</span>
              <p className="text-sm font-bold text-gray-900 mt-1 group-hover:text-[#6b4c8a] transition-colors">証紙・証明書の重要性</p>
            </Link>
            <Link href="/articles/sell-high-tips/" className="block bg-white border border-[#e8ddd0] rounded-lg p-5 hover:bg-[#faf8f5] transition-colors group">
              <span className="text-xs text-[#e8a0b6] font-medium">お役立ち情報</span>
              <p className="text-sm font-bold text-gray-900 mt-1 group-hover:text-[#6b4c8a] transition-colors">着物を高く売る7つのコツ</p>
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}
