import { useState } from "react";
import { Link } from "react-router-dom";
import { pickupDates, pickupOn } from "../data/pickup";
import { shopById } from "../data/shops";
import { md, mdw, weekday } from "../lib/dates";

function fmtDiff(n?: number | null) {
  if (n == null) return "－";
  const sign = n > 0 ? "+" : "";
  return `${sign}${n.toLocaleString("ja-JP")}`;
}

function fmtLottery(lottery?: string | null) {
  if (!lottery) return "－";
  return /[人名]/.test(lottery) ? lottery : `${lottery}人`;
}

export function DataPage() {
  const dates = [...pickupDates()].reverse();
  const [date, setDate] = useState(dates[0] ?? "2026-12-21");
  const reports = pickupOn(date);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [, m, d] = date.split("-").map(Number);

  return (
    <div className="wrap wide data-page">
      <div className="mast compact">
        <div className="mast-num">
          {m}/{d}<small>({weekday(date)})</small>
        </div>
        <div className="mast-text">
          <h1>
            <span className="mast-part">ピックアップ</span>
            <span className="mast-part">データまとめ</span>
          </h1>
          <div className="mast-sub">
            <span className="count">{reports.length}店</span>
          </div>
        </div>
      </div>
      {dates.length > 1 ? (
        <div className="chips" role="tablist" aria-label="日付">
          {dates.map((dt) => (
            <button
              key={dt}
              type="button"
              role="tab"
              aria-pressed={dt === date}
              className="chip"
              onClick={() => setDate(dt)}
            >
              {md(dt)}
            </button>
          ))}
        </div>
      ) : null}
      <div className="reports">
        {reports.map((r) => {
          const shop = shopById[r.shopId];
          const id = `d-${r.shopId}`;
          const isOpen = !!open[r.shopId];
          return (
            <article className="post report" id={`s-${r.shopId}`} key={r.shopId}>
              <p className="post-area">
                {shop?.area} {shop?.city}
              </p>
              <h3>
                <Link className="post-store" to={`/shop/${r.shopId}`}>
                  {shop?.name}
                </Link>
              </h3>
              <p className="post-topic">{r.topic}</p>
              <dl className="post-nums">
                <div>
                  <dt>全体差枚</dt>
                  <dd className={r.totalDiff == null ? "" : r.totalDiff >= 0 ? "plus" : "minus"}>
                    {fmtDiff(r.totalDiff)}
                    {r.totalDiff != null ? <small>枚</small> : null}
                  </dd>
                </div>
                <div>
                  <dt>平均差枚</dt>
                  <dd className={r.avgDiff == null ? "" : r.avgDiff >= 0 ? "plus" : "minus"}>
                    {fmtDiff(r.avgDiff)}
                    {r.avgDiff != null ? <small>枚</small> : null}
                  </dd>
                </div>
                <div>
                  <dt>抽選人数</dt>
                  <dd>{fmtLottery(r.lottery)}</dd>
                </div>
                <div>
                  <dt>ピックアップ率</dt>
                  <dd>
                    {r.pickupRate ?? "－"}
                    {r.pickupCount ? <small className="lot-line">{r.pickupCount}</small> : null}
                  </dd>
                </div>
              </dl>
              <button type="button" className="report-toggle" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen((s) => ({ ...s, [r.shopId]: !s[r.shopId] }))}>
                <span>{isOpen ? "詳細を閉じる" : "タップで詳細を見る"}</span>
                <i aria-hidden="true" />
              </button>
              <div className="report-body" id={id} hidden={!isOpen}>
                {r.tails ? (
                  <section className="panel">
                    <h4>末尾別 平均差枚</h4>
                    <TailChart values={r.tails} />
                  </section>
                ) : (
                  <section className="panel">
                    <h4>末尾別 平均差枚</h4>
                    <p className="post-note">この日の末尾別差枚は未集計です。機種別のピックアップは下にまとめています。</p>
                  </section>
                )}
                <section className="panel">
                  <h4>機種別ピックアップ詳細</h4>
                  <ul className="plain">
                    {(r.machines ?? []).map((m) => (
                      <li key={m.name}>
                        {m.name}
                        <span className="val">{m.detail}</span>
                      </li>
                    ))}
                  </ul>
                </section>
                {r.notes?.map((n) => (
                  <p className="post-note" key={n}>
                    {n}
                  </p>
                ))}
              </div>
            </article>
          );
        })}
      </div>
      <p className="note">
        {mdw(date)} の公開結果をもとにしています。全体差枚が未公表の店舗は「－」です。
        <Link to={`/list/${date}`}> この日の店舗リスト</Link>
      </p>
    </div>
  );
}

function TailChart({ values }: { values: (number | null)[] }) {
  const nums = values.filter((v): v is number => v != null);
  const max = Math.max(1, ...nums.map((n) => Math.abs(n)));
  const labels = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "ゾロ"];
  return (
    <div className="vchart" style={{ ["--u" as string]: 0.58, ["--d" as string]: 0.42 }}>
      {values.map((v, i) => {
        const up = v != null && v > 0 ? (v / max) * 100 : 0;
        const down = v != null && v < 0 ? (Math.abs(v) / max) * 100 : 0;
        return (
          <div className={`vcol${i === 10 ? " zoro" : ""}`} key={labels[i]}>
            <div className="vup">
              {v != null && v > 0 ? <span className="vl plus">+{v}</span> : null}
              {up ? <i style={{ height: `${up}%` }} /> : null}
            </div>
            <div className="vdown">
              {down ? <i style={{ height: `${down}%` }} /> : null}
              {v != null && v < 0 ? <span className="vl minus">{v}</span> : null}
            </div>
            <b className="vx">{labels[i]}</b>
          </div>
        );
      })}
    </div>
  );
}
