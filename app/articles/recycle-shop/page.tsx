import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SoubaNote from "../../components/SoubaNote";

export const metadata: Metadata = {
  title: "着物はリサイクルショップで買取できる？4社の公式条件を比較",
  description: "着物を買い取るリサイクルショップ4社（オフハウス・ブックオフ・トレファク出張買取・たんす屋）の買取方法・点数・対象外・費用を、公式サイトの記載で比較しました。",
  alternates: { canonical: "https://kimonokaitori-biyori.com/articles/recycle-shop/" },
  openGraph: {
    images: ["/og-default.png"],
    title: "着物はリサイクルショップで買取できる？4社の公式条件を比較",
    description: "着物を買い取るリサイクルショップ4社（オフハウス・ブックオフ・トレファク出張買取・たんす屋）の買取方法・点数・対象外・費用を、公式サイトの記載で比較しました。",
    url: "https://kimonokaitori-biyori.com/articles/recycle-shop/",
    siteName: "着物の買取びより",
    type: "article",
    locale: "ja_JP",
  },
};

const faqs = [
  { question: "ブックオフで着物は売れますか？", answer: "ブックオフの公式サイトは「一部店舗にて、お売りいただけます。」と案内しています。対応店舗は、アパレルを取り扱う店舗への問い合わせで確認します（2026年12月3日確認）。" },
  { question: "シミのある着物もリサイクルショップで売れますか？", answer: "オフハウスを展開するハードオフグループは、小さなシミであれば基本的に買い取り、目視ですぐにわかるシミ汚れなどは値段がつけられないことがあると案内しています（2026年12月3日確認）。" },
  { question: "着物1枚でも査定を受けられますか？", answer: "トレファク出張買取は着物を含む5点以上、たんす屋の宅配買取は絹の着物・帯10点以上が条件です。オフハウスの公式ページには点数の条件の記載が見当たりませんでした（2026年12月3日確認）。" },
];

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "着物はリサイクルショップで買取できる？4社の公式条件を比較",
  description: "着物を買い取るリサイクルショップ4社（オフハウス・ブックオフ・トレファク出張買取・たんす屋）の買取方法・点数・対象外・費用を、公式サイトの記載で比較しました。",
  datePublished: "2026-12-03",
  dateModified: "2026-12-03",
  author: { "@type": "Organization", name: "着物の買取びより 編集部", url: "https://kimonokaitori-biyori.com/author/" },
  publisher: { "@type": "Organization", name: "着物の買取びより", url: "https://kimonokaitori-biyori.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://kimonokaitori-biyori.com/articles/recycle-shop/" },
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
    { "@type": "ListItem", position: 3, name: "リサイクルショップでの着物買取", item: "https://kimonokaitori-biyori.com/articles/recycle-shop/" },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "コラム", href: "/articles/" }, { label: "リサイクルショップでの着物買取" }]} />

      <section className="py-12 md:py-16 section-primary-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-4">
            <span className="text-gradient">リサイクルショップでの着物買取</span>
            <span className="block mt-2 text-lg md:text-2xl text-gray-700">4社の公式条件を比較</span>
          </h1>
          <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">着物の買取に対応するリサイクルショップ4社の条件を、公式サイトの記載をもとに同じ項目で比較します。</p>
          <p className="mt-3 text-xs text-gray-500">最終更新：2026年12月3日</p>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="card">
            <h2 className="text-lg font-bold text-[#6b4c8a] mb-4">この記事の目次</h2>
            <nav>
              <ol className="space-y-2 text-sm">
                <li><a href="#answer" className="text-[#6b4c8a] hover:underline">1. リサイクルショップでの着物買取の可否</a></li>
                <li><a href="#compare" className="text-[#6b4c8a] hover:underline">2. 4社の条件の比較</a></li>
                <li><a href="#detail" className="text-[#6b4c8a] hover:underline">3. 各社の公式サイトの記載</a></li>
                <li><a href="#choose" className="text-[#6b4c8a] hover:underline">4. 着物の状態による選び方</a></li>
                <li><a href="#rest" className="text-[#6b4c8a] hover:underline">5. 値段が付かなかった場合</a></li>
                <li><a href="#faq" className="text-[#6b4c8a] hover:underline">6. よくある質問</a></li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      <section id="answer" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />リサイクルショップでの着物買取の可否
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">着物は総合リサイクルショップでも買取の対象になります。ただし、店によって受付の方法と条件が異なります。</p>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-gray-700 mb-4">
            <li><strong>1点から店頭に持ち込みたい場合</strong>：オフハウスは店頭買取に対応しています。ブックオフは一部店舗で対応しています。</li>
            <li><strong>自宅で査定を受けたい場合</strong>：トレファク出張買取は、着物を含む5点以上、8都府県（一部地域）が対象です。</li>
            <li><strong>まとめて送りたい場合</strong>：着物専門のたんす屋の宅配買取は、絹の着物・帯10点以上から受け付けています。</li>
          </ul>
        </div>
      </section>

      <section id="compare" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />4社の条件の比較
          </h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#6b4c8a] text-white">
                  <th className="px-3 py-2 text-left font-semibold">項目</th>
                  <th className="px-3 py-2 text-left font-semibold">オフハウス（ハードオフグループ）</th>
                  <th className="px-3 py-2 text-left font-semibold">ブックオフ</th>
                  <th className="px-3 py-2 text-left font-semibold">トレファク出張買取</th>
                  <th className="px-3 py-2 text-left font-semibold">たんす屋</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">店の種類</th>
                  <td className="px-3 py-2 text-gray-700">総合リサイクル</td>
                  <td className="px-3 py-2 text-gray-700">総合リサイクル</td>
                  <td className="px-3 py-2 text-gray-700">総合リサイクル（出張）</td>
                  <td className="px-3 py-2 text-gray-700">リユース着物専門</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">買取方法</th>
                  <td className="px-3 py-2 text-gray-700">店頭買取のみ（オファー・出張・宅配は不可）</td>
                  <td className="px-3 py-2 text-gray-700">一部店舗の店頭</td>
                  <td className="px-3 py-2 text-gray-700">出張買取</td>
                  <td className="px-3 py-2 text-gray-700">店頭買取・宅配買取ほか</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">点数の条件</th>
                  <td className="px-3 py-2 text-gray-700">記載なし</td>
                  <td className="px-3 py-2 text-gray-700">記載なし</td>
                  <td className="px-3 py-2 text-gray-700">着物を含む総点数が5点以上</td>
                  <td className="px-3 py-2 text-gray-700">宅配買取は絹の着物・帯10点以上</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">対象地域</th>
                  <td className="px-3 py-2 text-gray-700">取扱いは店舗により異なる</td>
                  <td className="px-3 py-2 text-gray-700">一部店舗（店舗へ問い合わせ）</td>
                  <td className="px-3 py-2 text-gray-700">東京都・神奈川県・千葉県・埼玉県・大阪府・兵庫県・京都府・滋賀県（一部地域）</td>
                  <td className="px-3 py-2 text-gray-700">系列店を含む全国34店舗と宅配</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">対象外・値段が付かない場合</th>
                  <td className="px-3 py-2 text-gray-700">目視ですぐにわかるシミ汚れなど</td>
                  <td className="px-3 py-2 text-gray-700">記載なし</td>
                  <td className="px-3 py-2 text-gray-700">喪服</td>
                  <td className="px-3 py-2 text-gray-700">ウール素材の着物・帯、喪の着付け関連一式</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">和装小物</th>
                  <td className="px-3 py-2 text-gray-700">対応（和装用バッグ・草履など）</td>
                  <td className="px-3 py-2 text-gray-700">記載なし</td>
                  <td className="px-3 py-2 text-gray-700">対応（簪・帯留・帯締め・草履など）</td>
                  <td className="px-3 py-2 text-gray-700">対応（帯締・帯揚）。長襦袢・浴衣もまとめて対応</td>
                </tr>
                <tr className="border-b border-[#e8ddd0] bg-white">
                  <th scope="row" className="px-3 py-2 text-left font-semibold text-[#6b4c8a]">断った場合の費用</th>
                  <td className="px-3 py-2 text-gray-700">記載なし</td>
                  <td className="px-3 py-2 text-gray-700">記載なし</td>
                  <td className="px-3 py-2 text-gray-700">出張費・査定料・キャンセル料は不要</td>
                  <td className="px-3 py-2 text-gray-700">返却時の送料は利用者負担（佐川急便着払い）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mb-4 leading-relaxed">出典：<a href="https://www.hardoff.co.jp/shop/item/313/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">ハードオフグループ 和服・和装小物</a>／<a href="https://www.bookoff.co.jp/fashion/sell.html" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">ブックオフ 服を売る</a>／<a href="https://www.trefac-shuccho.com/campaign/kimono/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">トレファク出張買取 着物</a>／<a href="https://tansuya.jp/kimono-kaitori/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">たんす屋 着物の高価買取</a>・<a href="https://tansuya.jp/kimono-kaitori/delivery-purchase/" target="_blank" rel="noopener noreferrer" className="text-[#6b4c8a] underline">宅配買取</a>（いずれも2026年12月3日確認）。「記載なし」は、確認したページに記載が見当たらなかった項目です。ご利用前に、公式サイトにて最新情報をご確認ください。</p>
        </div>
      </section>

      <section id="detail" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />各社の公式サイトの記載
          </h2>
          <h3 className="font-bold text-[#6b4c8a] mb-2 mt-6 text-base">オフハウス（ハードオフグループ）</h3>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">ハードオフグループの公式サイトでは、和服・和装小物の主な取扱店舗をオフハウスとしています。対象の例は「振袖／留袖／訪問着／浴衣／アンサンブル／羽織／子供用／男性用／和装小物など」です。小さなシミは「基本的に買取いたします」とし、ノーブランドの品も受け付けています。</p>
          <h3 className="font-bold text-[#6b4c8a] mb-2 mt-6 text-base">ブックオフ</h3>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">公式サイトの質問欄に「和服（着物）は売ることができますか？」の項目があり、「一部店舗にて、お売りいただけます。」と回答しています。対応する店舗は、アパレルを取り扱う店舗に問い合わせて確認します。</p>
          <h3 className="font-bold text-[#6b4c8a] mb-2 mt-6 text-base">トレファク出張買取</h3>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">古い着物、証紙のない着物、紋入り、男性用の着物も査定の対象としています。喪服は対象外ですが、黒留袖などの一部の紋付は査定を受け付けています。支払いは現金または後日の振込です。</p>
          <h3 className="font-bold text-[#6b4c8a] mb-2 mt-6 text-base">たんす屋</h3>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">着物・帯・和装品だけを扱うリユース着物専門の会社です。宅配買取では、往路の送料と振込手数料をたんす屋が負担します（佐川急便の着払いを利用した場合）。査定結果に納得できない場合は返却に対応し、返却時の送料は利用者の負担です。申し込み方法や査定期間の記載は<Link href="/reviews/tansuya/" className="text-[#6b4c8a] underline">たんす屋の着物買取</Link>にまとめています。</p>
        </div>
      </section>

      <section id="choose" className="py-10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />着物の状態による選び方
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-gray-700 mb-4">
            <li><strong>1〜4点だけ手放したい</strong>：トレファク出張買取とたんす屋の宅配買取は点数の条件に届きません。オフハウスなどの店頭が候補になります。</li>
            <li><strong>喪服を含む</strong>：トレファク出張買取とたんす屋は喪服を対象外としています。</li>
            <li><strong>ウールの着物を含む</strong>：たんす屋はウール素材を対象外としています。</li>
            <li><strong>小さなシミがある</strong>：オフハウスは小さなシミであれば基本的に買い取ると案内しています。</li>
            <li><strong>作家物・産地の証紙がある</strong>：着物を専門に扱う業者の査定も受けると比較できます。<Link href="/reviews/" className="text-[#6b4c8a] underline">着物買取業者のレビュー一覧</Link>をご覧ください。</li>
          </ul>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">値段の目安は<Link href="/articles/kimono-market-price/" className="text-[#6b4c8a] underline">種類別の落札データ</Link>で確認できます。落札価格は公開オークションの価格で、買取価格は一般にそれより低くなります。</p>
        </div>
      </section>

      <section id="rest" className="py-10 section-light">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-[#6b4c8a] rounded-full inline-block" />値段が付かなかった場合
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">査定額が低くなる理由は<Link href="/articles/kaitori-gakkari/" className="text-[#6b4c8a] underline">着物買取でがっかりする理由</Link>、買取以外の手放し方は<Link href="/articles/kimono-shobun/" className="text-[#6b4c8a] underline">着物の処分方法</Link>に掲載しています。フリマアプリを使う場合は<Link href="/articles/flea-vs-dealer/" className="text-[#6b4c8a] underline">フリマと買取業者の比較</Link>をご覧ください。</p>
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
            <Link href="/articles/kaitori-gakkari/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">着物買取でがっかりする理由</h3>
              <p className="text-xs text-gray-600">44種類の落札データと、店が対象外とする条件から確認します。</p>
            </Link>
            <Link href="/articles/kimono-shobun/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">着物の処分方法</h3>
              <p className="text-xs text-gray-600">自治体の回収に出せるかを公式の分別ルールで確認します。</p>
            </Link>
            <Link href="/ranking/" className="card hover:border-[#6b4c8a] transition-colors group block">
              <h3 className="font-bold text-[#6b4c8a] mb-2 text-sm">着物買取業者の比較</h3>
              <p className="text-xs text-gray-600">着物買取に対応する業者の条件を比較します。</p>
            </Link>
          </div>
        </div>
      </section>

      <SoubaNote />
    </>
  );
}
