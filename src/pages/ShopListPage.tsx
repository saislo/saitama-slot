import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { StarButton } from "../components/StarButton";
import { shops } from "../data/shops";
import { AREAS } from "../data/types";
import { norm } from "../lib/dates";
import { useMyhome } from "../lib/myhome";

const PREF_KEY = "saitama_area";

export function ShopListPage({ myhomeOnly = false }: { myhomeOnly?: boolean }) {
  const my = useMyhome();
  const [params] = useSearchParams();
  const [area, setArea] = useState(() => (myhomeOnly ? "マイホ" : localStorage.getItem(PREF_KEY) || ""));
  const [q, setQ] = useState(() => params.get("q") || "");
  const [mapImageShopIds, setMapImageShopIds] = useState<ReadonlySet<string>>(() => new Set());

  useEffect(() => {
    let alive = true;
    void import("../data/maps").then((mod) => {
      if (!alive) return;
      const ids = new Set<string>();
      for (const [id, map] of Object.entries(mod.pworldMapByShop)) {
        if (map.images.length) ids.add(id);
      }
      setMapImageShopIds(ids);
    });
    return () => {
      alive = false;
    };
  }, []);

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
                    {mapImageShopIds.has(s.id) ? <span className="tag t-event">島図あり</span> : null}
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
