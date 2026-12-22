# 埼玉パチンコ・スロット徹底調査

埼玉県のパチンコ・スロット店のイベント、確定報告、ピックアップデータ、島図をまとめた試作サイトです。

## 日次更新

データは `src/data/` に分けています。

- `shops.ts` 店舗マスタ
- `events.ts` 日付ごとの店舗リスト
- `pickup.ts` ピックアップデータ
- `kakutei.ts` 確定報告
- `calendar.ts` 周年日とキャラ誕
- `maps.ts` 島図（見本SVG。実データに差し替え可能）
- `diary.ts` 記事

トップページの「本日」は `src/lib/dates.ts` の `todayJst()` により、日本時間（Asia/Tokyo）の当日へ毎日0時に切り替わります。

## 開発

```bash
npm install
npm run dev
```
