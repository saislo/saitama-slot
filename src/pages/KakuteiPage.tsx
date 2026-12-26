import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { KakuteiReportForm } from "../components/KakuteiReportForm";
import { kakuteiByMonth, markClass } from "../data/kakutei";
import { shopById } from "../data/shops";
import { AREAS } from "../data/types";
import { md, weekday } from "../lib/dates";
import { useMyhome } from "../lib/myhome";

const MONTHS = ["2026-10", "2026-11", "2026-12"];
const PREF_KEY = "saitama_area";

export function KakuteiPage() {
  const { month } = useParams();
  const nav = useNavigate();
  const ym = MONTHS.includes(month ?? "") ? month! : "2026-12";
  const my = useMyhome();
  const [area, setArea] = useState(() => localStorage.getItem(PREF_KEY) || "");
  const days = kakuteiByMonth[ym] ?? [];

  const filteredDays = useMemo(() => {
    return days
      .map((day) => ({
        ...day,
        rows: day.rows.filter((row) => {
          const shop = shopById[row.shopId];
          if (!shop) return false;
          if (area === "マイホ") return my.has(row.shopId);
          if (area && shop.area !== area) return false;
          return true;
        }),
      }))
      .filter((d) => d.rows.length);
  }, [days, area, my]);

  return (
    <div className="wrap kak-page">
      <div className="mast mast-plain">
        <div className="mast-text">
          <h1>埼玉確定報告</h1>
        </div>
      </div>
      <div className="month-tabs">
        {MONTHS.map((m) => (
          <Link key={m} to={`/kakutei/${m}`} aria-current={ym === m ? "true" : undefined} onClick={(e) => { e.preventDefault(); nav(`/kakutei/${m}`); }}>
            {Number(m.slice(5))}月
          </Link>
        ))}
      </div>
      <div className="filters">
        <div className="chips chips-pref">
          {["", ...AREAS, "マイホ"].map((p) => (
            <button
              key={p || "all"}
              className="chip"
              aria-pressed={area === p}
              onClick={() => {
                setArea(p);
                localStorage.setItem(PREF_KEY, p);
              }}
            >
              {p || "すべて"}
            </button>
          ))}
        </div>
      </div>
      <p className="kak-key">
        <span>🌈 設定6</span>
        <span>🦒🐸🎇🍁⚡️🍀 設定5以上</span>
        <span>🏆🥇設定4以上</span>
      </p>
      {filteredDays.map((day) => {
        const counts: Record<string, number> = {};
        day.rows.forEach((row) =>
          row.marks.forEach((mk) => {
            if (!mk.emoji) return;
            counts[mk.emoji] = (counts[mk.emoji] || 0) + (mk.count ?? 1);
          }),
        );
        return (
          <section className="kak-day" key={day.date} id={`d${day.date.slice(8)}`}>
            <h2 className="dnum">
              <b>{md(day.date)}</b>
              <small className="dw">({weekday(day.date)})</small>
              {day.flash ? <small>速報</small> : null}
              <small className="sec-n">{day.rows.length}店</small>
              <span className="kak-marks">
                {Object.entries(counts).map(([emoji, n]) => (
                  <span key={emoji}>
                    {emoji}
                    <b>{n}</b>
                  </span>
                ))}
              </span>
            </h2>
            <ul className="kak-rows">
              {day.rows.map((row) => {
                const shop = shopById[row.shopId];
                return (
                  <li className="row row-link kak-row" key={row.shopId}>
                    <span className="row-head">
                      <Link className="store" to={`/shop/${row.shopId}`}>
                        {shop?.name}
                      </Link>
                      {row.topic ? <span className="kak-topic">{row.topic}</span> : null}
                    </span>
                    <div className="kak-foot">
                      <ul className="kak-chips">
                        {row.marks.map((mk, i) => (
                          <li className={markClass(mk.emoji)} key={`${mk.machine}-${mk.emoji}-${i}`}>
                            {mk.machine}
                            <span>
                              {mk.emoji}
                              {mk.count && mk.count > 1 ? <small>×{mk.count}</small> : null}
                              {mk.note ? <small>（{mk.note}）</small> : null}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
      {days.length === 0 ? <p className="empty">この月の確定報告はまだありません。</p> : null}
      {days.length > 0 && filteredDays.length === 0 ? (
        <p className="empty">
          {area === "マイホ" && my.ids.length === 0
            ? "店舗情報で店の★を押すとここに出ます"
            : area === "マイホ"
              ? "登録したマイホに、この月の確定報告はありません。"
              : "この条件のお店はありません。"}
        </p>
      ) : null}
      <KakuteiReportForm />
      <p className="note">来店した方からの報告をまとめた参考情報です。ホールの公式情報ではありません。</p>
    </div>
  );
}
