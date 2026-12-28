import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { PworldMapImage, PworldShopMap } from "../data/types";
import { shopName } from "../data/shops";

import { publicAsset } from "../lib/asset";

/** public/ 配下の画像パスを、GitHub Pages のサブパス配置でも解決できるようにする */
export function assetUrl(path: string) {
  return publicAsset(path);
}

export function imageKindLabel(img: PworldMapImage) {
  return img.kind === "smart" ? "P-WORLD スマートフロアマップ" : "P-WORLD 掲載画像";
}

export function PworldLinks({ data, compact = false }: { data: PworldShopMap; compact?: boolean }) {
  const name = shopName(data.shopId);
  return (
    <div className={`pw-links${compact ? " is-compact" : ""}`}>
      <a className="pw-link pw-link-pworld" href={data.pworldUrl} target="_blank" rel="noopener noreferrer" aria-label={`${name} のP-WORLDページ`}>
        P-WORLDで見る
        <span aria-hidden="true">↗</span>
      </a>
      {data.lineUrl ? (
        <a className="pw-link pw-link-line" href={data.lineUrl} target="_blank" rel="noopener noreferrer" aria-label={`${name} の公式LINE`}>
          公式LINE（店内マップ確認）
          <span aria-hidden="true">↗</span>
        </a>
      ) : null}
    </div>
  );
}

export function RateSummary({ data, top = 6, showAllToggle = true }: { data: PworldShopMap; top?: number; showAllToggle?: boolean }) {
  const [all, setAll] = useState(false);
  if (!data.rates.length) return <p className="none-text">P-WORLDに設置機種の掲載がありません。</p>;
  const listed = data.rates.reduce((n, g) => n + g.count, 0);
  return (
    <div className="pw-rates">
      <div className="pw-rate-chips">
        {data.slotTotal ? (
          <span className="pw-rate-chip is-total">
            パチスロ <b>{data.slotTotal}</b>台
          </span>
        ) : (
          <span className="pw-rate-chip is-total">
            パチスロ <b>{listed}</b>台
          </span>
        )}
        {data.rates.map((g) => (
          <span className="pw-rate-chip" key={g.rate}>
            {g.rate} <b>{g.count}</b>台
          </span>
        ))}
      </div>
      {data.rates.map((g) => {
        const rows = all ? g.machines : g.machines.slice(0, top);
        return (
          <div className="pw-rate" key={g.rate}>
            <h4 className="pw-rate-head">
              <span>{g.rate}</span>
              <small>
                {g.count}台・{g.machines.length}機種
              </small>
            </h4>
            <ol className="pw-machines">
              {rows.map((m) => (
                <li key={m.name}>
                  <span className="pw-machine-name">{m.name}</span>
                  <span className="pw-machine-count">{m.count != null ? `${m.count}台` : ""}</span>
                </li>
              ))}
            </ol>
            {!all && g.machines.length > top ? <p className="pw-more-n">ほか{g.machines.length - top}機種</p> : null}
          </div>
        );
      })}
      {showAllToggle && data.rates.some((g) => g.machines.length > top) ? (
        <button type="button" className="pw-toggle" onClick={() => setAll((v) => !v)} aria-expanded={all}>
          {all ? "主要機種だけ表示" : "設置機種をすべて表示"}
        </button>
      ) : null}
    </div>
  );
}

type Viewer = { images: PworldMapImage[]; index: number; shopId: string } | null;

export function MapImageModal({ viewer, onClose, onIndex }: { viewer: Viewer; onClose: () => void; onIndex: (i: number) => void }) {
  useEffect(() => {
    if (!viewer) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && viewer.index < viewer.images.length - 1) onIndex(viewer.index + 1);
      if (e.key === "ArrowLeft" && viewer.index > 0) onIndex(viewer.index - 1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [viewer, onClose, onIndex]);
  if (!viewer) return null;
  const img = viewer.images[viewer.index];
  const name = shopName(viewer.shopId);
  return <ModalBody viewer={viewer} img={img} name={name} onClose={onClose} onIndex={onIndex} />;
}

function ModalBody({ viewer, img, name, onClose, onIndex }: { viewer: NonNullable<Viewer>; img: PworldMapImage; name: string; onClose: () => void; onIndex: (i: number) => void }) {
  const [zoom, setZoom] = useState(false);
  return createPortal(
    <div className="map-modal pw-modal" role="dialog" aria-modal="true" aria-label={`${name} の島図拡大`} onClick={onClose}>
      <div className="map-modal-card pw-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="pw-modal-head">
          <b>{name}</b>
          <span>
            {img.label}
            {viewer.images.length > 1 ? `（${viewer.index + 1}/${viewer.images.length}）` : ""}
          </span>
        </div>
        <div className={`pw-modal-img${zoom ? " is-zoom" : ""}`} onClick={() => setZoom((v) => !v)}>
          <img src={assetUrl(img.src)} alt={`${name} ${img.label}`} width={img.width} height={img.height} loading="lazy" decoding="async" style={zoom ? { width: Math.max(img.width, 1100) } : undefined} />
        </div>
        <div className="pw-modal-tools">
          <button type="button" className="chip" aria-pressed={zoom} onClick={() => setZoom((v) => !v)}>
            {zoom ? "全体を表示" : "拡大して横スクロール"}
          </button>
          <a className="chip" href={assetUrl(img.src)} target="_blank" rel="noopener noreferrer">
            原寸で開く
          </a>
        </div>
        <div className="map-modal-actions">
          {viewer.images.length > 1 ? (
            <div className="pw-modal-nav">
              <button type="button" className="chip" disabled={viewer.index === 0} onClick={() => onIndex(viewer.index - 1)}>
                ← 前
              </button>
              <button type="button" className="chip" disabled={viewer.index === viewer.images.length - 1} onClick={() => onIndex(viewer.index + 1)}>
                次 →
              </button>
            </div>
          ) : (
            <span />
          )}
          <button type="button" className="chip" onClick={onClose}>
            閉じる
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export function MapGallery({ data, onOpen }: { data: PworldShopMap; onOpen: (index: number) => void }) {
  const name = shopName(data.shopId);
  return (
    <div className={`pw-gallery${data.images.length === 1 ? " is-single" : ""}`}>
      {data.images.map((img, i) => (
        <figure className="pw-fig" key={img.src}>
          <button type="button" className="pw-fig-btn" onClick={() => onOpen(i)} aria-label={`${name} ${img.label} を拡大`}>
            <img src={assetUrl(img.thumb)} alt={`${name} ${img.label}`} loading="lazy" decoding="async" />
            <span className="pw-zoom" aria-hidden="true">
              拡大
            </span>
          </button>
          <figcaption>
            <b>{img.label}</b>
            <small>{imageKindLabel(img)}</small>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
