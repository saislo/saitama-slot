import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { eventsByDate, listedDates } from "../data/events";
import { shopById } from "../data/shops";
import { daysInMonth, defaultListedMonth, mdw, norm, startWeekday } from "../lib/dates";

const MONTHS = ["2027-01", "2026-12", "2026-11", "2026-10"];

function initialMonthIndex() {
  const idx = MONTHS.indexOf(defaultListedMonth(MONTHS));
  return idx >= 0 ? idx : 0;
}

export function ListPage() {
  const [q, setQ] = useState("");
  const [monthIdx, setMonthIdx] = useState(initialMonthIndex);
  const ym = MONTHS[monthIdx];
  const [y, m] = ym.split("-").map(Number);

  const hits = useMemo(() => {
    const nq = norm(q);
    if (!nq) return [];
    return listedDates
      .flatMap((date) =>
        eventsByDate[date]
          .filter((ev) => {
            const shop = shopById[ev.shopId];
            const topic = ev.tags.map((t) => t.text).join(" ");
            return norm(`${shop?.name ?? ""} ${topic}`).includes(nq);
          })
          .map((ev) => ({ date, ev })),
      )
      .reverse();
  }, [q]);

  const blanks = startWeekday(y, m);
  const dim = daysInMonth(y, m);

  return (
    <div className="wrap">
      <div className="mast mast-plain">
        <div className="mast-text">
          <h1>過去店舗リスト</h1>
        </div>
      </div>
      <div className="search">
        <label htmlFor="q">店名・企画名で探す</label>
        <input id="q" type="search" placeholder="例: マルハン、周年、2の日" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {q ? (
        <div>
          <p className="hit-count">{hits.length ? `${hits.length}件` : "見つかりませんでした。"}</p>
          {hits.length ? (
            <ul className="hits">
              {hits.map(({ date, ev }) => (
                <li key={`${date}-${ev.shopId}`}>
                  <Link to={`/list/${date}`}>{mdw(date)}</Link>
                  <span className="hit-store">{shopById[ev.shopId]?.name}</span>
                  <span className="hit-topic">{ev.tags.map((t) => t.text).join("、")}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : (
        <div className="mg-list">
          <div className="month-pager">
            <button type="button" className="month-btn" disabled={monthIdx === MONTHS.length - 1} onClick={() => setMonthIdx((i) => Math.min(MONTHS.length - 1, i + 1))}>
              {monthIdx < MONTHS.length - 1 ? `← ${Number(MONTHS[monthIdx + 1].slice(5))}月` : ""}
            </button>
            <b>
              {y}年{m}月
            </b>
            <button type="button" className="month-btn" data-next disabled={monthIdx === 0} onClick={() => setMonthIdx((i) => Math.max(0, i - 1))}>
              {monthIdx > 0 ? `${Number(MONTHS[monthIdx - 1].slice(5))}月 →` : ""}
            </button>
          </div>
          <div className="mg">
            <div className="mg-head">
              {["日", "月", "火", "水", "木", "金", "土"].map((w) => (
                <span key={w}>{w}</span>
              ))}
            </div>
            <div className="mg-body">
              {Array.from({ length: blanks }).map((_, i) => (
                <span className="mg-cell blank" key={`b${i}`} />
              ))}
              {Array.from({ length: dim }).map((_, i) => {
                const d = i + 1;
                const iso = `${ym}-${String(d).padStart(2, "0")}`;
                const count = eventsByDate[iso]?.length ?? 0;
                const wd = new Date(y, m - 1, d).getDay();
                const cls = `mg-cell${count ? " on" : ""}${wd === 0 ? " sun" : ""}${wd === 6 ? " sat" : ""}`;
                if (!count) {
                  return (
                    <span className={cls} key={iso}>
                      <b>{d}</b>
                    </span>
                  );
                }
                return (
                  <Link className={cls} to={`/list/${iso}`} key={iso}>
                    <b>{d}</b>
                    <small>{count}店</small>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
