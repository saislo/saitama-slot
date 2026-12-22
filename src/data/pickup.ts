import type { PickupReport } from "./types";

export const pickupReports: PickupReport[] = [
  {
    shopId: "maruhan-kawagoe",
    date: "2026-12-21",
    topic: "1の付く日・ニャンギラス賞品入荷",
    pickupRate: "11.8%",
    pickupCount: "55/467台",
    machines: [
      { name: "ネオアイム", detail: "全台系候補【853〜877】" },
      { name: "ジャグガ", detail: "1/2機種候補" },
      { name: "いざ番長", detail: "1/2機種候補" },
      { name: "その他26台", detail: "単品候補" },
    ],
  },
  {
    shopId: "grandgarden-yashio",
    date: "2026-12-22",
    topic: "本周年日",
    machines: [{ name: "マギレコ", detail: "全系ぽい" }],
    notes: ["周年からスロパチへ"],
  },
  {
    shopId: "maruhan-washimiya",
    date: "2026-12-21",
    topic: "1のつく日・ニャンギラス賞品入荷",
    lottery: null,
    pickupRate: "約15%",
    pickupCount: "56/360台",
    machines: [
      { name: "SBJ", detail: "全系" },
      { name: "真打吉宗", detail: "ニブイチ" },
      { name: "ミスタージャグラー", detail: "ニブイチ" },
      { name: "ヴヴヴ2", detail: "ピックアップ" },
      { name: "番長番付", detail: "ピックアップ" },
    ],
    notes: ["ピックアップ 56/360台（約15%）"],
  },
  {
    shopId: "maruhan-fukaya",
    date: "2026-12-21",
    topic: "1のつく日・ニャンギラス賞品入荷",
    lottery: "30",
    machines: [
      { name: "SAOⅡ 424", detail: "合わせ鏡 🏆" },
      { name: "Lカバネリ 457", detail: "合わせ鏡 🏆" },
      { name: "アイム 488", detail: "合わせ鏡" },
      { name: "ハッピー 553", detail: "合わせ鏡" },
      { name: "ファンキー 565", detail: "合わせ鏡" },
      { name: "マイジャグⅥ 636", detail: "合わせ鏡" },
      { name: "ネオアイム 578 / 623", detail: "合わせ鏡" },
    ],
    notes: ["合わせ鏡の並びが確認された日"],
  },
  {
    shopId: "ageo-uno",
    date: "2026-12-21",
    topic: "1のつく日・超キノコ狩り2nd",
    lottery: "117",
    pickupRate: "11.0%",
    pickupCount: "45/408台",
    machines: [
      { name: "SAO", detail: "全台 🌈" },
      { name: "モンスターハンターライズ", detail: "全台 🌈" },
    ],
  },
  {
    shopId: "daiichi-sakado",
    date: "2026-12-21",
    topic: "旧イベ",
    avgDiff: 20,
    pickupRate: "11.5%",
    pickupCount: "46/400台",
    machines: [
      { name: "化物語", detail: "全系" },
      { name: "タクトオーパス", detail: "全系" },
      { name: "タコスロ", detail: "全系" },
      { name: "ヴヴヴ", detail: "1/2" },
    ],
    notes: ["全体平均 +20枚"],
  },
  {
    shopId: "daiichi-kasumigaseki",
    date: "2026-12-21",
    topic: "旧イベ",
    avgDiff: 470,
    pickupRate: "10.0%",
    pickupCount: "20/199台",
    machines: [
      { name: "モンハン", detail: "全系" },
      { name: "いざ番長", detail: "全系" },
      { name: "東京喰種", detail: "1/3" },
      { name: "かぐや", detail: "1/3" },
    ],
    notes: ["全体平均 +470枚"],
  },
  {
    shopId: "daiei-washimiya",
    date: "2026-12-21",
    topic: "プレミアムダイエーリサーチ",
    lottery: "120",
    pickupCount: "13箇所＋BT/RT/ノーマル9箇所",
    machines: [
      { name: "ピックアップ", detail: "13箇所" },
      { name: "BT / RT / ノーマル", detail: "9箇所" },
    ],
  },
  {
    shopId: "maruhan-kiyokawa",
    date: "2026-12-21",
    topic: "1のつく日",
    lottery: "77",
    machines: [
      { name: "聖闘士星矢", detail: "1/2" },
      { name: "タコスロ", detail: "1/2" },
      { name: "ハッピー", detail: "1/3" },
      { name: "ガールズ", detail: "1/3" },
      { name: "ゴージャグ3", detail: "1/3" },
    ],
  },
  {
    shopId: "maruhan-washimiya",
    date: "2026-12-20",
    topic: "対抗・サイバトチ・スロパチ景品入荷",
    lottery: "194",
    pickupRate: "15.0%",
    pickupCount: "54/360台",
    machines: [
      { name: "ダイスター", detail: "合同全（1機種）" },
      { name: "乙女5", detail: "1/2機種" },
      { name: "真打吉宗 / 獣王", detail: "1/3機種" },
      { name: "ヴヴヴ2 / 東京喰種 / 番長番付 / タコスロ〜LBサンダー", detail: "2台並び（4箇所）" },
      { name: "末尾②", detail: "1/2（18台）" },
    ],
    notes: ["出典：鬼アツ！イベシル（@eveshiru）"],
  },
  {
    shopId: "garden-kawaguchi-angyo",
    date: "2026-12-20",
    topic: "仰天月間・スロパチ来店取材「匠」・クロロ来店取材・毎日全系",
    avgDiff: 150,
    lottery: "200",
    pickupRate: "20.9%",
    pickupCount: "109/520台",
    machines: [
      { name: "リコリコ / ラグナドール / かのかり / ゼーガペイン / Lハナビ / このすば", detail: "全系（6機種）" },
      { name: "乙女5 / マイ5 / マイ6", detail: "1/2機種（3機種）" },
    ],
    notes: ["全体平均+150枚・並び200人（出典：鬼アツ！イベシル @eveshiru）"],
  },
];

export function pickupOn(date: string) {
  return pickupReports.filter((r) => r.date === date);
}

export function pickupDates() {
  return [...new Set(pickupReports.map((r) => r.date))].sort();
}
