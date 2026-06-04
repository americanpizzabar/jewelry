# LUEUR — 仕様書 / Specification

> ファインジュエリーECサイト — コンセプト「静寂と輝き（Minimal & Radiance）」
> Fine jewelry e-commerce — concept "Minimal & Radiance".

ジュエリーそのものを主役にするため、サイト自体は極限までシンプルに。
The site is kept extremely minimal so the jewelry itself is always the hero.

---

## 1. 技術スタック / Tech stack

| 領域 | 採用 | 実装箇所 |
| --- | --- | --- |
| フレームワーク | **Next.js 15** (App Router, RSC) | `src/app/**` |
| アニメーション (2D/scroll) | **GSAP + ScrollTrigger** (`@gsap/react`) | `Opening`, `Hero`, `StorytellingScroll`, `CollectionSection` |
| 3D / リフレクション | **Three.js + React Three Fiber + drei** | `RingAssembly3D` |
| マイクロインタラクション | **Framer Motion** + GSAP particles | `CartDrawer`, `AddToCartButton` |
| 決済バックエンド | **Stripe** (Checkout Sessions) | `src/app/api/checkout`, `src/app/api/webhook` |
| 多言語 | **next-intl** (ja / en) | `src/i18n/**`, `src/messages/**` |
| 状態管理 | **Zustand** (cart, currency) | `src/store/**` |
| スタイリング | **Tailwind CSS** | `tailwind.config.ts`, `globals.css` |
| ホスティング | **Vercel** (Edge geo, CDN) | `middleware.ts` |

代替: バックエンドを **Shopify Headless** にする場合も `Product` 型を保ったまま
`src/lib/products.ts` をStorefront APIに差し替えるだけでUIは無改修。

## 2. ビジュアル & デザインコンセプト / Design

- **カラー**: ディープブラック `#0a0a0b` / オフホワイト `#f6f3ee`、アクセントに繊細な
  18金ゴールド `#c8a24c`（細い線・シャドウ・ホバーのみ）。`tailwind.config.ts` 参照。
- **タイポ**: 英語=セリフ体 (Cormorant Garamond)、日本語=モダンゴシック (Noto Sans JP)。
- **写真/映像**: 高解像度のマクロ表現。商品画像はクローズアップを全面に。

## 3. アニメーション演出 / Animation

### ① オープニング (`Opening.tsx`)
- ブランドロゴが光が差し込むように **フェード＆スケール** で浮かび上がる。
- 背景のマクロ映像が **ぼかし(blur) → クリア** に焦点を結ぶ。
- セッション中は1回のみ表示。`prefers-reduced-motion` ではスキップ。

### ② スクロール連動 (`StorytellingScroll.tsx` + `RingAssembly3D.tsx`)
- ピン留めしたセクションで、スクロールに連動して **石・地金・爪がバラバラの状態から
  1つのリングへ組み上がる** 3Dアニメーション (GSAP ScrollTrigger が進捗を駆動)。
- 「誕生の物語（石の起源・職人の技）」のテキストが流れるように現れては消える。
- ゴールドの反射はLightformer製のプロシージャル環境光で実現（HDRIの外部取得なし）。

### ③ 商品詳細 (`GoldShineCard.tsx`, `AddToCartButton.tsx`)
- マウス移動／スマホの傾き(`deviceorientation`)に合わせて、18金表面に光が走り、
  天然石の内包物が輝くスペキュラ演出。
- 「カートに入れる」で **粒子(パーティクル)が弾けてカートアイコンに吸い込まれる**
  マイクロインタラクション。

## 4. 機能要件 / Backend features

| 機能 | 実装 |
| --- | --- |
| 多言語 | 日本語/英語切り替え (`/ja`, `/en`)。`LanguageSwitcher`。 |
| 多通貨 | IP(エッジgeo `x-vercel-ip-country`)から国判別し ¥/$ 自動切替。`middleware.ts` → cookie → `useCurrency`。手動切替も可。 |
| 決済 | Stripe Checkout。Apple Pay / Google Pay / 主要カード対応。価格はサーバ側カタログで再構築（クライアント価格は信用しない）。 |
| 領収書 | Stripe `invoice_creation` で領収書を自動発行・メール送信。 |
| 購入証明書 | `checkout.session.completed` Webhookで **シリアルナンバー** (`LU-YYYY-XXXXXX`) を生成しPaymentIntentに付与。証明書PDFメール送信箇所をTODOとして明示。 |
| セキュリティ | Vercelエッジ、Webhook署名検証、サーバ専用Stripeキー (`server-only`)。 |

## 5. ルーティング / Routes

| Path | 内容 |
| --- | --- |
| `/[locale]` | ホーム（Opening → Hero → Storytelling → Collection） |
| `/[locale]/collections` | コレクション一覧 |
| `/[locale]/products/[slug]` | 商品詳細（インタラクティブ） |
| `/[locale]/checkout/success` | 購入完了（シリアル表示・カート消去） |
| `/api/checkout` | Stripe Checkout Session 作成 |
| `/api/webhook` | Stripe Webhook（証明書シリアル発行） |

## 6. 環境変数 / Environment

`.env.example` を `.env.local` にコピーして設定:

```
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Stripeキー未設定でもサイトは起動し、決済時のみ丁寧なエラーを返す。
