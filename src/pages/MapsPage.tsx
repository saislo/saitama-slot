import { useCallback, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { MapGallery, MapImageModal, PworldLinks, RateSummary } from "../components/PworldMap";
import { PWORLD_CHECKED, pworldMaps } from "../data/maps";
import { shopById } from "../data/shops";
import { AREAS } from "../data/types";
import type { PworldShopMap } from "../data/types";
import { md, norm } from "../lib/dates";

type Filter = "all" | "image" | "list";

function displayHallName(name?: string) {
  if (!name) return "";
  return name.startsWith("新！ガーデン") ? name.slice("新！".length) : name;
}

function mapHeadText(data: PworldShopMap) {
  const shop = shopById[data.shopId];
  const rawName = shop?.name ?? "";
  return `${rawName} ${displayHallName(rawName)} ${shop?.area ?? ""} ${shop?.city ?? ""} ${(shop?.aliases ?? []).join(" ")}`;
}

function mapMachineText(data: PworldShopMap) {
  return data.rates.flatMap((g) => [g.rate, ...g.machines.map((m) => m.name)]).join(" ");
}

function mapLabelText(data: PworldShopMap) {
  return data.images.map((img) => img.label).join(" ");
}

function mapMatches(data: PworldShopMap, nq: string) {
  return norm(`${mapHeadText(data)} ${mapMachineText(data)} ${mapLabelText(data)}`).includes(nq);
}

function machineOnlyMatch(data: PworldShopMap, nq: string) {
  return !!nq && !norm(`${mapHeadText(data)} ${mapLabelText(data)}`).includes(nq) && norm(mapMachineText(data)).includes(nq);
}

export function MapsPage() {
  const [viewer, setViewer] = useState<{ data: PworldShopMap; index: number } | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [q, setQ] = useState("");
  const nq = norm(q);
  const close = useCallback(() => setViewer(null), []);
  const setIndex = useCallback((i: number) => setViewer((v) => (v ? { ...v, index: i } : v)), []);

  const searched = useMemo(() => (nq ? pworldMaps.filter((m) => mapMatches(m, nq)) : pworldMaps), [nq]);
  const visible = searched.filter((m) => (filter === "image" ? m.images.length > 0 : filter === "list" ? m.images.length === 0 : true));
  const withImage = searched.filter((m) => m.images.length > 0).length;
  const grouped = AREAS.map((area) => ({
    area,
    maps: visible.filter((m) => shopById[m.shopId]?.area === area),
  })).filter((g) => g.maps.length);

  return (
    <div className="wrap wide">
      <div className="mast mast-plain">
        <div className="mast-text">
          <h1>島図・設置構成（P-WORLD参照）</h1>
          <div className="mast-sub">
            <span className="count">{visible.length}店</span>
            <span>島図画像あり {withImage}店</span>
            <span>{md(PWORLD_CHECKED)} P-WORLD確認</span>
          </div>
        </div>
      </div>
      <div className="filters">
        <div className="chips">
          {(
            [
              ["all", `すべて ${searched.length}`],
              ["image", `島図画像あり ${withImage}`],
              ["list", `設置構成のみ ${searched.length - withImage}`],
            ] as [Filter, string][]
          ).map(([id, label]) => (
            <button key={id} type="button" className="chip" aria-pressed={filter === id} onClick={() => setFilter(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="search">
        <label htmlFor="maps-q">店名・機種名で探す</label>
        <input id="maps-q" type="search" placeholder="例: マルハン、川越、カバネリ" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {grouped.length ? (
        grouped.map((g) => (
          <section className="sec" key={g.area}>
            <h2>
              {g.area}
              <small className="sec-n">{g.maps.length}店</small>
            </h2>
            <div className="pw-cards">
              {g.maps.map((data) => {
                const shop = shopById[data.shopId];
                const hasImage = data.images.length > 0;
                const autoOpen = machineOnlyMatch(data, nq);
                return (
                  <article className={`pw-card${hasImage ? " has-image" : ""}`} key={data.shopId} id={`map-${data.shopId}`}>
                    <header className="pw-card-head">
                      <Link className="pw-card-name" to={`/shop/${data.shopId}`}>
                        {displayHallName(shop?.name)}
                      </Link>
                      <span className={`pw-badge${hasImage ? " is-image" : ""}`}>{hasImage ? `島図画像 ${data.images.length}枚` : "設置構成"}</span>
                    </header>
                    {hasImage ? (
                      <MapGallery data={data} onOpen={(index) => setViewer({ data, index })} />
                    ) : (
                      <p className="pw-noimg">P-WORLDに島図画像の掲載なし</p>
                    )}
                    <details className="pw-details" open={!hasImage || autoOpen}>
                      <summary>設置構成（レート別台数・主要機種）</summary>
                      <RateSummary data={data} top={hasImage ? 5 : 6} />
                    </details>
                    <PworldLinks data={data} />
                  </article>
                );
              })}
            </div>
          </section>
        ))
      ) : (
        <p className="hit-count">見つかりませんでした。</p>
      )}
      <p className="note">
        島図画像・設置台数・設置機種は各店舗のP-WORLDページ掲載内容（{md(PWORLD_CHECKED)}確認）です。新台入替などで最新の配置と異なる場合があります。画像を押すと拡大できます。
      </p>
      <MapImageModal
        viewer={viewer ? { images: viewer.data.images, index: viewer.index, shopId: viewer.data.shopId } : null}
        onClose={close}
        onIndex={setIndex}
      />
    </div>
  );
}
