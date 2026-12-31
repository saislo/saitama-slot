export const AREAS = ["県北", "県央", "県南", "県東", "県西"] as const;
export type Area = (typeof AREAS)[number];

export const CATS = [
  { id: "anniv", label: "周年" },
  { id: "renew", label: "リニューアル" },
  { id: "day", label: "特定日" },
  { id: "event", label: "取材" },
  { id: "gift", label: "景品" },
  { id: "visit", label: "来店" },
  { id: "other", label: "その他" },
] as const;
export type Cat = (typeof CATS)[number]["id"];

export type Tag = { cat: Cat; text: string };

export type Shop = {
  id: string;
  name: string;
  area: Area;
  city: string;
  address?: string;
  hours?: string;
  slots20?: number;
  machines?: string;
  entry?: string;
  specialDays?: string[];
  anniversary?: string;
  rates?: string;
  aliases?: string[];
};

export type DayEvent = {
  shopId: string;
  tags: Tag[];
  lottery?: string;
};

export type KakMark = {
  machine: string;
  emoji: string;
  count?: number;
  note?: string;
};

export type KakRow = {
  shopId: string;
  topic?: string;
  marks: KakMark[];
};

export type KakDay = {
  date: string;
  flash?: boolean;
  rows: KakRow[];
};

export type PickupMachine = {
  name: string;
  detail: string;
};

export type PickupReport = {
  shopId: string;
  date: string;
  topic: string;
  totalDiff?: number | null;
  avgDiff?: number | null;
  lottery?: string | null;
  pickupRate?: string | null;
  pickupCount?: string | null;
  tails?: (number | null)[];
  machines?: PickupMachine[];
  notes?: string[];
};

export type DiaryAuthorId = "toraena" | "jony" | "mk" | "dataneko";

export type DiaryArticle = {
  slug: string;
  date: string;
  title: string;
  shopId: string;
  excerpt: string;
  body: string[];
  /** 記事元のXアカウント（本文の「参考：〇〇さんのXポスト」に対応）。未設定なら従来のアイコン表示 */
  author?: DiaryAuthorId;
};

export type CalEvent = {
  date: string;
  kind: "anniv" | "note" | "bday";
  title: string;
  detail?: string;
  shopId?: string;
  /** P-WORLDなど、営業時間告知の出典 */
  sourceUrl?: string;
};

export type PworldMapImage = {
  /** public/ からの相対パス */
  src: string;
  thumb: string;
  label: string;
  /** smart = P-WORLDスマートフロアマップ, upload = 店舗がP-WORLDページに掲載した島図・フロアマップ画像 */
  kind: "smart" | "upload";
  updated?: string;
  width: number;
  height: number;
};

export type PworldRateGroup = {
  /** P-WORLD表記のレート（例: "1000円/46枚", "20スロ"） */
  rate: string;
  /** このレートの設置台数合計（設置機種一覧の台数合計） */
  count: number;
  machines: { name: string; count?: number }[];
};

export type PworldShopMap = {
  shopId: string;
  pworldUrl: string;
  /** P-WORLDページに掲載されている店舗の公式LINE */
  lineUrl?: string;
  /** P-WORLD店舗情報のパチスロ設置台数 */
  slotTotal?: number;
  rates: PworldRateGroup[];
  images: PworldMapImage[];
};
