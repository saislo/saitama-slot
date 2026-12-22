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

export type DiaryArticle = {
  slug: string;
  date: string;
  title: string;
  shopId: string;
  excerpt: string;
  body: string[];
};

export type CalEvent = {
  date: string;
  kind: "anniv" | "note" | "bday";
  title: string;
  detail?: string;
  shopId?: string;
};

export type MapIsland = {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  machines: { no: number; name: string }[];
};

export type FloorMap = {
  shopId: string;
  updated: string;
  width: number;
  height: number;
  islands: MapIsland[];
};
