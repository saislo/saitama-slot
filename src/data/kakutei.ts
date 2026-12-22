import type { KakDay } from "./types";

export const kakuteiByMonth: Record<string, KakDay[]> = {
  "2026-10": [],
  "2026-11": [],
  "2026-12": [
    {
      date: "2026-12-22",
      flash: true,
      rows: [
        { shopId: "palazzo-kawagoe", topic: "ハーフテン初開催・2のつく日", marks: [{ machine: "じゅうぞうパネル", emoji: "🌈" }] },
        { shopId: "maruhan-kawagoe", topic: "2のつく日・新装開店", marks: [{ machine: "ヴヴヴ2", emoji: "🏆" }] },
      ],
    },
    {
      date: "2026-12-21",
      rows: [
        { shopId: "slg-gyoda", marks: [{ machine: "グール", emoji: "🏆" }, { machine: "青ブタ", emoji: "🥈" }] },
        { shopId: "maruhan-fukaya", topic: "1のつく日・合わせ鏡", marks: [{ machine: "SAOⅡ", emoji: "🏆" }, { machine: "Lカバネリ", emoji: "🏆" }] },
        { shopId: "maruhan-kiyokawa", topic: "1のつく日・ニャンギラス賞品入荷", marks: [{ machine: "聖闘士星矢", emoji: "🏆" }] },
        { shopId: "maruhan-iruma", marks: [{ machine: "グール", emoji: "🦒" }, { machine: "SAO2", emoji: "🌈" }] },
        {
          shopId: "daiichi-sakado",
          topic: "旧イベ",
          marks: [
            { machine: "化物語", emoji: "🌈", count: 4 },
            { machine: "カバネリ海門", emoji: "🌈", count: 2 },
            { machine: "カバネリ海門", emoji: "🦒", count: 2 },
            { machine: "GOD", emoji: "🌈" },
            { machine: "GOD", emoji: "🦒", count: 2 },
            { machine: "ラグナドール", emoji: "🦒" },
            { machine: "GE", emoji: "🦒" },
            { machine: "真打吉宗", emoji: "🦒" },
            { machine: "番長番付", emoji: "🦒" },
            { machine: "モンハンSB", emoji: "🦒" },
            { machine: "牙狼", emoji: "🦒" },
          ],
        },
        {
          shopId: "daiichi-kasumigaseki",
          topic: "旧イベ",
          marks: [
            { machine: "ヴヴヴ2", emoji: "🌈" },
            { machine: "番長番付", emoji: "🦒" },
            { machine: "マギレコ", emoji: "🦒" },
            { machine: "カバネリ海門", emoji: "🦒" },
            { machine: "イニD", emoji: "🦒" },
            { machine: "新鬼3", emoji: "🦒" },
          ],
        },
        {
          shopId: "ageo-uno",
          topic: "1のつく日・超キノコ狩り2nd",
          marks: [
            { machine: "SAO", emoji: "🌈", note: "全" },
            { machine: "モンスターハンターライズ", emoji: "🌈", note: "全" },
          ],
        },
      ],
    },
  ],
};

export const SETTING6 = new Set(["🌈"]);
export const SETTING5 = new Set(["🦒", "🐸", "🎇", "🍁", "⚡️", "🍀"]);
export const SETTING4 = new Set(["🏆", "🥇", "🥈"]);

export function markClass(emoji: string) {
  if (SETTING6.has(emoji)) return "k6";
  if (SETTING5.has(emoji)) return "k5";
  return "k4";
}
