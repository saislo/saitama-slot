import { shops } from "./shops";
import type { CalEvent } from "./types";

const bdays: [string, string][] = [
  ["2026-12-01", "星矢（天馬星座の星矢）"],
  ["2026-12-01", "防振り（カナデ）"],
  ["2026-12-02", "東リベ（千堂敦）"],
  ["2026-12-03", "政宗（愛姫）"],
  ["2026-12-04", "このすば（めぐみん）"],
  ["2026-12-04", "エヴァ（式波・アスカ・ラングレー）"],
  ["2026-12-04", "バンドリ（花園たえ）"],
  ["2026-12-05", "ギアス（ルルーシュ・ヴィ・ブリタニア）"],
  ["2026-12-06", "カバネリ（美馬）"],
  ["2026-12-07", "バンドリ（チュチュ）"],
  ["2026-12-08", "エヴァ（葛城ミサト）"],
  ["2026-12-10", "ヴヴヴ（山田ライゾウ）"],
  ["2026-12-12", "炎炎（カリム・フラム）"],
  ["2026-12-12", "海物語（クジラッキー）"],
  ["2026-12-14", "シュタゲ（岡部倫太郎）"],
  ["2026-12-14", "マクロスΔ（メッサー）"],
  ["2026-12-16", "ガルパン（五十鈴華）"],
  ["2026-12-16", "リコリコ（クルミ）"],
  ["2026-12-17", "ゴッドイーター（シエル）"],
  ["2026-12-18", "冴えカノ（安芸倫也）"],
  ["2026-12-18", "冴えカノ（氷堂美智留）"],
  ["2026-12-19", "東リベ（松野千冬）"],
  ["2026-12-20", "東京喰種（金木研）"],
  ["2026-12-20", "東京喰種（有馬貴将）"],
  ["2026-12-20", "炎炎（アロー）"],
  ["2026-12-23", "ヴヴヴ（クリムヒルト）"],
  ["2026-12-23", "ブルーロック（千切豹馬）"],
  ["2026-12-23", "閃乱カグラ（柳生）"],
  ["2026-12-24", "ToLOVEる（金色の闇）"],
  ["2026-12-24", "ツインエンジェル（ナイン）"],
  ["2026-12-24", "ツインエンジェル（テスラ）"],
  ["2026-12-24", "アイマス（萩原雪歩）"],
  ["2026-12-24", "七つの大罪（ディアンヌ）"],
  ["2026-12-24", "緋弾のアリア（島麒麟）"],
  ["2026-12-24", "宇宙戦艦ヤマト（森雪）"],
  ["2026-12-24", "ストライクウィッチーズ（フランチェスカ・ルッキーニ）"],
  ["2026-12-24", "一騎当千（陳宮公台）"],
  ["2026-12-24", "ガールフレンド（仮）（真白透子）"],
  ["2026-12-24", "ダンガンロンパ（江ノ島盾子）"],
  ["2026-12-24", "牙狼（ルーク）"],
  ["2026-12-24", "ガンダムSEED（ナタル・バジルール）"],
  ["2026-12-24", "邪神ちゃんドロップキック（リエール）"],
  ["2026-12-24", "電音部（松蔭聖那）"],
  ["2026-12-25", "炎炎（象日下部）"],
  ["2026-12-25", "このすば（クリス）"],
  ["2026-12-25", "このすば（エリス）"],
  ["2026-12-25", "ワールドダイスター（猫足 蕾）"],
  ["2026-12-26", "エヴァ（鈴原トウジ）"],
  ["2026-12-27", "バンドリ（丸山彩）"],
  ["2026-12-28", "シンフォギア（雪音クリス）"],
  ["2026-12-28", "閃乱カグラ（未来）"],
  ["2026-12-31", "ToLOVEる（ネメシス）"],
  ["2026-12-31", "閃乱カグラ（雪泉）"],
];

