import type { FloorMap } from "../data/types";
import { shopName } from "../data/shops";

export function floorMapSvg(map: FloorMap) {
  const title = shopName(map.shopId);
  const islands = map.islands
    .map((isl) => {
      const machines = isl.machines
        .map((m, i) => {
          const y = isl.y + 28 + i * 22;
          return `<g>
            <rect x="${isl.x + 6}" y="${y}" width="28" height="18" rx="3" fill="#24301c" stroke="#3a4a30"/>
            <text x="${isl.x + 20}" y="${y + 13}" text-anchor="middle" font-size="10" font-weight="700" fill="#A3E635">${m.no}</text>
            <text x="${isl.x + 38}" y="${y + 13}" font-size="10" fill="#ffffff">${escapeXml(m.name)}</text>
          </g>`;
        })
        .join("");
      return `<g>
        <rect x="${isl.x}" y="${isl.y}" width="${isl.w}" height="${isl.h}" rx="8" fill="#171c14" stroke="#7CB518"/>
        <text x="${isl.x + 8}" y="${isl.y + 18}" font-size="12" font-weight="900" fill="#A3E635">${escapeXml(isl.label)}</text>
        ${machines}
      </g>`;
    })
    .join("");
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${map.width} ${map.height}" width="${map.width}" height="${map.height}">
  <rect width="100%" height="100%" fill="#10140c"/>
  <text x="20" y="28" font-size="18" font-weight="900" fill="#ffffff" font-family="Noto Sans JP, sans-serif">${escapeXml(title)} 島図（見本）</text>
  <text x="20" y="${map.height - 16}" font-size="11" fill="#a8b59a" font-family="Noto Sans JP, sans-serif">試作の見本配置です。実データに差し替えできます。</text>
  ${islands}
</svg>`;
}

function escapeXml(s: string) {
  return s.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]!);
}

export function FloorMapSvg({ map, className }: { map: FloorMap; className?: string }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: floorMapSvg(map).replace(/^<\?xml[^>]*>/, "") }} />;
}

export function downloadMap(map: FloorMap) {
  const blob = new Blob([floorMapSvg(map)], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${shopName(map.shopId)}_島図.svg`;
  a.click();
  URL.revokeObjectURL(url);
}
