import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { MapGallery, MapImageModal, PworldLinks, RateSummary } from "../components/PworldMap";
import { PWORLD_CHECKED, pworldMaps } from "../data/maps";
import { shopById } from "../data/shops";
import { AREAS } from "../data/types";
import type { PworldShopMap } from "../data/types";
import { md } from "../lib/dates";

type Filter = "all" | "image" | "list";

export function MapsPage() {
  const [viewer, setViewer] = useState<{ data: PworldShopMap; index: number } | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const close = useCallback(() => setViewer(null), []);
  const setIndex = useCallback((i: number) => setViewer((v) => (v ? { ...v, index: i } : v)), []);

  const visible = pworldMaps.filter((m) => (filter === "image" ? m.images.length > 0 : filter === "list" ? m.images.length === 0 : true));
  const withImage = pworldMaps.filter((m) => m.images.length > 0).length;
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
            <span className="count">{pworldMaps.length}店</span>
            <span>島図画像あり {withImage}店</span>
            <span>{md(PWORLD_CHECKED)} P-WORLD確認</span>
          </div>
        </div>
      </div>
      <div className="filters">
        <div className="chips">
          {(
            [
              ["all", `すべて ${pworldMaps.length}`],
              ["image", `島図画像あり ${withImage}`],
              ["list", `設置構成のみ ${pworldMaps.length - withImage}`],
            ] as [Filter, string][]
          ).map(([id, label]) => (
            <button key={id} type="button" className="chip" aria-pressed={filter === id} onClick={() => setFilter(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      {grouped.map((g) => (
        <section className="sec" key={g.area}>
          <h2>
            {g.area}
            <small className="sec-n">{g.maps.length}店</small>
          </h2>
          <div className="pw-cards">
            {g.maps.map((data) => {
              const shop = shopById[data.shopId];
              const hasImage = data.images.length > 0;
              return (
                <article className={`pw-card${hasImage ? " has-image" : ""}`} key={data.shopId} id={`map-${data.shopId}`}>
                  <header className="pw-card-head">
                    <Link className="pw-card-name" to={`/shop/${data.shopId}`}>
                      {shop?.name}
                    </Link>
                    <span className={`pw-badge${hasImage ? " is-image" : ""}`}>{hasImage ? `島図画像 ${data.images.length}枚` : "設置構成"}</span>
                  </header>
                  {hasImage ? (
                    <MapGallery data={data} onOpen={(index) => setViewer({ data, index })} />
                  ) : (
                    <p className="pw-noimg">P-WORLDに島図画像の掲載なし</p>
                  )}
                  <details className="pw-details" open={!hasImage}>
                    <summary>設置構成（レート別台数・主要機種）</summary>
                    <RateSummary data={data} top={hasImage ? 5 : 6} />
                  </details>
                  <PworldLinks data={data} />
                </article>
              );
            })}
          </div>
        </section>
      ))}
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

