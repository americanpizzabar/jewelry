import type { Currency } from "./currency";
import type { Locale } from "@/i18n/routing";

export interface LocalizedText {
  ja: string;
  en: string;
}

export interface Product {
  slug: string;
  name: LocalizedText;
  /** Short one-line tagline used on cards. */
  tagline: LocalizedText;
  /** The "birth story": craft, the origin of the stone. */
  story: LocalizedText;
  material: LocalizedText;
  stone: LocalizedText;
  /** Per-currency price points (intentional luxury pricing, no live FX). */
  price: Record<Currency, number>;
  image: string;
  /** Accent color of the gemstone, drives the interactive light effect. */
  stoneColor: string;
}

export function localize(text: LocalizedText, locale: Locale): string {
  return text[locale] ?? text.en;
}

/**
 * Bundled storefront catalog. In production this can be swapped for the Shopify
 * Storefront API (see SHOPIFY_* env vars) without touching the UI — keep the
 * shape of `Product` stable and map the GraphQL response into it.
 */
export const PRODUCTS: Product[] = [
  {
    slug: "aurora-solitaire",
    name: { ja: "オーロラ ソリテール", en: "Aurora Solitaire" },
    tagline: {
      ja: "一粒のダイヤが描く、静かな夜明け",
      en: "A single diamond, the quiet of dawn",
    },
    story: {
      ja: "ボツワナの古い鉱脈から生まれた一石を、熟練の職人が90時間かけて研磨。18金の爪は、光を一切遮らないよう極限まで細く仕立てられています。",
      en: "Born from an ancient Botswana seam, a single stone polished over ninety hours by a master's hand. The 18K prongs are drawn as fine as possible so nothing interrupts the light.",
    },
    material: { ja: "18金 イエローゴールド", en: "18K Yellow Gold" },
    stone: { ja: "天然ダイヤモンド 0.5ct", en: "Natural Diamond 0.5ct" },
    price: { JPY: 248000, USD: 1780 },
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1400&q=80",
    stoneColor: "#eaf6ff",
  },
  {
    slug: "lumiere-emerald",
    name: { ja: "リュミエール エメラルド", en: "Lumière Emerald" },
    tagline: {
      ja: "森の記憶を閉じ込めた、深い緑の輝き",
      en: "Deep green radiance, the memory of a forest",
    },
    story: {
      ja: "コロンビア・ムゾ鉱山のエメラルド。内包物（ジャルダン）は石が辿った歳月の証。あえて活かし、唯一無二の表情に仕立てました。",
      en: "An emerald from Colombia's Muzo mine. Its inclusions — the jardin — are proof of the years the stone has travelled, kept deliberately to make a face that exists only once.",
    },
    material: { ja: "18金 ホワイトゴールド", en: "18K White Gold" },
    stone: { ja: "天然エメラルド 1.2ct", en: "Natural Emerald 1.2ct" },
    price: { JPY: 396000, USD: 2840 },
    image:
      "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=1400&q=80",
    stoneColor: "#1f8f5f",
  },
  {
    slug: "celeste-sapphire",
    name: { ja: "セレステ サファイア", en: "Celeste Sapphire" },
    tagline: {
      ja: "夜空をひとひら、指先に",
      en: "A fragment of the night sky, on your hand",
    },
    story: {
      ja: "スリランカ産ロイヤルブルーサファイア。加熱処理を一切行わない無処理石のみを厳選しています。",
      en: "A royal-blue sapphire from Sri Lanka. We select only unheated, untreated stones — nothing between you and the colour the earth made.",
    },
    material: { ja: "プラチナ Pt950", en: "Platinum Pt950" },
    stone: { ja: "天然サファイア 1.0ct", en: "Natural Sapphire 1.0ct" },
    price: { JPY: 432000, USD: 3100 },
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1400&q=80",
    stoneColor: "#1f4fd8",
  },
  {
    slug: "rosee-pendant",
    name: { ja: "ロゼ ペンダント", en: "Rosée Pendant" },
    tagline: {
      ja: "朝露のように、肌に寄り添う一粒",
      en: "Like morning dew, resting against the skin",
    },
    story: {
      ja: "モルガナイトの淡いピンクは、光の角度でやわらかく表情を変えます。鎖の一コマまで日本の工房で手作業仕上げ。",
      en: "The pale pink of morganite shifts softly with the angle of the light. Every link is hand-finished in our Japanese atelier.",
    },
    material: { ja: "18金 ピンクゴールド", en: "18K Rose Gold" },
    stone: { ja: "天然モルガナイト 0.8ct", en: "Natural Morganite 0.8ct" },
    price: { JPY: 168000, USD: 1200 },
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1400&q=80",
    stoneColor: "#e8a0b4",
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
