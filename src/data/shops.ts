import type { Shop } from "./types";

export const shops: Shop[] = [
  { id: "lacarta-kamisato", name: "ラ・カータ上里", area: "県北", city: "上里町", anniversary: "周年日（12月22日）" },
  { id: "slg-gyoda", name: "スーパーライブガーデン行田", area: "県北", city: "行田市" },
  { id: "niraku-hanyu", name: "ニラク羽生", area: "県北", city: "羽生市" },
  { id: "niraku-kazo-aitai", name: "ニラク加須愛宕", area: "県北", city: "加須市" },
  { id: "ds-hanazono", name: "Dステーション花園", area: "県北", city: "深谷市" },
  { id: "sds-kumagaya", name: "スーパーDステーション熊谷", area: "県北", city: "熊谷市" },
  { id: "ds-hanyu", name: "Dステーション羽生", area: "県北", city: "羽生市" },
  { id: "sds-kamisato", name: "スーパーDステーション上里", area: "県北", city: "上里町" },
  { id: "navi-hanyu", name: "ナビ羽生", area: "県北", city: "羽生市" },
  { id: "maruhan-fukaya", name: "マルハン深谷", area: "県北", city: "深谷市", specialDays: ["1のつく日"] },
  { id: "maruhan-kamisato", name: "マルハン上里", area: "県北", city: "上里町" },

  { id: "lg-ageo", name: "ライブガーデン上尾", area: "県央", city: "上尾市" },
  { id: "rakuen-omiya", name: "楽園大宮", area: "県央", city: "さいたま市", address: "埼玉県さいたま市大宮区宮町一丁目63番地1", hours: "10:00-22:40", specialDays: ["ゾロ目の日"] },
  { id: "garden-kitayono", name: "ガーデン北与野", area: "県央", city: "さいたま市", address: "埼玉県さいたま市大宮区桜木町4-497", slots20: 455, specialDays: ["2のつく日", "8のつく日"] },
  { id: "lacarta-omiya", name: "ラ・カータ大宮駅前", area: "県央", city: "さいたま市", specialDays: ["ゾロ目日"] },
  { id: "arena-iwatsuki", name: "アリーナ岩槻本店", area: "県央", city: "さいたま市", anniversary: "21周年（12月22日）" },
  { id: "garden-higashiurawa", name: "ガーデン東浦和", area: "県央", city: "さいたま市", specialDays: ["2のつく日", "8のつく日"] },
  { id: "ageo-uno", name: "上尾UNO", area: "県央", city: "上尾市", specialDays: ["1のつく日"] },

  { id: "maruhan-kawaguchi", name: "マルハン川口", area: "県南", city: "川口市" },
  { id: "garden-kitatoda", name: "ガーデン北戸田駅前", area: "県南", city: "戸田市", specialDays: ["2のつく日", "8のつく日"] },
  { id: "garden-kitaasaka", name: "ガーデン北朝霞", area: "県南", city: "朝霞市", specialDays: ["2のつく日", "8のつく日"] },
  { id: "garden-kawaguchi-angyo", name: "ガーデン川口安行", area: "県南", city: "川口市", specialDays: ["2のつく日", "8のつく日"] },
  { id: "garden-nishiurawa", name: "ガーデン西浦和", area: "県南", city: "さいたま市", specialDays: ["2のつく日", "8のつく日"] },
  { id: "pia-kawaguchi", name: "PIA川口", area: "県南", city: "川口市", specialDays: ["ゾロ目の日"] },
  { id: "palazzo-warabi", name: "パラッツォ蕨", area: "県南", city: "蕨市" },
  { id: "gordon-nishikawaguchi", name: "ゴードン西川口", area: "県南", city: "川口市" },
  { id: "yasuda-toda", name: "やすだ戸田", area: "県南", city: "戸田市" },
  { id: "million-asaka", name: "ミリオン1100朝霞", area: "県南", city: "朝霞市" },
  { id: "palazzo-hatogaya", name: "パラッツォ鳩ヶ谷", area: "県南", city: "川口市", specialDays: ["2のつく日"] },

  { id: "maruhan-washimiya", name: "マルハン鷲宮", area: "県東", city: "久喜市", address: "埼玉県久喜市上内284番地1", hours: "10:00-22:45", slots20: 360, specialDays: ["1のつく日", "2のつく日", "7のつく日", "毎月16日", "毎月26日", "月日ゾロ目"], anniversary: "2006年11月16日", rates: "20スロ: 1000円46枚貸\n5スロ: 1000円182枚貸" },
  { id: "lg-satte", name: "ライブガーデン幸手権現堂", area: "県東", city: "幸手市" },
  { id: "rakuen-minamikoshigaya", name: "楽園南越谷", area: "県東", city: "越谷市", specialDays: ["ゾロ目の日"] },
  { id: "garden-kasukabe", name: "ガーデン春日部", area: "県東", city: "春日部市", specialDays: ["2のつく日", "8のつく日"] },
  { id: "grandgarden-yashio", name: "グランドガーデン八潮", area: "県東", city: "八潮市", anniversary: "本周年日（12月22日）", specialDays: ["2のつく日", "8のつく日"] },
  { id: "palazzo-misato", name: "パラッツォ三郷中央", area: "県東", city: "三郷市" },
  { id: "peark-soka", name: "ピーアーク草加", area: "県東", city: "草加市" },
  { id: "peark-koshigaya", name: "ピーアーク越谷", area: "県東", city: "越谷市" },
  { id: "peark-yatsuka", name: "ピーアーク谷塚", area: "県東", city: "草加市" },
  { id: "peark-kasukabe", name: "ピーアーク春日部", area: "県東", city: "春日部市" },
  { id: "yasuda-yashio", name: "やすだ八潮", area: "県東", city: "八潮市" },
  { id: "yasuda-misato", name: "やすだ三郷", area: "県東", city: "三郷市" },
  { id: "mega-koshigaya", name: "メガガイア越谷大里", area: "県東", city: "越谷市" },
  { id: "sap-soka", name: "SAP草加", area: "県東", city: "草加市" },
  { id: "daiei-washimiya", name: "ダイエー鷲宮", area: "県東", city: "久喜市" },

  { id: "maruhan-kawagoe", name: "マルハン川越", area: "県西", city: "川越市", address: "埼玉県川越市中台2-5-8", hours: "10:00-22:45", slots20: 452, specialDays: ["2のつく日"] },
  { id: "maruhan-kiyokawa", name: "マルハン清河寺", area: "県西", city: "川越市", specialDays: ["1のつく日"] },
  { id: "maruhan-iruma", name: "マルハン入間", area: "県西", city: "入間市" },
  { id: "maruhan-tokorozawa", name: "マルハン所沢", area: "県西", city: "所沢市" },
  { id: "palazzo-kawagoe", name: "パラッツォ川越", area: "県西", city: "川越市", specialDays: ["2のつく日"] },
  { id: "megagarden-tokorozawa", name: "メガガーデン所沢スロット館", area: "県西", city: "所沢市", specialDays: ["2のつく日", "8のつく日", "月ゾロ目"] },
  { id: "newgrand-shintokorozawa", name: "ニューグランド新所沢", area: "県西", city: "所沢市" },
  { id: "garden-kamifukuoka", name: "ガーデンスロット上福岡", area: "県西", city: "ふじみ野市", slots20: 315, specialDays: ["2のつく日", "8のつく日"] },
  { id: "newcrown-kawagoe2", name: "ニュークラウン川越2号店", area: "県西", city: "川越市" },
  { id: "tomoe-kawagoe", name: "パールショップともえ川越", area: "県西", city: "川越市" },
  { id: "daiichi-kasumigaseki", name: "第一プラザ霞ヶ関", area: "県西", city: "川越市" },
  { id: "daiichi-sakado", name: "第一プラザ坂戸1000", area: "県西", city: "坂戸市", specialDays: ["旧イベ"] },
  { id: "daiichi-kasahata", name: "第一プラザ笠幡", area: "県西", city: "川越市" },
  { id: "bellcity-moroyama", name: "ベルシティ毛呂山", area: "県西", city: "毛呂山町" },
];

export const shopById = Object.fromEntries(shops.map((s) => [s.id, s]));

export function shopName(id: string) {
  return shopById[id]?.name ?? id;
}
