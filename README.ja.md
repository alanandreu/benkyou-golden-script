<div align="center">

# BENKYOU 勉強

**カタルーニャ語・スペイン語・英語の話者のための、日本語辞書と学習のパートナー。**

[Español](README.es.md) · [Català](README.ca.md) · [English](README.md) · **日本語**

[公開中のプロトタイプ](https://benkyou-golden-script.lovable.app) · [リポジトリ](https://github.com/alanandreu/benkyou-golden-script)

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
- 珍しいかな用の**補助フォント**は GNU Unifont をもとにしています(詳細は [`public/fonts/UNIFONT-LICENSE.txt`](public/fonts/UNIFONT-LICENSE.txt) を参照。コンパイル済みフォントは SIL Open Font License 1.1 です)。
- UI コンポーネントは [shadcn/ui](https://ui.shadcn.com) と [Radix UI](https://www.radix-ui.com) を使用しています。

## ライセンス

このプロジェクトのライセンスはまだ決まっていません。上記のサードパーティ素材は、それぞれのライセンスに従います。

## Lovable で作成

このプロジェクトは [Lovable](https://lovable.dev) で作成されました。[Lovable エディタ](https://lovable.dev/projects/a99eab05-cfe3-4362-8276-179c74387a65)で開発を続けることができます。エディタで行った変更はこのリポジトリにコミットされ、`main` にプッシュした変更は Lovable に同期されます。
