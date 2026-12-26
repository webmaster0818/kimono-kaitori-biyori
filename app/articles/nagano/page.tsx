import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

export const metadata: Metadata = {
  title: "【2026年最新】長野の着物買取おすすめ5選｜信州紬・上田紬を高く売る",
  description:
    "長野県で着物買取を依頼するならどこがおすすめ？信州紬（上田紬・松本紬・飯田紬・伊那紬）・天蚕（山繭）紬など長野が誇る織物の買取相場と、出張・持込・宅配に対応したおすすめ業者5選を比較。証紙の重要性や高く売るコツも解説します。",
  alternates: {
    canonical: "https://kimonokaitori-biyori.com/articles/nagano/",
  },
  openGraph: { images: ["/og-default.png"],
    title: "【2026年最新】長野の着物買取おすすめ5選｜信州紬・上田紬を高く売る",
    description:
      "長野県で着物を高く売るためのおすすめ買取業者5選。信州紬・上田紬・天蚕紬など地元織物の買取相場も解説。",
    url: "https://kimonokaitori-biyori.com/articles/nagano/",
    siteName: "着物の買取びより",
    type: "article",
    locale: "ja_JP",
  },
};

const faqs = [
  { question: "長野の信州紬や上田紬は高く売れますか？", answer: "はい、信州紬（上田紬・飯田紬・伊那紬など）は国の伝統的工芸品で、状態と証紙が揃っていれば高価買取が期待できます。特に丈夫で味わい深い上田紬や、希少な天蚕紬は評価が高くなります。証紙がないと正絹であっても査定額が下がるため、購入時の証紙は必ず一緒に査定へ出してください。" },
  { question: "天蚕（山繭）紬は買取対象ですか？", answer: "はい、天蚕（ヤママユ）の糸を用いた天蚕紬は、生産量が極めて少ない希少な織物で、高額買取が期待できる買取対象です。独特の緑がかった光沢に価値があり、証紙・証明書があれば必ず添えて査定に出してください。" },
  { question: "長野県内で着物の出張買取は無料で来てもらえますか？", answer: "主要な着物買取業者であれば、長野市・松本市・上田市・飯田市など県内全域で無料の出張買取に対応しています。買取大吉は出張費・査定料・キャンセル料すべて無料で、自宅にいながら査定を受けられます。山間部でも対応可能なことが多いので、まずは電話や公式サイトで対応エリアを確認するとスムーズです。" },
  { question: "長野で大量の着物をまとめて売れますか？", answer: "はい、出張買取を利用すれば点数制限なく大量の着物をまとめて売却できます。蔵や箪笥に眠っている着物・帯・和装小物をまとめて査定してもらうことで、1点ずつでは値がつきにくい品もまとめ買取で評価されるケースがあります。遺品整理や生前整理でまとまった量がある場合は、事前に点数を伝えておくと当日の査定がスムーズです。" },
  { question: "長野の着物買取で注意すべき点はありますか？", answer: "突然訪問してきて着物や貴金属の買取を持ちかける「押し買い」には注意してください。信頼できる業者が自ら飛び込み営業をすることはありません。古物商許可を持ち、口コミや実績が確認できる業者を選び、必ず複数社で相見積もりを取ってください。出張買取は契約日を含め8日間のクーリングオフ対象です。" },
];

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  image: "https://kimonokaitori-biyori.com/og-image.png",
  headline: "長野の着物買取おすすめ5選｜信州紬・上田紬を高く売る",
  description:
    "長野県で着物を高く売るためのおすすめ買取業者5選。信州紬・上田紬・天蚕紬など地元織物の買取相場も解説。",
  datePublished: "2026-06-02",
  dateModified: "2026-06-02",
  author: { "@type": "Organization", name: "着物の買取びより 編集部", url: "https://kimonokaitori-biyori.com/author/" },
  publisher: {
    "@type": "Organization",
    name: "着物の買取びより",
    url: "https://kimonokaitori-biyori.com",
    logo: { "@type": "ImageObject", url: "https://kimonokaitori-biyori.com/logo.png" },
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://kimonokaitori-biyori.com/articles/nagano/",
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
    { "@type": "ListItem", position: 3, name: "長野の着物買取", item: "https://kimonokaitori-biyori.com/articles/nagano/" },
  ],
};

