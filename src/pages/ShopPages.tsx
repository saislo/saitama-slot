import { useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { StarButton } from "../components/StarButton";
import { FloorMapSvg } from "../components/FloorMapSvg";
import { eventHistory } from "../data/events";
import { mapByShop } from "../data/maps";
import { shopById, shops } from "../data/shops";
import { AREAS } from "../data/types";
import { mdw, monthLabel, norm } from "../lib/dates";
import { useMyhome } from "../lib/myhome";

const PREF_KEY = "saitama_area";

export function ShopListPage({ myhomeOnly = false }: { myhomeOnly?: boolean }) {
  const my = useMyhome();
  const [params] = useSearchParams();
  const [area, setArea] = useState(() => (myhomeOnly ? "マイホ" : localStorage.getItem(PREF_KEY) || ""));
  const [q, setQ] = useState(() => params.get("q") || "");

  const filtered = useMemo(() => {
    const nq = norm(q);
    return shops.filter((s) => {
      if (myhomeOnly || area === "マイホ") {
        if (!my.has(s.id)) return false;
      } else if (area && s.area !== area) return false;
      if (nq && !norm(`${s.name} ${s.city} ${s.address ?? ""} ${(s.aliases ?? []).join(" ")}`).includes(nq)) return false;
      return true;
    });
  }, [area, q, my, myhomeOnly]);

  const grouped = AREAS.map((name) => ({ name, rows: filtered.filter((s) => s.area === name) })).filter((g) => g.rows.length);

  return (
    <div className="wrap">
      <div className="mast mast-plain">
        <div className="mast-text">
          <h1>{myhomeOnly ? "マイホ" : "店舗情報"}</h1>
          <div className="mast-sub">
            <span className="count">{filtered.length}店</span>
          </div>
        </div>
      </div>
      {!myhomeOnly ? (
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
      ) : null}
      <div className="search">
        <label htmlFor="shop-q">店名・地名で探す</label>
        <input id="shop-q" type="search" placeholder="例: マルハン、川越、大宮" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {grouped.map((g) => (
        <section className="sec" key={g.name}>
          <h2>
            {g.name}
            <small className="sec-n">{g.rows.length}店</small>
          </h2>
          <ul className="hall-grid">
            {g.rows.map((s) => (
              <li className="hall-tile" key={s.id}>
                <Link to={`/shop/${s.id}`}>
                  <span className="hall-kicker">
                    {s.area} · {s.city}
                  </span>
                  <b>{s.name}</b>
                  <span className="entry-meta">
                    {s.slots20 ? <span>20スロ {s.slots20}台</span> : null}
                    {s.anniversary ? <span className="tag t-anniv">{s.anniversary}</span> : null}
                    {mapByShop[s.id] ? <span className="tag t-event">島図あり</span> : null}
                  </span>
                  <span className="tags">
                    {s.specialDays?.length ? s.specialDays.map((d) => <span className="tag t-day" key={d}>{d}</span>) : <span className="none-text">特定日: 未登録</span>}
                  </span>
                </Link>
                <StarButton id={s.id} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      {filtered.length === 0 ? <p className="empty">{myhomeOnly || area === "マイホ" ? "マイホはまだ登録されていません。店舗一覧の★から登録できます。" : "この条件のお店はありません。"}</p> : null}
    </div>
  );
}

export function ShopDetailPage() {
  const { id = "" } = useParams();
  const shop = shopById[id];
  const history = eventHistory(id);
  const map = mapByShop[id];
  const months = [...new Set(history.map((h) => h.date.slice(0, 7)))];
  const [mi, setMi] = useState(0);
  const month = months[mi];
  const monthRows = history.filter((h) => h.date.startsWith(month ?? ""));

  if (!shop) {
    return (
      <div className="wrap">
        <p className="empty">店舗が見つかりません。</p>
      </div>
    );
  }

  const near = shops.filter((s) => s.city === shop.city && s.id !== shop.id).slice(0, 6);

  return (
    <div className="wrap shop-page">
      <header className="shop-hero">
        <p className="shop-labels">
          <span className="shop-pref">{shop.area}</span>
          <span>{shop.city}</span>
        </p>
        <h1>{shop.name}</h1>
        <StarButton id={shop.id} labeled />
      </header>
      <dl className="facts">
        <div className="fact">
          <dt>周年日</dt>
          <dd>{shop.anniversary ?? <span className="none-text">未登録</span>}</dd>
        </div>
        <div className="fact">
          <dt>特定日</dt>
          <dd className="tags">{shop.specialDays?.length ? shop.specialDays.map((d) => <span className="tag t-day" key={d}>{d}</span>) : <span className="none-text">未登録</span>}</dd>
        </div>
      </dl>
      <section className="panel shop-basic">
        <h4>基本情報</h4>
        <dl className="info-rows">
          <div>
            <dt>住所</dt>
            <dd>{shop.address ?? <span className="none-text">未登録</span>}</dd>
          </div>
          <div>
            <dt>営業時間</dt>
            <dd>{shop.hours ?? <span className="none-text">未登録</span>}</dd>
          </div>
          <div>
            <dt>20スロ台数</dt>
            <dd>{shop.slots20 ? `${shop.slots20}台` : <span className="none-text">未登録</span>}</dd>
          </div>
          <div>
            <dt>交換率</dt>
            <dd className="rates">{shop.rates ? shop.rates.split("\n").map((line) => <span key={line}>{line}<br /></span>) : <span className="none-text">未登録</span>}</dd>
          </div>
        </dl>
      </section>
      {map ? (
        <section className="sec">
          <h2>オリジナル島図</h2>
          <Link className="shop-map" to="/maps">
            <FloorMapSvg map={map} />
          </Link>
        </section>
      ) : (
        <section className="shop-empty">
          <h2>オリジナル島図</h2>
          <span className="none-text">未登録</span>
        </section>
      )}
      <section className="sec">
        <h2>
          過去のイベント<small className="sec-n">{history.length}件</small>
        </h2>
        {history.length === 0 ? <p className="none-text">掲載履歴はまだありません。</p> : null}
        {month ? (
          <>
            <div className="month-pager">
              <button type="button" className="month-btn" disabled={mi >= months.length - 1} onClick={() => setMi((i) => i + 1)}>
                {months[mi + 1] ? `← ${monthLabel(months[mi + 1]).slice(5)}` : ""}
              </button>
              <b>
                {monthLabel(month)} {monthRows.length}件
              </b>
              <button type="button" className="month-btn" data-next disabled={mi <= 0} onClick={() => setMi((i) => i - 1)}>
                {months[mi - 1] ? `${monthLabel(months[mi - 1]).slice(5)} →` : ""}
              </button>
            </div>
            <ul className="hits ev-rows">
              {monthRows.map((h) => (
                <li key={h.date}>
                  <span className="ev-head">
                    <Link className="ev-date" to={`/list/${h.date}`}>
                      {mdw(h.date)}
                    </Link>
                    {h.lottery ? <span className="tag t-lot">{h.lottery}人</span> : null}
                  </span>
                  <span className="tags">
                    {h.tags.map((t) => (
                      <span key={t.text} className={`tag t-${t.cat}`}>
                        {t.text}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </section>
      {near.length ? (
        <nav className="shop-links" aria-label="ほかの店舗">
          <h3>{shop.city}の店舗</h3>
          <ul className="near-links">
            {near.map((s) => (
              <li key={s.id}>
                <Link to={`/shop/${s.id}`}>{s.name}</Link>
              </li>
            ))}
          </ul>
          <Link className="more-link" to="/shop">
            店舗一覧を見る
            <i aria-hidden="true" />
          </Link>
        </nav>
      ) : null}
    </div>
  );
}
