import { useState } from "react";
import { Link } from "react-router-dom";
import { Icons } from "../components/Icons";
import { downloadMap, FloorMapSvg } from "../components/FloorMapSvg";
import { floorMaps } from "../data/maps";
import { shopById } from "../data/shops";
import { AREAS } from "../data/types";
import { md } from "../lib/dates";
import type { FloorMap } from "../data/types";

export function MapsPage() {
  const [open, setOpen] = useState<FloorMap | null>(null);
  const grouped = AREAS.map((area) => ({
    area,
    maps: floorMaps.filter((m) => shopById[m.shopId]?.area === area),
  })).filter((g) => g.maps.length);

  return (
    <div className="wrap wide">
      <div className="mast mast-plain">
        <div className="mast-text">
          <h1>台番号つきフロアマップ</h1>
          <div className="mast-sub">
            <span className="count">{floorMaps.length}店</span>
          </div>
        </div>
      </div>
      {grouped.map((g) => (
        <section className="sec" key={g.area}>
          <h2>
            {g.area}
            <small className="sec-n">{g.maps.length}店</small>
          </h2>
          <div className="maps">
            {g.maps.map((map) => {
              const shop = shopById[map.shopId];
              return (
                <div className="map" key={map.shopId}>
                  <button type="button" className="map-open" onClick={() => setOpen(map)} aria-label={`${shop?.name} の島図を拡大`}>
                    <FloorMapSvg map={map} />
                  </button>
                  <Link className="map-name" to={`/shop/${map.shopId}`}>
                    {shop?.name}
                  </Link>
                  <small>{md(map.updated)} 更新</small>
                  <button type="button" className="save-btn" onClick={() => downloadMap(map)}>
                    {Icons.save}
                    保存
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      ))}
      <p className="note">試作の見本SVGです。新台入替などで実際の配置と違う場合があります。画像を押すと拡大できます。</p>
      {open ? (
        <div className="map-modal" role="dialog" aria-modal="true" aria-label="島図の拡大" onClick={() => setOpen(null)}>
          <div className="map-modal-card" onClick={(e) => e.stopPropagation()}>
            <FloorMapSvg map={open} />
            <div className="map-modal-actions">
              <button type="button" className="save-btn" onClick={() => downloadMap(open)}>
                {Icons.save}
                保存
              </button>
              <button type="button" className="chip" onClick={() => setOpen(null)}>
                閉じる
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
