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
  { date: "2026-12-31", kind: "note", title: "スーパーライブガーデン行田 営業時間", detail: "12/31は10:00開店・遊技終了20:00。12/28〜30、1/1〜3は10:00開店・遊技終了22:45。", shopId: "slg-gyoda", sourceUrl: "https://www.p-world.co.jp/saitama/live-gyouda.htm" },
  { date: "2026-12-31", kind: "note", title: "ライブガーデン上尾 営業時間", detail: "12/31は10:00開店・遊技終了20:00。12/28〜30、1/1〜3は10:00開店・遊技終了22:50。", shopId: "lg-ageo", sourceUrl: "https://www.p-world.co.jp/saitama/live-ageo-s.htm" },
  { date: "2026-12-31", kind: "note", title: "やすだ東大宮 営業時間", detail: "年末年始も通常通り10:00〜23:00営業（遊技終了22:45）", shopId: "yasuda-higashiomiya" },
  { date: "2026-12-31", kind: "note", title: "ニューアサヒ東松山 営業時間", detail: "12/31は11:00〜18:00（会員延長18:30）、抽選10:00締切。12/31以降は店頭入場抽選。1/1は13:00〜22:00（会員延長22:30）、抽選12:00締切。1/2・1/3は11:00〜22:00（会員延長22:30）、抽選10:00締切。", shopId: "newasahi-higashimatsuyama", sourceUrl: "https://www.p-world.co.jp/saitama/asahi-higasimatuyama.htm" },
  { date: "2026-12-31", kind: "note", title: "やすだ戸田 営業時間", detail: "年末年始も通常通り10:00〜23:00営業（遊技終了22:45）", shopId: "yasuda-toda" },
  { date: "2026-12-31", kind: "note", title: "やすだ三郷 営業時間", detail: "年末年始も通常通り10:00〜23:00営業（遊技終了22:45）", shopId: "yasuda-misato" },
  { date: "2026-12-31", kind: "note", title: "ダイナム羽生 営業時間", detail: "年末年始も休まず平常通り10:00〜23:00営業（遊技終了22:40、貯玉終了22:50）", shopId: "dynam-hanyu" },
  { date: "2026-12-31", kind: "note", title: "ピーアーク越谷 営業時間", detail: "年末年始も営業時間の変更なし。10:00〜22:45", shopId: "peark-koshigaya" },
  { date: "2026-12-31", kind: "note", title: "アリーナ桶川 時短営業", detail: "12/31は10:00〜21:00。12/30、1/1、1/2、1/3は10:00〜22:45。31日のみ延長遊技なし。", shopId: "arena-okegawa", sourceUrl: "https://www.p-world.co.jp/saitama/alpha.htm" },
  { date: "2026-12-31", kind: "note", title: "アリーナ岩槻本店 時短営業", detail: "12/31は10:00〜21:00。12/30、1/1、1/2、1/3は10:00〜22:45。31日のみ延長遊技なし。", shopId: "arena-iwatsuki", sourceUrl: "https://www.p-world.co.jp/saitama/arina.htm" },
  { date: "2026-12-31", kind: "note", title: "アリーナ美女木 時短営業", detail: "12/31は10:00〜21:00。12/30、1/1、1/2、1/3は10:00〜22:45。31日のみ延長遊技なし。", shopId: "arena-bijogi", sourceUrl: "https://www.p-world.co.jp/saitama/arena-bijyogi.htm" },
  { date: "2026-12-31", kind: "note", title: "平方夢らんど 時短営業", detail: "12/31は10:00〜21:00。12/29、12/30、1/1、1/2、1/3は10:00〜22:45。", shopId: "hirakata-yumeland", sourceUrl: "https://www.p-world.co.jp/saitama/h-yumeland.htm" },
  { date: "2026-12-31", kind: "note", title: "インタースクエア 時短営業", detail: "12/31は10:00〜21:00。1/1は10:00〜22:00。12/28〜30、1/2、1/3は10:00〜22:30。12/31と1/1はエキストラタイムなし。", shopId: "inter-square", sourceUrl: "https://www.p-world.co.jp/saitama/inter-square.htm" },
  { date: "2026-12-31", kind: "note", title: "キコーナ荻島 時短営業", detail: "12/31は10:00〜21:00（予定）。12/28〜30、1/1〜3は10:00〜22:40（予定）。", shopId: "kicona-ogishima", sourceUrl: "https://www.p-world.co.jp/saitama/kicona-ogishima.htm" },
  { date: "2026-12-31", kind: "note", title: "キコーナ草加 時短営業", detail: "12/31は10:00〜22:00（予定）。12/28〜30、1/1〜3は10:00〜22:30（予定）。", shopId: "kicona-soka", sourceUrl: "https://www.p-world.co.jp/saitama/soka-kicona.htm" },
  { date: "2026-12-31", kind: "note", title: "コトブキプラス大宮 時短営業", detail: "12/31は10:00〜22:00。12/30、1/1〜3は10:00〜22:45。", shopId: "kotobuki-omiya", sourceUrl: "https://www.p-world.co.jp/saitama/kotobuki.htm" },
  { date: "2026-12-31", kind: "note", title: "コトブキプラス中尾 時短営業", detail: "12/31は10:00〜22:00。12/30、1/1〜3は10:00〜22:45。12月31日のみ閉店時間が早くなります。", shopId: "kotobuki-nakao", sourceUrl: "https://www.p-world.co.jp/saitama/sigma-plaza.htm" },
  { date: "2026-12-31", kind: "note", title: "コトブキプラス新座 時短営業", detail: "12/31は10:00〜22:00。12/30、1/1〜3は10:00〜22:45。", shopId: "kotobuki-niiza", sourceUrl: "https://www.p-world.co.jp/saitama/kotobuki-niiza.htm" },
  { date: "2026-12-31", kind: "note", title: "コトブキプラスα新座 時短営業", detail: "12/31は10:00〜22:00。12/30、1/1〜3は10:00〜22:45。", sourceUrl: "https://www.p-world.co.jp/saitama/kotobuki-niiza2.htm" },
  { date: "2026-12-31", kind: "note", title: "コトブキプラス上峰 時短営業", detail: "12/31は10:00〜22:00。12/30、1/1〜3は10:00〜22:45。", shopId: "kotobuki-agemine", sourceUrl: "https://www.p-world.co.jp/saitama/kotobuki-uemine.htm" },
  { date: "2026-12-31", kind: "note", title: "コトブキプラス草加 時短営業", detail: "12/31は10時〜22時。12/30、1/1〜3は10時〜22時30分。31日のみ10時〜22時、その他の日は通常営業（10時〜22時30分）。", sourceUrl: "https://www.p-world.co.jp/saitama/kotobuki-shiguma.htm" },
  { date: "2026-12-31", kind: "note", title: "コトブキプラスα草加 時短営業", detail: "12/31は10時〜22時。12/30、1/1〜3は10時〜22時30分。31日のみ10時〜22時、その他の日は通常営業（10時〜22時30分）。", sourceUrl: "https://www.p-world.co.jp/saitama/kotobuki-souka.htm" },
  { date: "2026-12-31", kind: "note", title: "ミュー川口芝 時短営業", detail: "12/31は10:00〜21:00（会員延長遊技は21:10まで）。12/28〜30は通常営業。1/1より通常営業。", shopId: "mu-kawaguchishiba", sourceUrl: "https://www.p-world.co.jp/saitama/myu-kawaguchi.htm" },
  { date: "2026-12-31", kind: "note", title: "ミュー2 時短営業", detail: "12/31は10:00〜21:00（会員延長は21:10まで）。12/28〜30は通常営業。1/1より通常営業。", sourceUrl: "https://www.p-world.co.jp/saitama/myu-2.htm" },
  { date: "2026-12-31", kind: "note", title: "ミュー浦和西 時短営業", detail: "12/31は10:00〜21:00（会員延長は21:10まで）。12/28〜30は通常営業。1/1より通常営業。", shopId: "mu-urawanishi", sourceUrl: "https://www.p-world.co.jp/saitama/myu-urawanishi.htm" },
  { date: "2026-12-31", kind: "note", title: "スーパー夢らんど 時短営業", detail: "12/31は開店10:00、閉店21:00。12/30と1/1は通常営業。", shopId: "super-yumeland", sourceUrl: "https://www.p-world.co.jp/saitama/super-yumeland.htm" },
  { date: "2026-12-31", kind: "note", title: "内牧夢らんど 時短営業", detail: "12/31は開店10:00、閉店21:00。", shopId: "uchimaki-yumeland", sourceUrl: "https://www.p-world.co.jp/saitama/uchimaki-yumeland.htm" },
  { date: "2026-12-31", kind: "note", title: "かすかべ夢らんど 時短営業", detail: "12/31は開店10:00、閉店21:00。12/30と1/1は開店10:00、閉店22:50。", shopId: "kasukabe-yumeland", sourceUrl: "https://www.p-world.co.jp/saitama/kasukabe-yumeland.htm" },
  { date: "2026-12-31", kind: "note", title: "オータ志木駅前 時短営業", detail: "12/31は10:00〜21:00。", shopId: "ota-shiki", sourceUrl: "https://www.p-world.co.jp/saitama/ohta-shikiekimae.htm" },
  { date: "2026-12-31", kind: "note", title: "オータ川島 時短営業", detail: "12/31は21:00閉店。延長遊技なし。", shopId: "ota-kawajima", sourceUrl: "https://www.p-world.co.jp/saitama/hinotori.htm" },
  { date: "2026-12-31", kind: "note", title: "オータ桶川駅前 時短営業", detail: "12/31は10:00〜21:00。12/29、12/30、1/1〜4は10:00〜22:45。", shopId: "ota-okegawa", sourceUrl: "https://www.p-world.co.jp/saitama/ohta-okegawaekimae.htm" },
  { date: "2026-12-31", kind: "note", title: "グランドオータ熊谷本店 時短営業", detail: "12/31は21:00閉店。会員特典の延長遊技なし。", shopId: "grandota-kumagaya", sourceUrl: "https://www.p-world.co.jp/saitama/sun-shine.htm" },
  { date: "2026-12-31", kind: "note", title: "ライブガーデン幸手権現堂 時短営業", detail: "12/31は10:00開店・遊技終了20:00。12/28〜30、1/1〜3は10:00開店・遊技終了22:50。", shopId: "lg-satte", sourceUrl: "https://www.p-world.co.jp/saitama/livegarden.htm" },
  { date: "2026-12-31", kind: "note", title: "第一プラザ坂戸1000 時短営業", detail: "12/31は10:00〜21:00。12/28〜30、1/1〜3は10:00〜22:40。", shopId: "daiichi-sakado", sourceUrl: "https://www.p-world.co.jp/saitama/d-plaza-sakado1000.htm" },
  { date: "2026-12-31", kind: "note", title: "第一プラザ坂戸にっさい 時短営業", detail: "12/31は10:00開店、22:00閉店（延長遊技なし）。12/28〜30、1/1〜3は10:00開店、22:40閉店。", shopId: "daiichi-sakado-nissai", sourceUrl: "https://www.p-world.co.jp/saitama/d-plaza-sakado.htm" },
  { date: "2026-12-31", kind: "note", title: "第一プラザみずほ台 時短営業", detail: "12/31は10:00〜22:00（延長遊技なし）。1/1〜3は10:00〜22:40。", shopId: "daiichi-mizuhodai", sourceUrl: "https://www.p-world.co.jp/saitama/d-plaza-mizuhodai.htm" },
  { date: "2026-12-31", kind: "note", title: "エスタディオ東松山 時短営業", detail: "12/31は10:00開店、21:00閉店。大晦日以外は通常営業。1/2、1/3は10:00開店、22:45閉店。", shopId: "estadio-higashimatsuyama", sourceUrl: "https://www.p-world.co.jp/saitama/estadio-higashi.htm" },
  { date: "2026-12-31", kind: "note", title: "メガボックス東松山 時短営業", detail: "12/31は10:00〜21:00（延長遊技なし）。12/30、1/1〜3は10:00〜22:45。", shopId: "megabox-higashimatsuyama", sourceUrl: "https://www.p-world.co.jp/saitama/megabox.htm" },
  { date: "2026-12-31", kind: "note", title: "メガボックス北本 時短営業", detail: "12/31は閉店時間21時。1/1は通常営業、10時開店。", sourceUrl: "https://www.p-world.co.jp/saitama/megabox-k.htm" },
  { date: "2026-12-31", kind: "note", title: "メガボックス行田 時短営業", detail: "12/31は10時〜21時00分。12/29、12/30は10時〜22時45分。", sourceUrl: "https://www.p-world.co.jp/saitama/megabox-gyoda.htm" },
  { date: "2026-12-31", kind: "note", title: "メルヘンワールド鷲宮 時短営業", detail: "12/31は夜21時閉店。1/1は朝10時開店。", sourceUrl: "https://www.p-world.co.jp/saitama/meruhen.htm" },
  { date: "2026-12-31", kind: "note", title: "ナビ羽生 時短営業", detail: "12/31と1/1は10:00〜20:00。12/28〜30、1/2、1/3は10:00〜22:30。", shopId: "navi-hanyu", sourceUrl: "https://www.p-world.co.jp/saitama/navi-hanyu.htm" },
  { date: "2026-12-31", kind: "note", title: "Ｐ’ｓ－ＢＯＸ 時短営業", detail: "12/31は夜8時閉店。12/30まで通常営業。1/1から通常営業。通常営業時間は朝10時開店、夜10時閉店。", sourceUrl: "https://www.p-world.co.jp/saitama/ps-box.htm" },
  { date: "2026-12-31", kind: "note", title: "SAPみずほ台 時短営業", detail: "12/31は10:00〜21:00（短縮営業）。12/30、1/1〜3は10:00〜22:45。", shopId: "sap-mizuhodai", sourceUrl: "https://www.p-world.co.jp/saitama/sap-royal.htm" },
  { date: "2026-12-31", kind: "note", title: "SAP蒲生 時短営業", detail: "12/31は10:00〜21:00（短縮営業）。12/30、1/1〜3は10:00〜22:45。", shopId: "sap-gamo", sourceUrl: "https://www.p-world.co.jp/saitama/sapgamo.htm" },
  { date: "2026-12-31", kind: "note", title: "スコーピオン志木 時短営業", detail: "12/31と1/1は10:00〜21:00。12/29、12/30、1/2、1/3は10:00〜22:50。", shopId: "scorpion-shiki", sourceUrl: "https://www.p-world.co.jp/saitama/scorpion-s.htm" },
  { date: "2026-12-31", kind: "note", title: "ジャムフレンドクラブ朝霞 時短営業", detail: "12/31は10:00〜22:00（会員カードによる延長なし）。1/1は10:00〜22:40。1日から平常営業。", shopId: "jamfriend-asaka", sourceUrl: "https://www.p-world.co.jp/saitama/jam-asak.htm" },
  { date: "2026-12-31", kind: "note", title: "ボンボンクラブ江戸川 時短営業", detail: "12/31は10:00〜21:00。12/30、1/1、1/2は平常営業。告知は高州店・早稲田店・江戸川店。", shopId: "bonbon-edogawa", sourceUrl: "https://www.p-world.co.jp/saitama/bonbonclubedogawaten.htm" },
  { date: "2026-12-31", kind: "note", title: "ボンボンクラブ早稲田 時短営業", detail: "12/31は10:00〜21:00。12/30、1/1、1/2は平常営業。告知は高州店・早稲田店・江戸川店。", shopId: "bonbon-waseda", sourceUrl: "https://www.p-world.co.jp/saitama/bonbonclubwasedaten.htm" },
  { date: "2026-12-31", kind: "note", title: "ボンボンクラブ高州 時短営業", detail: "12/31は10:00〜21:00。12/30、1/1、1/2は平常営業。告知は高州店・早稲田店・江戸川店。", shopId: "bonbon-takasu", sourceUrl: "https://www.p-world.co.jp/saitama/bonbonclubwasedaten.htm" },
  { date: "2026-12-31", kind: "note", title: "スカイプラザ大井 時短営業", detail: "12/31と1/1は10:00〜21:00。12/29、12/30、1/2〜4は10:00〜22:50。", shopId: "skyplaza-oi", sourceUrl: "https://www.p-world.co.jp/saitama/skyplaza.htm" },
  { date: "2026-12-31", kind: "note", title: "スカイプラザ富士見 時短営業", detail: "12/31と1/1は10:00〜21:00。12/29、12/30、1/2、1/3は10:00〜22:50。", shopId: "skyplaza-fujimi", sourceUrl: "https://www.p-world.co.jp/saitama/skyplaza-fujimi.htm" },
  { date: "2026-12-31", kind: "note", title: "スカイプラザ川越 時短営業", detail: "12/31と1/1は10:00〜21:00。12/29、12/30、1/2〜4は10:00〜22:50。", shopId: "skyplaza-kawagoe", sourceUrl: "https://www.p-world.co.jp/saitama/amusementpark.htm" },
  { date: "2026-12-31", kind: "note", title: "一番舘新座 時短営業", detail: "12/31は10:00〜22:40、延長遊技は22:50まで。", shopId: "ichibankan-niiza", sourceUrl: "https://www.p-world.co.jp/saitama/ichibankan-niiza.htm" },
  { date: "2026-12-31", kind: "note", title: "ガーデン桶川 時短営業", detail: "12/31は10:00〜21:30。1/1〜1/3は10:00〜22:45。", shopId: "garden-okegawa", sourceUrl: "https://www.p-world.co.jp/saitama/gardenokegawa.htm" },
  { date: "2026-12-31", kind: "note", title: "ガーデン東大宮 時短営業", detail: "12/31は遊技終了21:30。1/1は10:00開店。1/1〜1/4は10時開店。", shopId: "garden-higashiomiya", sourceUrl: "https://www.p-world.co.jp/saitama/garden-higashiomiya.htm" },
  { date: "2026-12-31", kind: "note", title: "ガーデン与野本町 時短営業", detail: "12/31は10:00〜21:30。1/1〜1/3は10:00〜22:45。21:30での閉店は両館対象。", shopId: "garden-yonohonmachi", sourceUrl: "https://www.p-world.co.jp/saitama/garden02.htm" },
  { date: "2026-12-31", kind: "note", title: "ガーデンプラス所沢 時短営業", detail: "12/31は10:00〜21:30。1/1〜1/3は10:00〜22:40。", shopId: "gardenplus-tokorozawa", sourceUrl: "https://www.p-world.co.jp/saitama/gplus-tokorozaw.htm" },
  { date: "2026-12-31", kind: "note", title: "ニューダイエイ 時短営業", detail: "12/31と1/1は10:00〜21:00。12/30、1/2、1/3は10:00〜22:40。31日・1日は延長遊技サービスなし。", shopId: "newdaiei", sourceUrl: "https://www.p-world.co.jp/saitama/new-daiei.htm" },
  { date: "2026-12-31", kind: "note", title: "ニューダイエイ3 時短営業", detail: "12/31と1/1は10:00〜21:00。12/30、1/2、1/3は10:00〜22:40。12/31と1/1は遊技時間延長サービスなし。", shopId: "newdaiei3", sourceUrl: "https://www.p-world.co.jp/saitama/new-daiei3.htm" },
  { date: "2026-12-31", kind: "note", title: "上尾UNO 時短営業", detail: "12/31は21:00まで。1/1は10時開店。", shopId: "ageo-uno", sourceUrl: "https://www.p-world.co.jp/saitama/1110uno.htm" },
  { date: "2026-12-31", kind: "note", title: "北上尾UNO 時短営業", detail: "12/31は21:00まで。1/1は10時開店。", shopId: "kitaageo-uno", sourceUrl: "https://www.p-world.co.jp/saitama/1112uno.htm" },
  { date: "2026-12-31", kind: "note", title: "朝霞UNO 時短営業", detail: "12/31は21:00まで。1/1は10時開店。", shopId: "asaka-uno", sourceUrl: "https://www.p-world.co.jp/saitama/2030uno.htm" },
  { date: "2026-12-31", kind: "note", title: "アリーナふじみ野 時短営業", detail: "12/31は10時開店、21時閉店。", shopId: "arena-fujimino", sourceUrl: "https://www.p-world.co.jp/saitama/arena-fujimino.htm" },
  { date: "2026-12-31", kind: "note", title: "コンサートホール北浦和 時短営業", detail: "12/31は21:00閉店。12/30、1/1、1/2は通常営業。", shopId: "concert-kitaurawa", sourceUrl: "https://www.p-world.co.jp/saitama/concerthall-kitaurawa.htm" },
  { date: "2026-12-31", kind: "note", title: "コンサートホール蓮田 時短営業", detail: "12/31は10:00〜21:00（遊技終了20:45）。12/30、1/1、1/2は10:00〜23:00（遊技終了22:45）。", shopId: "concert-hasuda", sourceUrl: "https://www.p-world.co.jp/saitama/concerthall-hasuda.htm" },
  { date: "2026-12-31", kind: "note", title: "コンサートホール岩槻 時短営業", detail: "12/31は10:00〜21:00（遊技終了20:45）。12/30、1/1、1/2は10:00〜23:00（遊技終了22:45）。", shopId: "concert-iwatsuki", sourceUrl: "https://www.p-world.co.jp/saitama/concerthall-iwatsuki.htm" },
  { date: "2026-12-31", kind: "note", title: "コンサートホール上尾 時短営業", detail: "12/31は10:00〜21:00（遊技終了20:45）。12/30、1/1、1/2は10:00〜23:00（遊技終了22:45）。", shopId: "concert-ageo", sourceUrl: "https://www.p-world.co.jp/saitama/concerthall-ageo.htm" },
  { date: "2026-12-31", kind: "note", title: "ジャラン川口弥平 時短営業", detail: "12/31は21時閉店。延長遊技なし。21時まで遊技可能。", shopId: "jalan-kawaguchi-yabei", sourceUrl: "https://www.p-world.co.jp/saitama/jaran-kawaguchiyahei.htm" },
  { date: "2026-12-31", kind: "note", title: "ジャラン川口峯 時短営業", detail: "1/1〜1/3は10:00〜22:40。", shopId: "jalan-kawaguchi-mine", sourceUrl: "https://www.p-world.co.jp/saitama/jaran-mine.htm" },
  { date: "2026-12-31", kind: "note", title: "コトブキプラスα中尾 時短営業", detail: "12/31は10:00〜22:00。12/30、1/1〜3は10:00〜22:45。12月31日のみ閉店時間が早くなります。", sourceUrl: "https://www.p-world.co.jp/saitama/kotobuki-nakao.htm" },
  { date: "2026-12-31", kind: "note", title: "コトブキプラス新都心 時短営業", detail: "12/31は10:00〜22:00。12/30、1/1〜1/3は10:00〜22:40。", shopId: "kotobuki-shintoshin", sourceUrl: "https://www.p-world.co.jp/saitama/kotobuki-st.htm" },
  { date: "2026-12-31", kind: "note", title: "コトブキプラスαさいたま新都心 時短営業", detail: "12/31は10:00〜22:00。12/30、1/1〜1/3は10:00〜22:40。", sourceUrl: "https://www.p-world.co.jp/saitama/kotobuki-st2.htm" },
  { date: "2026-12-31", kind: "note", title: "T-NET南越谷1号店・2号店 時短営業", detail: "12/31は10:00〜21:00。1/1〜1/3は10:00〜22:45。", shopId: "tnet-minamikoshigaya", sourceUrl: "https://www.p-world.co.jp/saitama/tnet-mk12.htm" },
  { date: "2026-12-31", kind: "note", title: "T-NETせんげん台 時短営業", detail: "12/31は10:00〜21:00。1/1〜1/3は10:00〜22:45。", shopId: "tnet-sengendai", sourceUrl: "https://www.p-world.co.jp/saitama/tnet-sd.htm" },
  { date: "2026-12-31", kind: "note", title: "ニューヨーク 時短営業", detail: "12/31は10:00〜21:00。12/30、1/1〜1/4は10:00〜22:30。", shopId: "newyork-saitama", sourceUrl: "https://www.p-world.co.jp/saitama/newyork-huny.htm" },
  { date: "2026-12-31", kind: "note", title: "ニューヨークP-1 時短営業", detail: "12/31と1/1は10:00〜21:00。12/30、1/2〜1/4は10:00〜22:30。", shopId: "newyork-p1", sourceUrl: "https://www.p-world.co.jp/saitama/newyork-p-1.htm" },
  { date: "2026-12-31", kind: "note", title: "ミリオン和光パチンコ館 時短営業", detail: "12/31と1/1は10:00開店、20:00閉店。2日以降は通常の開閉店時間で営業。", shopId: "million-wako15", sourceUrl: "https://www.p-world.co.jp/saitama/m15.htm" },
  { date: "2026-12-31", kind: "note", title: "ニューひかり 時短営業", detail: "12/31と1/1は10:00〜21:00。延長遊技不可。12/28〜30、1/2、1/3は10:00〜22:30。", shopId: "newhikari-honten", sourceUrl: "https://www.p-world.co.jp/saitama/new-hikari.htm" },
  { date: "2026-12-31", kind: "note", title: "アクアージュ 時短営業", detail: "12/31は10:00開店、遊技終了20:00。12/28〜30、1/1〜1/3は10:00開店、遊技終了22:45。", shopId: "aquage-kawagoe", sourceUrl: "https://www.p-world.co.jp/saitama/aquage.htm" },
  { date: "2026-12-31", kind: "note", title: "将軍与野 時短営業", detail: "12/31は20:00閉店。1/1は通常営業。", shopId: "shogun-yono", sourceUrl: "https://www.p-world.co.jp/saitama/shogun-yono.htm" },
  { date: "2026-12-31", kind: "note", title: "パーラーEX滑川 時短営業", detail: "12/31と1/1は10:00〜20:45。12/30、1/2、1/3は10:00〜22:45。", shopId: "parlor-ex-namegawa", sourceUrl: "https://www.p-world.co.jp/saitama/ex-namekawa.htm" },
  { date: "2026-12-31", kind: "note", title: "K-1 時短営業", detail: "12/31と1/1は10:00〜21:00。1/2と1/3は朝10時より通常営業。", shopId: "k-1", sourceUrl: "https://www.p-world.co.jp/saitama/k1.htm" },
  { date: "2026-12-31", kind: "note", title: "ティアラ蓮田 時短営業", detail: "12/31は10:00〜20:40（最大延長20:50）。12/28〜30、1/1、1/2は10:00〜22:40（最大延長22:50）。12/31以外は通常通りの営業。", shopId: "tiara-hasuda", sourceUrl: "https://www.p-world.co.jp/saitama/tiara.htm" },
  { date: "2026-12-31", kind: "note", title: "パーラーかなめ 時短営業", detail: "連日10時開店。12/31は21時閉店。延長遊技なし。12/30と元日以降は通常営業。", sourceUrl: "https://www.p-world.co.jp/saitama/kaname.htm" },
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