const orimono = [
  { name: "信州紬（しんしゅうつむぎ）", note: "上田・松本・飯田・伊那などの紬の総称で国の伝統的工芸品。草木染の上質品は高評価。" },
  { name: "上田紬（うえだつむぎ）", note: "江戸時代から続く丈夫な絹紬。縞・格子柄が特徴で証紙付きは安定した人気。" },
  { name: "天蚕（山繭）紬", note: "天然のヤママユから採れる緑がかった希少な糸を用いた紬。生産量が極めて少なく高額になりやすい。" },
  { name: "飯田紬・伊那紬", note: "南信州の紬。落ち着いた色合いと風合いで、証紙付き・作家物は評価が高い。" },
];

export default function NaganoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "お役立ち情報", href: "/articles/" }, { label: "長野の着物買取" }]} />

      <article className="max-w-4xl mx-auto px-4 pb-16">
        <header className="mb-12 rounded-2xl p-6 md:p-10 border border-[#e8ddd0]" style={{ backgroundImage: "linear-gradient(135deg, rgba(248,243,250,0.45), rgba(252,248,242,0.40)), url('/images/heroes/nagano.jpg')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block bg-[#c9a76c] text-white text-xs font-bold px-3 py-1 rounded-full">
              地域別ガイド
            </span>
            <time dateTime="2026-06-02" className="text-xs text-gray-500">2026年6月2日</time>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            長野の着物買取おすすめ<span className="text-[#6b4c8a]">5選</span>
            <br className="md:hidden" />
            信州紬・上田紬を高く売る
          </h1>
          <p className="text-gray-600 leading-relaxed">
            長野は、国の伝統的工芸品「信州紬」をはじめ、上田紬・飯田紬・伊那紬・天蚕（山繭）紬など、養蚕王国として育まれた多彩な紬織物の産地です。この記事では、長野県内で着物を高く売るためのおすすめ買取業者5選と、地元織物の買取相場・高く売るコツを、地域の特性を踏まえて解説します。なお、希少な天蚕紬そのものの価値や証紙の見方は<Link href="/articles/tensan-tsumugi/" className="text-[#6b4c8a] underline font-medium">天蚕紬の買取相場</Link>で詳しく解説しています。
          </p>
        </header>

        <div className="max-w-4xl mx-auto px-4 mt-4 mb-12">
          <div className="bg-[#faf7f3] border-l-4 border-[#6b4c8a] p-4 rounded-r-lg text-sm text-gray-700">
            <p className="font-bold text-gray-900 mb-1">この記事の結論</p>
            <p>長野で着物を高く売るなら、信州紬（上田紬・飯田紬・伊那紬など）や天蚕紬に詳しい専門業者へ、証紙を添えて出張買取を依頼するのが最善です。県内全域で無料出張に対応する業者が多く、必ず2〜3社で相見積もりを取ることで査定額が大きく変わります。</p>
          </div>
        </div>

        <nav className="bg-[#faf8f5] border border-[#e8ddd0] rounded-lg p-6 mb-12">
          <h2 className="text-lg font-bold text-gray-900 mb-4">目次</h2>
          <ol className="space-y-2 text-sm text-[#6b4c8a]">
            <li><a href="#orimono" className="hover:underline">1. 長野が誇る着物・織物と買取のポイント</a></li>
            <li><a href="#osusume" className="hover:underline">2. 長野の着物買取おすすめ業者5選</a></li>
            <li><a href="#houhou" className="hover:underline">3. 出張・持込・宅配の選び方</a></li>
            <li><a href="#kotsu" className="hover:underline">4. 長野で着物を高く売る3つのコツ</a></li>
            <li><a href="#local-support" className="hover:underline">5. 訪問購入のクーリング・オフと長野県の相談窓口</a></li>
            <li><a href="#faq" className="hover:underline">6. よくある質問（FAQ）</a></li>
          </ol>
        </nav>

        <section id="orimono" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            <span className="text-[#c9a76c]">1.</span> 長野が誇る着物・織物と買取のポイント
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-6">長野県は古くから養蚕と織物が盛んな土地で、上田・松本・飯田・伊那など各地で織られる紬を総称した「信州紬」は国の伝統的工芸品に指定されています。草木染の落ち着いた色合いと丈夫な織りが特徴で、買取市場でも安定した評価を得ています。</p>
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
            <p className="text-sm text-gray-700 leading-relaxed">上田紬・飯田紬・伊那紬などの信州紬は、産地組合の証紙や伝統的工芸品マークが付いているかどうかで査定額が大きく変わります。希少な天蚕（山繭）紬は特に証明書の有無が重要です。たとう紙の証明書も必ず一緒に査定へ出してください。</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            <Link href="/articles/ueda-tsumugi/" className="block bg-white border border-[#e8ddd0] rounded-lg p-5 hover:bg-[#faf8f5] transition-colors group">
              <span className="text-xs text-[#6b4c8a] font-medium">産地・種類</span>
              <p className="text-sm font-bold text-gray-900 mt-1 group-hover:text-[#6b4c8a] transition-colors">上田紬の買取相場（実売データ付き）</p>
              <p className="text-xs text-gray-500 mt-1">真田氏ゆかりの縞・格子柄の紬。「信州紬」として国の伝統的工芸品に含まれる位置づけと落札実績を解説</p>
            </Link>
            <Link href="/articles/tensan-tsumugi/" className="block bg-white border border-[#e8ddd0] rounded-lg p-5 hover:bg-[#faf8f5] transition-colors group">
              <span className="text-xs text-[#6b4c8a] font-medium">産地・種類</span>
              <p className="text-sm font-bold text-gray-900 mt-1 group-hover:text-[#6b4c8a] transition-colors">天蚕紬の買取相場（実売データ付き）</p>
              <p className="text-xs text-gray-500 mt-1">天蚕（山繭）の希少な糸を用いた紬。証紙・証明書の見方と落札実績を解説</p>
            </Link>
          </div>
          <p className="text-sm text-gray-600 mt-4">
            各ページの落札実績の集め方・出典は<Link href="/articles/souba-method/" className="text-[#6b4c8a] underline">実売データの調査方法・一覧</Link>で公開しています。
          </p>
        </section>

        <section id="osusume" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            <span className="text-[#c9a76c]">2.</span> 長野の着物買取おすすめ業者5選
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-6">
            長野県内の着物買取は、産地織物の知識が豊富な全国対応の専門業者を選ぶのがポイントです。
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
                <tr><td className="p-3 border-b border-[#e8ddd0] font-medium">ウリエル</td><td className="p-3 border-b border-[#e8ddd0]">出張買取・催事買取の業者。公式の着物買取ページに記載の対応エリアは関東・中部・近畿・岡山の17都府県。</td><td className="p-3 border-b border-[#e8ddd0]">長野は対応エリア外</td></tr>
                <tr><td className="p-3 border-b border-[#e8ddd0] font-medium">RECLO</td><td className="p-3 border-b border-[#e8ddd0]">ブランド品（バッグ・衣料・時計・ジュエリー）が中心。着物の受付は公式サイトで確認できません（2026年7月確認。2026年12月10日時点は買取サイトがメンテナンス中）。</td><td className="p-3 border-b border-[#e8ddd0]">宅配（着物の取扱は要確認）</td></tr>
                <tr><td className="p-3 border-b border-[#e8ddd0] font-medium">ティファナ</td><td className="p-3 border-b border-[#e8ddd0]">幅広い品目を扱い、まとめ売りに対応。</td><td className="p-3 border-b border-[#e8ddd0]">出張・持込は東京都内中心・近郊（宅配は申込みを受付中・着物の可否は要確認）</td></tr>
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
              <p className="text-sm text-gray-600 leading-relaxed">点数が多い方に最適。長野県内は無料対応が一般的で、自宅で査定を受けられます。</p>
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
            <span className="text-[#c9a76c]">4.</span> 長野で着物を高く売る3つのコツ
          </h2>
          <ol className="space-y-3 text-sm text-gray-700">
            <li className="border border-[#e8ddd0] rounded-lg p-4"><span className="font-bold text-[#6b4c8a]">① 証紙・証明書を必ず添える</span><br />信州紬・上田紬は証紙の有無で査定額が大きく変わります。天蚕紬など希少品は証明書を必ず添えてください。</li>
            <li className="border border-[#e8ddd0] rounded-lg p-4"><span className="font-bold text-[#6b4c8a]">② 2〜3社で相見積もりを取る</span><br />産地物に強い業者を含めて比較。<Link href="/articles/sell-high-tips/" className="text-[#6b4c8a] underline">高く売るコツ</Link>も参考に。</li>
            <li className="border border-[#e8ddd0] rounded-lg p-4"><span className="font-bold text-[#6b4c8a]">③ 早めに・まとめて売る</span><br />着物は時間とともに劣化します。帯・小物もセットで出すと評価が上がります。</li>
          </ol>
        </section>

        <section id="local-support" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            <span className="text-[#c9a76c]">5.</span> 訪問購入のクーリング・オフと長野県の相談窓口
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            出張買取（訪問購入）は特定商取引法の規制対象で、契約書面を受け取った日を含めて8日間はクーリング・オフ（無条件解約）ができます。
            また、このクーリング・オフ期間中は、売却した着物の引き渡しを拒むこと（引渡しの拒絶）もできます。
          </p>
          <div className="border border-[#e8ddd0] rounded-lg p-5 mb-4">
            <p className="text-sm font-bold text-gray-900 mb-2">困ったときの相談窓口</p>
            <ul className="text-sm text-gray-700 leading-relaxed space-y-2">
              <li>
                <a href="https://www.nagano-shohi.net/madoguchi-matsumoto" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">長野県消費生活センター</a>
                …押し買い・訪問購入のトラブルなど、消費生活に関する相談を受け付けています。
              </li>
              <li>
                電話で相談する場合は<span className="font-bold">0263-40-3660</span>（長野県消費生活センター・松本市島立の県松本合同庁舎内）へ。
              </li>
              <li>
                消費者ホットライン<span className="font-bold">「188（いやや！）」</span>…最寄りの消費生活相談窓口を案内してもらえます。
              </li>
            </ul>
            <p className="text-xs text-gray-500 mt-3">※2026年7月に公式サイトで確認</p>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed">
            悪質な買取業者の手口や具体的な対処法は
            <Link href="/articles/trouble-prevention/" className="text-[#6b4c8a] underline">着物買取のトラブル防止ガイド</Link>
            で詳しく解説しています。
          </p>
        </section>

        <section id="faq" className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">
            <span className="text-[#c9a76c]">6.</span> よくある質問（FAQ）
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
          <h3 className="text-white text-xl font-bold mb-3">長野の着物、まずは無料査定で価値を確認</h3>
          <p className="text-purple-100 text-sm mb-6 leading-relaxed">
            信州紬・上田紬・天蚕紬など、長野の紬は専門業者の目で正しく評価されます。<br />
            信頼できる着物買取業者をランキングで比較してみてください。
          </p>
          <Link href="/ranking/" className="inline-block bg-[#c9a76c] text-white font-bold px-8 py-4 rounded-lg hover:bg-[#b8965b] transition-colors">
            おすすめ着物買取業者ランキングを見る
          </Link>
        </div>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#6b4c8a]">同じ中部の着物買取ガイド</h2>
          <p className="text-sm text-gray-600 mb-4">近隣エリアでお探しの方はこちらもご覧ください。地方ごとに地元の織物と買取のポイントをまとめています。</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <Link href="/articles/niigata/" className="block bg-white border border-[#e8ddd0] rounded-lg p-4 hover:bg-[#faf8f5] transition-colors group">
              <p className="text-sm font-bold text-gray-900 group-hover:text-[#6b4c8a] transition-colors">新潟の着物買取</p>
              <p className="text-xs text-gray-500 mt-1">新潟県内の着物買取おすすめ業者と地元の織物を解説</p>
            </Link>
            <Link href="/articles/toyama/" className="block bg-white border border-[#e8ddd0] rounded-lg p-4 hover:bg-[#faf8f5] transition-colors group">
              <p className="text-sm font-bold text-gray-900 group-hover:text-[#6b4c8a] transition-colors">富山の着物買取</p>
              <p className="text-xs text-gray-500 mt-1">富山県内の着物買取おすすめ業者と地元の織物を解説</p>
            </Link>
            <Link href="/articles/kanazawa/" className="block bg-white border border-[#e8ddd0] rounded-lg p-4 hover:bg-[#faf8f5] transition-colors group">
              <p className="text-sm font-bold text-gray-900 group-hover:text-[#6b4c8a] transition-colors">石川の着物買取</p>
              <p className="text-xs text-gray-500 mt-1">石川県内の着物買取おすすめ業者と地元の織物を解説</p>
            </Link>
            <Link href="/articles/fukui/" className="block bg-white border border-[#e8ddd0] rounded-lg p-4 hover:bg-[#faf8f5] transition-colors group">
              <p className="text-sm font-bold text-gray-900 group-hover:text-[#6b4c8a] transition-colors">福井の着物買取</p>
              <p className="text-xs text-gray-500 mt-1">福井県内の着物買取おすすめ業者と地元の織物を解説</p>
            </Link>
            <Link href="/articles/yamanashi/" className="block bg-white border border-[#e8ddd0] rounded-lg p-4 hover:bg-[#faf8f5] transition-colors group">
              <p className="text-sm font-bold text-gray-900 group-hover:text-[#6b4c8a] transition-colors">山梨の着物買取</p>
              <p className="text-xs text-gray-500 mt-1">山梨県内の着物買取おすすめ業者と地元の織物を解説</p>
            </Link>
            <Link href="/articles/gifu/" className="block bg-white border border-[#e8ddd0] rounded-lg p-4 hover:bg-[#faf8f5] transition-colors group">
              <p className="text-sm font-bold text-gray-900 group-hover:text-[#6b4c8a] transition-colors">岐阜の着物買取</p>
              <p className="text-xs text-gray-500 mt-1">岐阜県内の着物買取おすすめ業者と地元の織物を解説</p>
            </Link>
            <Link href="/articles/shizuoka/" className="block bg-white border border-[#e8ddd0] rounded-lg p-4 hover:bg-[#faf8f5] transition-colors group">
              <p className="text-sm font-bold text-gray-900 group-hover:text-[#6b4c8a] transition-colors">静岡の着物買取</p>
              <p className="text-xs text-gray-500 mt-1">静岡県内の着物買取おすすめ業者と地元の織物を解説</p>
            </Link>
            <Link href="/articles/nagoya/" className="block bg-white border border-[#e8ddd0] rounded-lg p-4 hover:bg-[#faf8f5] transition-colors group">
              <p className="text-sm font-bold text-gray-900 group-hover:text-[#6b4c8a] transition-colors">愛知の着物買取</p>
              <p className="text-xs text-gray-500 mt-1">愛知県内の着物買取おすすめ業者と地元の織物を解説</p>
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
