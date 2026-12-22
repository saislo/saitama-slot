import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Icons } from "../components/Icons";
import { SaisloMark } from "../components/SaisloMark";
import { eventsOn } from "../data/events";
import { shopById, shops } from "../data/shops";
import { SITE } from "../data/site";
import { AREAS, CATS, type Cat } from "../data/types";
import { mdw, norm, parseDate, relDay, shiftDate, weekday } from "../lib/dates";
import { useMyhome } from "../lib/myhome";

const PREF_KEY = "saitama_area";
const CAT_KEY = "saitama_cat";

export function TodayPage({ date = SITE.featuredDate, past = false }: { date?: string; past?: boolean }) {
  const my = useMyhome();
  const [area, setArea] = useState(() => localStorage.getItem(PREF_KEY) || "");
  const [cat, setCat] = useState(() => sessionStorage.getItem(CAT_KEY) || "");
  const [q, setQ] = useState("");
  const rows = eventsOn(date);
  const prev = shiftDate(date, -1);
  const next = shiftDate(date, 1);

  const filtered = useMemo(() => {
    const nq = norm(q);
    return rows.filter((row) => {
      const shop = shopById[row.shopId];
      if (!shop) return false;
      if (area === "マイホ" && !my.has(row.shopId)) return false;
      if (area && area !== "マイホ" && shop.area !== area) return false;
      if (cat && !row.tags.some((t) => t.cat === cat)) return false;
      if (nq && !norm(`${shop.name} ${shop.city} ${shop.area} ${row.tags.map((t) => t.text).join(" ")}`).includes(nq)) return false;
      return true;
    });
  }, [rows, area, cat, my, q]);

  const grouped = AREAS.map((name) => ({
    name,
    rows: filtered.filter((r) => shopById[r.shopId]?.area === name),
  })).filter((g) => g.rows.length);

  const pickArea = (value: string) => {
    setArea(value);
    localStorage.setItem(PREF_KEY, value);
  };
  const pickCat = (value: string) => {
    setCat(value);
    sessionStorage.setItem(CAT_KEY, value);
  };

  const { m, d } = parseDate(date);
  const tomorrow = shiftDate(SITE.featuredDate, 1);
  const todayDayCount = eventsOn(SITE.featuredDate).filter((row) => row.tags.some((t) => t.cat === "day" || t.cat === "anniv")).length;
  const tomorrowDayCount = eventsOn(tomorrow).filter((row) => row.tags.some((t) => t.cat === "day" || t.cat === "anniv")).length;

  return (
    <div className="wrap">
      {!past ? (
        <section className="hero-strip">
          <div className="hero-copy">
            <SaisloMark className="hero-logo" />
            <p className="hero-kicker">埼玉ホール調査デスク</p>
            <h1>今日の動きを、ひと目で。</h1>
            <p>{SITE.lead}</p>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>掲載店舗数</dt>
              <dd>{shops.length}</dd>
            </div>
            <div>
              <dt>今日の掲載</dt>
              <dd>{eventsOn(SITE.featuredDate).length}</dd>
            </div>
            <div>
              <dt>今日の特定日・周年</dt>
              <dd>{todayDayCount}</dd>
            </div>
            <div>
              <dt>明日の注目</dt>
              <dd>{tomorrowDayCount}</dd>
            </div>
          </dl>
        </section>
      ) : null}
      <div className="mast compact">
        <div className="mast-num">
          {m}/{d}
          <small>({weekday(date)})</small>
        </div>
        <div className="mast-text">
          <h1>{past ? "過去の店舗リスト" : "店舗リスト"}</h1>
          <div className="mast-sub">
            <span>{relDay(date)}</span>
            <span className="count">{filtered.length}店</span>
          </div>
        </div>
      </div>
      {!past ? (
        <>
          <div className="search home-search">
            <label htmlFor="home-q">ホール名・エリアですぐ探す</label>
            <input id="home-q" type="search" placeholder="例: マルハン、川越、2のつく日" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <div className="bento">
            <Link className="bento-card bento-main" to="/kakutei">
              <small>確認済みレポート</small>
              <b>確定報告</b>
              <span>設定示唆とユーザー報告</span>
            </Link>
            <Link className="bento-card" to="/calendar">
              <small>月間予定</small>
              <b>注目カレンダー</b>
            </Link>
            <Link className="bento-card" to="/shop">
              <small>ホール台帳</small>
              <b>店舗情報</b>
            </Link>
            <Link className="bento-card" to="/maps">
              <small>台番号</small>
              <b>島図</b>
            </Link>
            <Link className="bento-card" to="/data">
              <small>結果メモ</small>
              <b>データ</b>
            </Link>
          </div>
        </>
      ) : (
        <p className="list-lead">{SITE.lead}</p>
      )}
      <div className="filters">
        <div className="chips chips-pref">
          {["", ...AREAS, "マイホ"].map((p) => (
            <button key={p || "all"} className="chip" aria-pressed={area === p} onClick={() => pickArea(p)}>
              {p || "すべて"}
            </button>
          ))}
        </div>
        <div className="cat-grid" style={{ ["--cols" as string]: 4 }}>
          <button className="cat-btn" aria-pressed={cat === ""} onClick={() => pickCat("")}>
            {Icons.layers}
            <span>すべて</span>
          </button>
          {CATS.map((c) => (
            <button key={c.id} className="cat-btn" aria-pressed={cat === c.id} onClick={() => pickCat(c.id as Cat)}>
              {c.id === "anniv" ? Icons.anniv : c.id === "renew" ? Icons.renew : c.id === "day" ? Icons.today : c.id === "event" ? Icons.event : c.id === "gift" ? Icons.gift : c.id === "visit" ? Icons.visit : Icons.other}
              <span>{c.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="pager pager-top">
        {eventsOn(prev).length ? <Link to={prev === SITE.featuredDate ? "/" : `/list/${prev}`}>← {mdw(prev)}</Link> : <span />}
        <Link to="/list">一覧</Link>
        {date !== SITE.featuredDate && eventsOn(next).length ? (
          <Link to={next === SITE.featuredDate ? "/" : `/list/${next}`}>{mdw(next)} →</Link>
        ) : (
          <span />
        )}
      </div>
      {grouped.map((g) => (
        <section className="sec" key={g.name}>
          <h2>
            {g.name}
            <small className="sec-n">{g.rows.length}店</small>
          </h2>
          <ul className="rows">
            {g.rows.map((row) => {
              const shop = shopById[row.shopId];
              return (
                <li className="row row-link hall-card" key={row.shopId}>
                  <span className="row-head">
                    <Link className="store" to={`/shop/${row.shopId}`}>
                      {shop.name}
                    </Link>
                    <span className="hall-meta">
                      <span>{shop.area}</span>
                      <span>{shop.city}</span>
                    </span>
                    {row.lottery ? (
                      <span className="tag t-lot">
                        {Icons.user}
                        {row.lottery}人
                      </span>
                    ) : null}
                  </span>
                  <span className="tags">
                    {row.tags.map((t) => (
                      <span key={t.text} className={`tag t-${t.cat}`}>
                        {t.text}
                      </span>
                    ))}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      {filtered.length === 0 && area === "マイホ" && my.ids.length === 0 ? (
        <p className="empty">
          <Link to="/shop">店舗情報</Link>で店の★を押すとここに出ます
        </p>
      ) : null}
      {filtered.length === 0 && !(area === "マイホ" && my.ids.length === 0) ? <p className="empty">この条件のお店はありません。</p> : null}
    </div>
  );
}

export function ListDatePage({ date }: { date: string }) {
  return <TodayPage date={date} past={date !== SITE.featuredDate} />;
}
