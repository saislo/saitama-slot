import { todayJst } from "../lib/dates";

export const SITE = {
  name: "埼玉パチンコ・スロット徹底調査",
  shortName: "埼玉徹底調査",
  xUrl: "https://x.com/toraena_",
  xHandle: "@toraena_",
  openChatUrl:
    "https://line.me/ti/g2/EYIk6sh14Q52o1E_ffitKjUl1kXmVsWGcYZCcA?utm_source=invitation&utm_medium=link_copy&utm_campaign=default",
  get featuredDate() {
    return todayJst();
  },
  lead: "埼玉県のスロット・パチンコ イベントリスト",
};

export const WEEK = "日月火水木金土";