export const calendarEvents: CalEvent[] = [
  { date: "2026-11-16", kind: "anniv", title: "★マルハン鷲宮", detail: "20周年", shopId: "maruhan-washimiya" },
  { date: "2026-12-15", kind: "anniv", title: "★ガーデン東大宮", detail: "3周年", shopId: "garden-higashiomiya" },
  { date: "2026-12-22", kind: "anniv", title: "★ラ・カータ上里", detail: "周年日", shopId: "lacarta-kamisato" },
  { date: "2026-12-22", kind: "anniv", title: "★アリーナ岩槻本店", detail: "21周年", shopId: "arena-iwatsuki" },
  { date: "2026-12-22", kind: "anniv", title: "★グランドガーデン八潮", detail: "本周年日", shopId: "grandgarden-yashio" },
  { date: "2026-12-23", kind: "anniv", title: "★マルハン入間", detail: "16周年・オンライン抽選869名で打ち切り", shopId: "maruhan-iruma" },
  { date: "2026-12-23", kind: "anniv", title: "★ピークスゼロ", detail: "20周年", shopId: "peaks-zero" },
  { date: "2026-12-23", kind: "anniv", title: "★キコーナ草加", detail: "5周年（SINCE 2021.12.23）", shopId: "kicona-soka" },
  { date: "2026-12-23", kind: "anniv", title: "★キコーナ荻島", detail: "周年日", shopId: "kicona-ogishima" },
  { date: "2026-12-24", kind: "anniv", title: "★トワーズ桶川", detail: "16周年（2010年グランドオープン）", shopId: "towers-okegawa" },
  { date: "2026-12-25", kind: "anniv", title: "★パラッツォ鳩ヶ谷", detail: "22周年（SINCE 2004.12.25）", shopId: "palazzo-hatogaya" },
  { date: "2026-12-25", kind: "anniv", title: "★マルハン清河寺", detail: "18周年（2008年グランドオープン）", shopId: "maruhan-kiyokawa" },
  { date: "2026-12-25", kind: "anniv", title: "★一番舘上尾", detail: "12周年（2014年グランドオープン）", shopId: "ichibankan-ageo" },
  { date: "2026-12-25", kind: "anniv", title: "★ゴープラ深谷", detail: "周年日", shopId: "gopla-fukaya" },
  { date: "2026-12-25", kind: "note", title: "聖夜決戦", detail: "東京リベンジャーズ まつわり系" },
  { date: "2026-12-27", kind: "anniv", title: "★ガーデン北戸田駅前", detail: "10周年（SINCE 2016.12.27）", shopId: "garden-kitatoda" },
  { date: "2026-12-31", kind: "note", title: "スーパーライブガーデン行田 営業時間", detail: "年末年始の営業案内：12/31は10:00〜20:00（12/28〜30、1/1〜3は10:00開店・22:50遊技終了）", shopId: "slg-gyoda" },
  { date: "2026-12-31", kind: "note", title: "ライブガーデン上尾 営業時間", detail: "年末年始の営業案内：12/31は10:00〜20:00（12/28〜30、1/1〜3は10:00〜22:50）", shopId: "lg-ageo" },
  { date: "2026-12-31", kind: "note", title: "やすだ東大宮 営業時間", detail: "年末年始も通常通り10:00〜23:00営業（遊技終了22:45）", shopId: "yasuda-higashiomiya" },
  { date: "2026-12-31", kind: "note", title: "ニューアサヒ東松山 営業時間", detail: "12/31は11:00〜18:00（会員延長18:30）、抽選10:00締切。12/31以降は店頭入場抽選。1/1は13:00〜22:00（会員延長22:30）、抽選12:00締切。1/2・1/3は11:00〜22:00（会員延長22:30）、抽選10:00締切。", shopId: "newasahi-higashimatsuyama" },
  { date: "2026-12-31", kind: "note", title: "やすだ戸田 営業時間", detail: "年末年始も通常通り10:00〜23:00営業（遊技終了22:45）", shopId: "yasuda-toda" },
  { date: "2026-12-31", kind: "note", title: "やすだ三郷 営業時間", detail: "年末年始も通常通り10:00〜23:00営業（遊技終了22:45）", shopId: "yasuda-misato" },
  { date: "2026-12-31", kind: "note", title: "ダイナム羽生 営業時間", detail: "年末年始も休まず平常通り10:00〜23:00営業（遊技終了22:40、貯玉終了22:50）", shopId: "dynam-hanyu" },
  { date: "2026-12-31", kind: "note", title: "ピーアーク越谷 営業時間", detail: "年末年始も営業時間の変更なし。10:00〜22:45", shopId: "peark-koshigaya" },
  ...bdays.map(([date, title]) => ({ date, kind: "bday" as const, title })),
];

export const calendarMonths = ["2026-10", "2026-11", "2026-12", "2027-01", "2027-02", "2027-03"];

type ParsedAnniversary = {
  shopId: string;
  name: string;
  month: number;
  day: number;
  foundingYear?: number;
  paren?: string;
};

function parseAnniversary(raw: string): Omit<ParsedAnniversary, "shopId" | "name"> | null {
  const md = raw.match(/(\d{1,2})月(\d{1,2})日/);
  if (!md) return null;
  const month = Number(md[1]);
  const day = Number(md[2]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const yearMatch = raw.match(/(\d{4})年/) ?? raw.match(/SINCE\s*(\d{4})/i);
  const foundingYear = yearMatch ? Number(yearMatch[1]) : undefined;
  const parenMatch = raw.match(/[（(]([^）)]+)[）)]/);
  return { month, day, foundingYear, paren: parenMatch?.[1] };
}

const parsedShopAnniversaries: ParsedAnniversary[] = shops.flatMap((shop) => {
  if (!shop.anniversary) return [];
  const parsed = parseAnniversary(shop.anniversary);
  if (!parsed) return [];
  return [{ shopId: shop.id, name: shop.name, ...parsed }];
});

function anniversaryDetail(parsed: ParsedAnniversary, year: number): string {
  if (parsed.foundingYear != null) {
    const years = year - parsed.foundingYear;
    if (years <= 0) return `グランドオープン（${parsed.foundingYear}年〜）`;
    return `${years}周年（${parsed.foundingYear}年〜）`;
  }
  if (parsed.paren) return parsed.paren;
  return "周年日";
}

function autoAnniversariesInMonth(ym: string): CalEvent[] {
  const [year, month] = ym.split("-").map(Number);
  return parsedShopAnniversaries
    .filter((item) => item.month === month)
    .map((item) => ({
      date: `${ym}-${String(item.day).padStart(2, "0")}`,
      kind: "anniv" as const,
      title: `★${item.name}`,
      detail: anniversaryDetail(item, year),
      shopId: item.shopId,
    }));
}

export function eventsInMonth(ym: string) {
  const curated = calendarEvents.filter((e) => e.date.startsWith(ym));
  const curatedAnnivKeys = new Set(
    curated.filter((e) => e.kind === "anniv" && e.shopId).map((e) => `${e.date}\0${e.shopId}`),
  );
  const generated = autoAnniversariesInMonth(ym).filter(
    (e) => !curatedAnnivKeys.has(`${e.date}\0${e.shopId}`),
  );
  return [...curated, ...generated];
}
