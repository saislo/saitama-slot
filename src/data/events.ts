import type { DayEvent } from "./types";

export const eventsByDate: Record<string, DayEvent[]> = {
  "2026-12-25": [
    { shopId: "grandgarden-ageo", tags: [{ cat: "renew", text: "グランドオープン" }] },
  ],
  "2026-12-24": [
    { shopId: "towers-okegawa", tags: [{ cat: "anniv", text: "周年日（2010年グランドオープン）" }] },
    { shopId: "grandgarden-yashio", tags: [{ cat: "visit", text: "スロパチガール来店S" }, { cat: "visit", text: "スロパチガール来店P" }, { cat: "event", text: "週刊りみっとくん" }, { cat: "other", text: "グランド応援女子・連日リザルト" }, { cat: "other", text: "スロット超絶100ローテ（12/21〜12/27）" }] },
    { shopId: "garden-kasukabe", tags: [{ cat: "anniv", text: "月周年日（毎月24日）" }, { cat: "event", text: "スロトレ調査団《エニグマ》" }, { cat: "visit", text: "天草ヤスヲ来店" }, { cat: "visit", text: "くろむ来店" }] },
    { shopId: "jamfriend-asaka", tags: [{ cat: "day", text: "4のつく日" }] },
    { shopId: "peark-soka", tags: [{ cat: "event", text: "サキドリ来店取材" }] },
    { shopId: "gordon-nishikawaguchi", tags: [{ cat: "event", text: "推し機種ガチ取材" }] },
    { shopId: "pachinko-kisai", tags: [{ cat: "event", text: "スロットモンスター取材（クリモンパレード）" }] },
    { shopId: "peark-matsubara", tags: [{ cat: "visit", text: "スロパチ来店 for 埼玉" }, { cat: "event", text: "超パチンコ大好き取材" }] },
    { shopId: "garden-kawaguchi-angyo", tags: [{ cat: "event", text: "TRIBE来店取材" }, { cat: "other", text: "仰天月間・毎日全系" }, { cat: "other", text: "月間オススメ：東京喰種 / 週間オススメ：乙女5・L炎炎2・新鬼3" }] },
    { shopId: "garden-kawaguchi-kitaharadai", tags: [{ cat: "visit", text: "ぱちニートにの来店" }, { cat: "visit", text: "えりな来店" }, { cat: "other", text: "リニューアルオープン初日（スロット254台へ増台）" }, { cat: "other", text: "オンライン抽選9:30締切（500名まで）" }] },
    { shopId: "garden-kitayono", tags: [{ cat: "visit", text: "リルスロ連続来店 3日目（のあ・わむ来店）" }, { cat: "event", text: "オーダー来店取材" }] },
    { shopId: "jalan-takesato", tags: [{ cat: "visit", text: "みーたす来店" }, { cat: "other", text: "抽選9:49〜" }, { cat: "visit", text: "花野苺来店" }] },
    { shopId: "garden-kitatoda", tags: [{ cat: "anniv", text: "12月周年月間" }] },
    { shopId: "maruhan-kawagoe", tags: [{ cat: "day", text: "4のつく日" }, { cat: "other", text: "BIG FoFo" }, { cat: "event", text: "神威の極（3日連続取材2日目）" }] },
    { shopId: "garden-nishiurawa", tags: [{ cat: "visit", text: "橘リノ来店" }] },
    { shopId: "garden-okegawa", tags: [{ cat: "event", text: "PREMIUM来店取材（初開催）" }, { cat: "anniv", text: "12/27周年日に向けて注目" }] },
    { shopId: "shogun-yono", tags: [{ cat: "event", text: "クロロ調査隊SUPERトリプルS" }, { cat: "day", text: "4のつく日" }] },
    { shopId: "million-asaka", tags: [{ cat: "event", text: "でちゃう!取材（禅）" }] },
    { shopId: "lacarta-omiya", tags: [{ cat: "visit", text: "つきのぱる来店（生配信あり）" }, { cat: "other", text: "最新台大量導入の超大型新装" }, { cat: "anniv", text: "12月周年月間" }] },
    { shopId: "daiichi-kasumigaseki", tags: [{ cat: "visit", text: "南野みみ来店" }] },
    { shopId: "peark-asaka", tags: [{ cat: "other", text: "リアルシックス注目期間" }] },
    { shopId: "peark-koshigaya", tags: [{ cat: "event", text: "AVA来店取材 蓮★★★" }, { cat: "event", text: "週刊りみっとくん" }] },
    { shopId: "peark-yatsuka", tags: [{ cat: "event", text: "AVA来店取材in谷塚" }, { cat: "event", text: "週刊りみっとくん" }] },
    { shopId: "palazzo-misato", tags: [{ cat: "other", text: "副店長の山菜ポスター掲載" }] },
    { shopId: "gardenplus-tokorozawa", tags: [{ cat: "other", text: "新装開店2日目（バジリスクⅣ3台・ブルーリフレクション帝・SAOⅡ・番長番付4台へ増台）" }] },
  ],
  "2026-12-23": [
    { shopId: "niraku-hanyu", tags: [{ cat: "event", text: "ナインピース" }, { cat: "other", text: "初開催" }] },
    { shopId: "bellcity-fukaya", lottery: "85", tags: [{ cat: "visit", text: "スロパチステーション来店 for 埼玉" }, { cat: "other", text: "朝10時オープン・抽選開始9時40分" }, { cat: "other", text: "一般入場17人" }] },

    { shopId: "maruhan-kawaguchi", tags: [{ cat: "anniv", text: "周年月間" }, { cat: "other", text: "鹿浜時代ポスター・フジヤマの推し機種に寄せる可能性" }] },
    { shopId: "garden-kitatoda", lottery: "75", tags: [{ cat: "event", text: "共闘" }] },
    { shopId: "garden-kitaasaka", lottery: "56", tags: [{ cat: "event", text: "青い燦然" }] },
    { shopId: "peaks-zero", lottery: "327", tags: [{ cat: "anniv", text: "20周年" }, { cat: "event", text: "アルティメットCG調査隊" }, { cat: "event", text: "天草超絶ホール応援団" }, { cat: "visit", text: "天草ヤスヲ来店" }] },
    { shopId: "yasuda-asaka", lottery: "115", tags: [{ cat: "event", text: "天草覇道ホール応援団" }, { cat: "other", text: "一般入場52名" }] },

    { shopId: "grandgarden-yashio", lottery: "約200", tags: [{ cat: "visit", text: "スロパチガール来店" }, { cat: "other", text: "周年からスロパチへ" }, { cat: "event", text: "週刊りみっとくん" }, { cat: "other", text: "グランド応援女子・連日リザルト" }] },
    { shopId: "rakuen-minamikoshigaya", lottery: "64", tags: [{ cat: "event", text: "スロトレ調査団 追撃（初開催）" }, { cat: "other", text: "一般入場55名" }] },
    { shopId: "kicona-soka", lottery: "208", tags: [{ cat: "anniv", text: "5周年（SINCE 2021.12.23）" }, { cat: "event", text: "天草覇道ホール応援団" }, { cat: "visit", text: "苺ゆい・万太郎・てんてん トリプル来店" }, { cat: "other", text: "良番は北斗 or グールへ" }, { cat: "other", text: "ネオアイムジャグラーおすすめ週間初日" }] },

    { shopId: "maruhan-iruma", lottery: "774", tags: [{ cat: "anniv", text: "16周年" }, { cat: "anniv", text: "周年月間" }, { cat: "other", text: "オンライン抽選受付869名まで打ち切り（受付8:00〜9:30）" }, { cat: "other", text: "10:00オープン" }] },
    { shopId: "maruhan-kawagoe", tags: [{ cat: "other", text: "BIG THANK YOU" }, { cat: "event", text: "極取材3連戦初日" }, { cat: "other", text: "3台並び本数アップに期待" }, { cat: "event", text: "業火の極" }, { cat: "day", text: "3のつく日" }] },
    { shopId: "maruhan-kiyokawa", lottery: "38", tags: [{ cat: "other", text: "BIG THANK YOU" }, { cat: "other", text: "3台並びは意識" }] },

    { shopId: "slg-gyoda", tags: [{ cat: "event", text: "超トロフィーコレクター" }] },
    { shopId: "niraku-kounosu-nakai", tags: [{ cat: "event", text: "回胴アドベンチャー" }, { cat: "event", text: "スロッター×ワールド" }] },
    { shopId: "niraku-kitamoto-fukai", tags: [{ cat: "event", text: "シーサ。の勝ち活取材" }] },
    { shopId: "garden-kitayono", tags: [{ cat: "event", text: "天草覇道ホール応援団" }, { cat: "visit", text: "リルスロ来店" }] },
    { shopId: "garden-nishiurawa", tags: [{ cat: "visit", text: "みたむらみたむ来店" }] },
    { shopId: "peark-asaka", tags: [{ cat: "other", text: "リアルシックス注目期間" }] },
    { shopId: "peark-soka", tags: [{ cat: "event", text: "サキドリ来店取材" }] },
    { shopId: "peark-koshigaya", tags: [{ cat: "event", text: "週刊りみっとくん" }, { cat: "event", text: "AVA来店取材 蓮★★★" }] },
    { shopId: "peark-matsubara", tags: [{ cat: "event", text: "THE対抗取材" }, { cat: "event", text: "スロット大好き来店取材in松原" }] },
    { shopId: "kicona-ogishima", tags: [{ cat: "anniv", text: "周年日" }] },
    { shopId: "sds-iruma", lottery: "96", tags: [{ cat: "visit", text: "スロパチ来店for埼玉" }, { cat: "renew", text: "大型新台入替初日" }, { cat: "other", text: "感謝サンキュー・10時開店" }, { cat: "other", text: "オンライン抽選96人・実入場64人・一般43人" }] },
    { shopId: "newcrown-kawagoe2", lottery: "30", tags: [{ cat: "gift", text: "スロパチアワード（景品入荷）" }] },
    { shopId: "prego-tokorozawa", tags: [{ cat: "visit", text: "ひととせなつみ来店" }] },
    { shopId: "mu-kawaguchishiba", lottery: "72", tags: [{ cat: "day", text: "3のつく日" }] },
    { shopId: "daiichi-nishiurawa", lottery: "18", tags: [{ cat: "other", text: "抽選人数報告" }] },
  ],
  "2026-12-22": [
    { shopId: "lacarta-kamisato", tags: [{ cat: "anniv", text: "周年日" }] },
    { shopId: "slg-gyoda", tags: [{ cat: "event", text: "皇帝のリアル" }] },
    { shopId: "niraku-hanyu", tags: [{ cat: "event", text: "ニラクリサーチ" }] },
    { shopId: "niraku-kazo-aitai", tags: [{ cat: "event", text: "回胴アドベンチャー" }] },
    { shopId: "ds-hanazono", tags: [{ cat: "renew", text: "大型新台入替" }, { cat: "anniv", text: "周年月間第2弾" }] },
    { shopId: "sds-kumagaya", tags: [{ cat: "renew", text: "大型新台入替" }] },
    { shopId: "ds-hanyu", tags: [{ cat: "other", text: "新台入替" }] },
    { shopId: "sds-kamisato", tags: [{ cat: "other", text: "新台入替" }] },
    { shopId: "navi-hanyu", tags: [{ cat: "other", text: "新台入替" }] },

    { shopId: "lg-ageo", tags: [{ cat: "event", text: "BIG IMPACT NEO" }, { cat: "event", text: "ザ・セカンド取材" }] },
    { shopId: "rakuen-omiya", lottery: "318", tags: [{ cat: "event", text: "でちゃう!取材（蹴）" }, { cat: "day", text: "ゾロ目の日" }, { cat: "visit", text: "でちゃう編集部来店（青海ほっけ）" }] },
    { shopId: "garden-kitayono", lottery: "350", tags: [{ cat: "renew", text: "リニューアルオープン初日" }, { cat: "renew", text: "新装開店" }, { cat: "other", text: "新企画「らうんど3」始動" }, { cat: "event", text: "アルティメットCG調査隊" }, { cat: "visit", text: "辻ヤスシさん生配信" }, { cat: "visit", text: "あむむさん＆押手まりさんW来店" }, { cat: "day", text: "2の日は特定日" }] },
    { shopId: "lacarta-omiya", tags: [{ cat: "anniv", text: "周年月間" }, { cat: "day", text: "ゾロ目日「超」強化" }, { cat: "event", text: "浦和店合同Wトリガー" }, { cat: "event", text: "大宮のシンデレラは私たち" }] },
    { shopId: "arena-iwatsuki", tags: [{ cat: "anniv", text: "21周年" }, { cat: "event", text: "天下無双取材" }, { cat: "event", text: "Royal取材" }, { cat: "event", text: "TPO" }, { cat: "visit", text: "工藤舞さん＆工藤のぞみさん来店" }] },
    { shopId: "garden-higashiurawa", lottery: "19", tags: [{ cat: "event", text: "ダブルブッキング取材" }, { cat: "event", text: "スロトレ調査団 LAST CODE" }, { cat: "other", text: "今年最後の開催" }] },

    { shopId: "maruhan-kawaguchi", tags: [{ cat: "renew", text: "新装開店" }, { cat: "other", text: "誕生日記念日まつわり" }] },
    { shopId: "garden-kitatoda", lottery: "118", tags: [{ cat: "event", text: "四賢者" }, { cat: "anniv", text: "周年月間" }, { cat: "renew", text: "地下フロア新装開店" }, { cat: "visit", text: "木村魚拓・Ayasi・神谷玲子来店" }] },
    { shopId: "garden-kitaasaka", lottery: "105", tags: [{ cat: "day", text: "2の日" }, { cat: "renew", text: "新台入替" }, { cat: "renew", text: "スロット増台第2弾" }] },
    { shopId: "garden-kawaguchi-angyo", lottery: "100", tags: [{ cat: "day", text: "旧イベ" }, { cat: "renew", text: "新装開店" }, { cat: "event", text: "裏驚愕取材" }, { cat: "anniv", text: "新！仰天月間" }, { cat: "other", text: "毎日全系" }] },
    { shopId: "garden-nishiurawa", lottery: "85", tags: [{ cat: "anniv", text: "周年月間" }, { cat: "other", text: "ヴヴヴ週間オススメ" }, { cat: "visit", text: "みたむらみたむさん来店" }] },
    { shopId: "pia-kawaguchi", tags: [{ cat: "day", text: "旧イベント日（ゾロ目の日）" }, { cat: "anniv", text: "周年月間" }, { cat: "event", text: "S級ホール調査-極-" }, { cat: "event", text: "超ちゅんげー玉調査隊" }, { cat: "other", text: "新台入替" }] },
    { shopId: "palazzo-warabi", tags: [{ cat: "event", text: "悪魔のリアル" }, { cat: "anniv", text: "創業月間" }, { cat: "renew", text: "新装開店" }] },
    { shopId: "gordon-nishikawaguchi", lottery: "150", tags: [{ cat: "visit", text: "スロパチガール来店S" }, { cat: "visit", text: "スロパチガール来店P" }, { cat: "event", text: "推し機種ガチ取材P" }] },
    { shopId: "yasuda-toda", tags: [{ cat: "visit", text: "道井悠来店" }, { cat: "event", text: "ヒカルの一挙両得" }] },
    { shopId: "million-asaka", tags: [{ cat: "visit", text: "でちゃう!女子取材来店" }, { cat: "event", text: "KICK THE MILLION" }] },
    { shopId: "palazzo-hatogaya", lottery: "299", tags: [{ cat: "day", text: "2のつく日" }] },

    { shopId: "maruhan-washimiya", tags: [{ cat: "day", text: "2のつく日" }, { cat: "gift", text: "賞品入荷" }, { cat: "other", text: "爪痕ポスター（マルハン行こうぜ！）" }, { cat: "other", text: "新台入替（LバジリスクⅣ 9台ほか）" }] },
    { shopId: "lg-satte", tags: [{ cat: "event", text: "皇帝のリアル" }] },
    { shopId: "rakuen-minamikoshigaya", tags: [{ cat: "visit", text: "くろいけもみみ来店" }, { cat: "day", text: "ゾロ目の日" }] },
    { shopId: "garden-kasukabe", tags: [{ cat: "other", text: "新台入替（バジリスク4導入）" }, { cat: "event", text: "スロトレ調査団 エニグマ" }] },
    { shopId: "grandgarden-yashio", tags: [{ cat: "anniv", text: "本周年日" }, { cat: "renew", text: "超大型新装開店" }, { cat: "visit", text: "ナツ美・スロミックエイキ・ロギー・最強の庄田来店" }, { cat: "other", text: "スロット超絶100ローテ" }] },
    { shopId: "palazzo-misato", lottery: "135", tags: [{ cat: "visit", text: "HYO./マコト来店" }] },
    { shopId: "peark-soka", lottery: "126", tags: [{ cat: "visit", text: "スロパチ来店(🟧)" }, { cat: "event", text: "シンを問う" }, { cat: "visit", text: "トラマツ来店" }] },
    { shopId: "peark-koshigaya", lottery: "72", tags: [{ cat: "event", text: "AVA来店取材 蓮★★★" }] },
    { shopId: "peark-yatsuka", tags: [{ cat: "event", text: "五目釣り取材" }] },
    { shopId: "peark-kasukabe", tags: [{ cat: "event", text: "全力来店取材" }] },
    { shopId: "yasuda-yashio", tags: [{ cat: "visit", text: "橘アンジュ来店" }, { cat: "event", text: "ヒカルの一挙両得" }, { cat: "event", text: "やすパチ取材・極" }] },
    { shopId: "yasuda-misato", tags: [{ cat: "visit", text: "天草覇道ホール応援団来店（初）" }, { cat: "renew", text: "スロ増台＆新装開店" }, { cat: "event", text: "ヒカルの一挙両得" }] },
    { shopId: "mega-koshigaya", lottery: "113", tags: [{ cat: "visit", text: "えみり来店" }] },
    { shopId: "sap-soka", lottery: "86", tags: [{ cat: "event", text: "まいったぁ⤴まいったぁ⤵" }] },

    { shopId: "maruhan-kawagoe", lottery: "355", tags: [{ cat: "day", text: "2のつく日" }, { cat: "day", text: "ニブイチの日" }, { cat: "event", text: "半転全昇" }, { cat: "renew", text: "新装開店" }, { cat: "renew", text: "スロット増台" }] },
    { shopId: "maruhan-kiyokawa", lottery: "51", tags: [{ cat: "renew", text: "新装開店" }] },
    { shopId: "maruhan-iruma", tags: [{ cat: "renew", text: "新装開店" }] },
    { shopId: "maruhan-tokorozawa", lottery: "82", tags: [{ cat: "renew", text: "新装開店初日" }, { cat: "event", text: "ナインピース" }, { cat: "gift", text: "賞品入荷" }, { cat: "other", text: "ヴヴヴ2オススメ月間" }] },
    { shopId: "palazzo-kawagoe", lottery: "110", tags: [{ cat: "event", text: "ハーフテン初開催" }, { cat: "day", text: "2のつく日（特定日）" }, { cat: "other", text: "新台入替（バジリスクⅣ 8台導入）" }] },
    { shopId: "megagarden-tokorozawa", lottery: "約170", tags: [{ cat: "day", text: "月ゾロ目" }, { cat: "day", text: "2のつく日" }, { cat: "other", text: "本気卍POP掲載" }, { cat: "renew", text: "両館新装開店" }, { cat: "visit", text: "よっしー来店" }] },
    { shopId: "newgrand-shintokorozawa", tags: [{ cat: "event", text: "Nスロ来店取材" }] },
    { shopId: "garden-kamifukuoka", lottery: "22", tags: [{ cat: "day", text: "2の日" }, { cat: "renew", text: "新台入替" }, { cat: "renew", text: "20円スロット増台で全315台へ" }] },
    { shopId: "newcrown-kawagoe2", lottery: "30", tags: [{ cat: "event", text: "感謝9DAYS" }, { cat: "other", text: "新台入替" }, { cat: "event", text: "ビンゴセレクション-S-" }] },
    { shopId: "tomoe-kawagoe", lottery: "105", tags: [{ cat: "other", text: "抽選実施" }] },
    { shopId: "daiichi-kasumigaseki", lottery: "34", tags: [{ cat: "other", text: "抽選実施" }] },
    { shopId: "ageo-uno", lottery: "29", tags: [{ cat: "other", text: "時差開店" }] },
  ],
  "2026-12-21": [
    { shopId: "slg-gyoda", lottery: "約600", tags: [{ cat: "other", text: "抽選実施" }] },
    { shopId: "maruhan-fukaya", lottery: "30", tags: [{ cat: "day", text: "1のつく日" }, { cat: "gift", text: "ニャンギラス賞品入荷" }] },
    { shopId: "maruhan-kamisato", lottery: "31", tags: [{ cat: "other", text: "抽選実施" }] },
    { shopId: "lg-ageo", lottery: "113", tags: [{ cat: "other", text: "抽選実施" }] },
    { shopId: "ageo-uno", lottery: "117", tags: [{ cat: "day", text: "1のつく日" }, { cat: "event", text: "超キノコ狩り2nd" }] },
    { shopId: "garden-nishiurawa", lottery: "32", tags: [{ cat: "other", text: "抽選実施" }] },
    { shopId: "garden-kitatoda", lottery: "10", tags: [{ cat: "other", text: "抽選実施" }] },
    { shopId: "maruhan-washimiya", tags: [{ cat: "day", text: "1のつく日" }, { cat: "gift", text: "ニャンギラス賞品入荷" }] },
    { shopId: "daiei-washimiya", lottery: "120", tags: [{ cat: "event", text: "プレミアムダイエーリサーチ" }] },
    { shopId: "peark-soka", lottery: "65", tags: [{ cat: "other", text: "抽選実施" }] },
    { shopId: "peark-koshigaya", lottery: "27", tags: [{ cat: "other", text: "抽選実施" }] },
    { shopId: "maruhan-kawagoe", lottery: "190", tags: [{ cat: "other", text: "抽選実施" }] },
    { shopId: "maruhan-kiyokawa", lottery: "77", tags: [{ cat: "day", text: "1のつく日" }] },
    { shopId: "maruhan-iruma", lottery: "56", tags: [{ cat: "other", text: "抽選実施" }] },
    { shopId: "maruhan-tokorozawa", lottery: "40", tags: [{ cat: "other", text: "抽選実施" }] },
    { shopId: "bellcity-moroyama", lottery: "58", tags: [{ cat: "other", text: "抽選実施" }] },
    { shopId: "daiichi-kasahata", lottery: "11", tags: [{ cat: "other", text: "抽選実施" }] },
    { shopId: "daiichi-sakado", tags: [{ cat: "day", text: "旧イベ" }] },
    { shopId: "daiichi-kasumigaseki", tags: [{ cat: "day", text: "旧イベ" }] },
  ],
};

export const listedDates = Object.keys(eventsByDate).sort();

export function eventsOn(date: string) {
  return eventsByDate[date] ?? [];
}

export function eventHistory(shopId: string) {
  return listedDates
    .flatMap((date) => {
      const hit = eventsByDate[date].find((e) => e.shopId === shopId);
      return hit ? [{ date, ...hit }] : [];
    })
    .reverse();
}
