<div align="center">

<h1><img src="docs/images/banner.png" alt="BENKYOU 勉強" width="100%"></h1>

**カタルーニャ語・スペイン語・英語の話者のための、日本語辞書と学習のパートナー。**

[Español](README.es.md) · [Català](README.ca.md) · [English](README.md) · **日本語**

[公開中のプロトタイプ](https://benkyou-golden-script.lovable.app) · [リポジトリ](https://github.com/alanandreu/benkyou-golden-script)

![状態: プロトタイプ](https://img.shields.io/badge/%E7%8A%B6%E6%85%8B-%E3%83%97%E3%83%AD%E3%83%88%E3%82%BF%E3%82%A4%E3%83%97-e0c297?style=flat-square&labelColor=671029) ![React 19](https://img.shields.io/badge/React-19-e0c297?style=flat-square&labelColor=671029&logo=react&logoColor=e0c297) ![TypeScript 5](https://img.shields.io/badge/TypeScript-5-e0c297?style=flat-square&labelColor=671029&logo=typescript&logoColor=e0c297) ![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-e0c297?style=flat-square&labelColor=671029&logo=tailwindcss&logoColor=e0c297) ![UI言語: ES, CA, EN, JA](https://img.shields.io/badge/UI%E8%A8%80%E8%AA%9E-ES_%C2%B7_CA_%C2%B7_EN_%C2%B7_%E6%97%A5%E6%9C%AC%E8%AA%9E-e0c297?style=flat-square&labelColor=671029)

</div>

> [!NOTE]
> **初期段階のプロトタイプです。** BENKYOU は現在も試行錯誤の途中にあり、完成品ではありません。一部の機能はごく少量のサンプルデータによるデモで、そのほかは仮のページです。現時点で動作するものについては、[現在の状況](#現在の状況)をご覧ください。

## プロジェクトについて

BENKYOU(勉強)は、**カタルーニャ語**と**スペイン語**の話者のためのオンライン日本語辞書・学習スペースを目指しています。インターフェースは**英語**と**日本語**でも利用できます。

辞書は双方向(日本語 ↔ カタルーニャ語/スペイン語)で使えるように設計されています。ビジュアルは、白・ベージュ・明るいグレーを基調に、主役となる深いえんじ色と金のアクセントを組み合わせた、上品で知的な雰囲気を意識しています。

### 成り立ち

このプロジェクトは、情報工学(コンピュータ工学)の**卒業研究(TFG)**として、**ヒューマンコンピュータインタラクション(HCI)**の分野で作成した、より初期段階のプロトタイプが出発点です。このリポジトリは、そのアイデアをもとに [Lovable](https://lovable.dev) で作り直した新しいプロトタイプです。いまも試作段階であり、ここにある内容はいずれも確定したものではありません。

## ビジョン

プロジェクトが目指している方向です(すべてがすでに存在するわけではありません)。

- **辞書**:読み、訳語、JLPT レベル、画数、例文を表示します。
- **レッスン**:文法と語彙。
- **文字**:ひらがな、カタカナ、漢字、歴史的な文字。
- **ミニゲーム**:読解、書き取り、聞き取りなど、さまざまなスキルを練習できます。
- **エンタメで没入学習**:読み物、音楽、映画、アニメ、ゲームなど。
- **地理**:地方・都道府県別のインタラクティブな日本地図。
- **学習を助けるデジタルツール**。
- **ショップ**。
- **ユーザー専用エリア**:検索履歴、お気に入りの単語、自分だけの単語リスト。

## 現在の状況

✅ 動作する · 🧪 サンプルデータによるデモ · 🚧 仮ページ(「近日公開」) · 🗺️ 計画中(未着手)

| 領域 | パス | 状況 | 現時点の内容 |
| --- | --- | :---: | --- |
| 辞書 | `/` | 🧪 | 漢字、かな、ローマ字、カタルーニャ語、スペイン語で検索できます。各項目に読み、JLPT レベル、画数、訳語、例文、音声での発音(ブラウザの音声合成)を表示します。収録語数はごくわずかで、実際の語彙データはまだ接続されていません。 |
| 文法 | `/gramatica` | 🧪 | 助詞「は」「が」「を」「に」についての入門レッスン4本。カタルーニャ語とスペイン語の例文付き。 |
| 文字 | `/caracteres` | ✅ | ひらがな、カタカナ(廃れた形や拡張形を含む)、変体仮名、万葉仮名(出典を示した選集)、および漢字の初期セットの一覧。文字種ごとに直接リンクできる URL があります(例:`/caracteres?script=Katakana`)。 |
| ミニゲーム | `/juegos` | 🧪 | 神経衰弱(単語のペア。JLPT N5〜N1 で絞り込み可)、漢字の筆順、穴埋め文。いずれも小規模なデモ用データです。 |
| 地理 | `/geografia` | ✅ | 地方と都道府県を別々に表示できるインタラクティブな行政区分地図。日本語・スペイン語・カタルーニャ語に対応。 |
| インターフェース言語 | なし | ✅ | スペイン語、カタルーニャ語、英語、日本語。選択した言語はブラウザに保存されます。 |
| ユーザーエリア | `/usuario`, `/acceso` | 🧪 | 最近の検索、お気に入り、自分のリスト、プロフィール設定のデザイン見本です。一時的なサンプルデータを使用しており、**実際のアカウントはまだありません**。 |
| エンタメ | `/entretenimiento` | 🚧 | 仮ページ。 |
| ツール | `/herramientas` | 🚧 | 仮ページ。 |
| ショップ | `/tienda` | 🚧 | 仮ページ。購入はできません。 |
| 私たちについて・お問い合わせ・法的ページ | `/sobre-nosotros`, `/contacto`, `/terminos`, `/privacidad`, `/cookies` | 🚧 | 仮ページ。 |
| 語彙レッスン | なし | 🗺️ | 計画中。 |
| 聞き取り・読解ゲーム | なし | 🗺️ | 計画中。 |
| 実際の辞書データとユーザーアカウント | なし | 🗺️ | 計画中。 |

> パス名はスペイン語です(例:`/gramatica`、`/juegos`)。プロジェクトがスペイン語で始まったためです。

## デザイン

このセクションでは、現在のプロトタイプで確認できるデザイン上の判断をまとめています。

### ビジュアルアイデンティティ

<table>
<tr>
<td width="150"><img src="docs/images/logo-seal.png" alt="BENKYOU のロゴ(印章)" width="120"></td>
<td>ブランドマークは印章のような正方形です。えんじ色の地に細い金の枠、明るい金色の「<strong>勉</strong>」(<em>benkyō</em>、「勉強」の勉)を配しています。ヘッダー、フッター、ファビコンに使われ、字間を広くとった大文字の BENKYOU と並びます。</td>
</tr>
</table>

![BENKYOU の配色](docs/images/palette.png)

| 色 | Hex | 用途 | コントラスト |
| --- | --- | --- | --- |
| えんじ(プライマリ) | `#671029` | アイデンティティ、見出し、ボタン、ヒーローパネル | アイボリー上で 11.6:1 |
| 金 | `#B0874D` | 罫線、枠線、装飾、数字 | アイボリー上で 3.0:1 |
| 金インク | `#715123` | 小さな金色の文字とラベル | アイボリー上で 6.7:1 |
| 明るい金 | `#E0C297` | えんじ色の上のアクセント | えんじ上で 7.3:1 |
| アイボリー(背景) | `#FBF6ED` | ページの背景 | なし |
| ベージュ(セカンダリ) | `#ECE7DE` | 色付きパネル、フッター | なし |
| ボーダー | `#DCD3C8` | 細い罫線と区切り | なし |
| テキスト | `#352B29` | 本文 | アイボリー上で 12.8:1 |
| 控えめなテキスト | `#736A62` | 補助的な文字 | アイボリー上で 4.9:1 |

色は `src/styles.css` に OKLCH のデザイントークンとして定義されています。上の Hex 値は sRGB に換算して丸めたもので、コントラスト比(WCAG 2.x)はその値から計算しました。アイボリー上の金(3.0:1)は、小さな文字に求められる 4.5:1 を下回るため、金は主に罫線や装飾に使い、小さな文字にはより濃い*金インク*を使っています。

| 役割 | 書体 | 使用箇所 |
| --- | --- | --- |
| ディスプレイ | Cormorant Garamond | ページタイトル、見出し、数字 |
| インターフェース | Manrope | 本文、ラベル、コントロール |
| 日本語 | Noto Serif JP | 日本語の文字。珍しい文字の予備として Noto Serif Hentaigana と補助のかなフォントを使用 |

各ページのタイトルは、ラテン文字のタイトルと日本語のタイトルを組み合わせています(例:スペイン語の画面での *Gramática* 文法)。

### デザインパターン

1. **1つの領域に1つのアドレス。** 辞書、文法、文字、ゲーム、地理はそれぞれ独立したページで、共通のナビゲーションを使います。選択中の文字種は URL パラメータ(`/caracteres?script=Katakana`)なので、どの画面にも直接リンクできます。
2. **一貫したページ構成。** 学習ページは共通の見出しコンポーネントを使います。小さなセクションラベル、日本語のタイトルと組になったセリフ体のタイトル、1行の導入文です。
3. **共通の選択コントロール。** 文字種のタブ、JLPT レベルの絞り込み、レッスン一覧、地図の表示モード切り替えはすべて同じ「選択」ボタンです。通常は枠線のみ、選択するとえんじ色で塗りつぶされます。選択状態は `aria-pressed` / `aria-selected` で決まるため、見た目と支援技術に伝わる状態がずれません。
4. **学習の「プレート」。** コンテンツは、上辺に細い金の線を引き、えんじ色を帯びた柔らかい影を付けたカード状のプレートの上に置かれます。ヒーローパネルには金色のずらした影と斜めに重ねたページがあり、神経衰弱のカードには4つの角を持つ金の星が付いています。
5. **仮のものは仮と明示。** 実体のないものはそのように表示します。デモ用データはその旨を示し、ユーザーエリアはサンプルの画面と明記し、ショップは購入できるかのような表示をしません。
6. **最初から多言語。** インターフェースはヘッダーからスペイン語、カタルーニャ語、英語、日本語に切り替えられ、選択は保存されます。辞書の訳語には言語タグ(CA、ES)が付き、日本語の例文は学習素材として日本語のまま表示されます。
7. **データの色もパレットから。** 地図の地方は、汎用のカテゴリ配色ではなく、えんじと金の系統の中のグラデーションで塗り分けています。地方ビューでは都道府県の境界が見えないよう、地方と都道府県のビューを分けています。ほかの国が管轄している地域は、注記付きの別枠で表示します。
8. **基本的なアクセシビリティ。** モーション低減の設定を尊重し、コントロールにはキーボードフォーカスの表示があり、ナビゲーションやコントロールにはラベルが付いています。筆順の図にはテキストによる説明があり、日本語の単語は音声で聞けます。小さな画面ではナビゲーションが2列のメニューにまとまります。

### スクリーンショット

スクリーンショットはスペイン語のインターフェースです。

<table>
<tr>
<td width="50%"><img src="docs/images/screenshot-home.jpg" alt="辞書検索のあるトップページ"><br><sub>トップページと辞書検索</sub></td>
<td width="50%"><img src="docs/images/screenshot-dictionary.jpg" alt="「桜」の辞書項目"><br><sub>辞書の項目</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/images/screenshot-grammar.jpg" alt="助詞「は」の文法レッスン"><br><sub>文法レッスン</sub></td>
<td width="50%"><img src="docs/images/screenshot-characters.jpg" alt="ひらがなの一覧"><br><sub>文字</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/images/screenshot-games.jpg" alt="神経衰弱ゲーム"><br><sub>神経衰弱ゲーム</sub></td>
<td width="50%"><img src="docs/images/screenshot-geography.jpg" alt="地方別のインタラクティブな日本地図"><br><sub>インタラクティブな日本地図</sub></td>
</tr>
</table>

## 使用技術

- [TanStack Start](https://tanstack.com/start) と [TanStack Router](https://tanstack.com/router)(ファイルベースのルーティング、サーバーサイドレンダリング)
- [React 19](https://react.dev) と [TypeScript](https://www.typescriptlang.org)
- 開発とビルドに [Vite](https://vite.dev) と [Nitro](https://nitro.build)
- [Tailwind CSS 4](https://tailwindcss.com) と [shadcn/ui](https://ui.shadcn.com)([Radix UI](https://www.radix-ui.com) ベース)、アイコンは [Lucide](https://lucide.dev)

## はじめかた

**必要な環境:** Node.js `^20.19` または `>=22.12`、および npm。リポジトリには `bun.lock` も含まれているため、[Bun](https://bun.sh) も使えます。

```sh
git clone https://github.com/alanandreu/benkyou-golden-script.git
cd benkyou-golden-script
npm install
npm run dev
```

開発サーバーは <http://localhost:8080> で起動します。

| スクリプト | 内容 |
| --- | --- |
| `npm run dev` | 開発サーバーを起動します。 |
| `npm run build` | 本番用ビルドを作成します。 |
| `npm run preview` | 本番用ビルドをローカルでプレビューします。 |
| `npm run lint` | ESLint を実行します。 |
| `npm run format` | Prettier でコードを整形します。 |

## プロジェクト構成

```text
src/
├── routes/          # ページごとに1ファイル(ファイルベースのルーティング)
├── components/      # 共通コンポーネント(ヘッダー、地図、ゲーム)。ui/ に shadcn/ui の部品
└── lib/
    ├── dictionary.ts            # 辞書のデモデータと検索
    ├── kana.ts, hentaigana.ts   # 文字の一覧データ
    ├── kanji-strokes.ts         # 筆順ゲーム用の筆画データ
    ├── japan-geo.ts             # 地図のジオメトリと都道府県データ
    ├── japan-regions.ts         # 統合した地方の輪郭
    └── i18n.tsx, i18n/ui.ts     # 言語プロバイダーと画面の翻訳
docs/images/      # このREADMEで使うバナー、ロゴ、配色、スクリーンショット
public/fonts/        # 珍しいかな用の補助フォント
roadmap.md           # 内部用のタスク記録(スペイン語)
```

## インターフェースの翻訳

画面のテキストはコード内ではスペイン語で書かれ、参照テーブルを通じて翻訳されます。

1. テキストを `t()` で囲みます。例:`t("Gramática")`
2. `src/lib/i18n/ui.ts` に、スペイン語のテキストをキーとして、`ca`・`en`・`ja` の訳を追加します。

スペイン語が原文なので、エントリは不要です。翻訳がないテキストはスペイン語で表示されます。

## クレジットとデータの出典

- **漢字の筆画**は [KanjiVG](https://kanjivg.tagaini.net/)(Ulrich Apel ほか)を元に調整したもので、ライセンスは [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) です。
- **地図のジオメトリ**は [dataofjapan/land](https://github.com/dataofjapan/land)(パブリックドメイン)を元に簡略化したものです。
- **文字の一覧と音価**:[Unicode のコードチャート](https://www.unicode.org/charts/PDF/U3040.pdf)と [SLJ FAQ の万葉仮名表](https://www.sljfaq.org/afaq/manyougana-table.html)。
- **変体仮名**：[国立国語研究所（NINJAL）「学術情報交換用変体仮名」一覧表](https://cid.ninjal.ac.jp/kana/list/)。293件の対応する平仮名、字母、整理番号、Unicode符号位置、MJ文字図形名、別の読みを収録しています。Unicode符号位置のない28字形には出典の画像を使用しています。この一覧はUnicodeの変体仮名すべてを網羅するものではなく、各学習用の項目からNINJALの元の項目へリンクしています。
- 珍しいかな用の**補助フォント**は GNU Unifont をもとにしています(詳細は [`public/fonts/UNIFONT-LICENSE.txt`](public/fonts/UNIFONT-LICENSE.txt) を参照。コンパイル済みフォントは SIL Open Font License 1.1 です)。
- **書体**は Google Fonts から読み込んでいます:Cormorant Garamond、Manrope、Noto Serif JP、Noto Serif Hentaigana(SIL Open Font License)。
- UI コンポーネントは [shadcn/ui](https://ui.shadcn.com) と [Radix UI](https://www.radix-ui.com) を使用しています。

## ライセンス

このプロジェクトのライセンスはまだ決まっていません。上記のサードパーティ素材は、それぞれのライセンスに従います。

## Lovable で作成

このプロジェクトは [Lovable](https://lovable.dev) で作成されました。[Lovable エディタ](https://lovable.dev/projects/a99eab05-cfe3-4362-8276-179c74387a65)で開発を続けることができます。エディタで行った変更はこのリポジトリにコミットされ、`main` にプッシュした変更は Lovable に同期されます。
