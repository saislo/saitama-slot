import { useCallback, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { StarButton } from "../components/StarButton";
import { MapGallery, MapImageModal, PworldLinks, RateSummary } from "../components/PworldMap";
import { eventHistory } from "../data/events";
import { PWORLD_CHECKED, pworldMapByShop } from "../data/maps";
import { shopById, shops } from "../data/shops";
import { md, mdw, monthLabel } from "../lib/dates";

export function ShopDetailPage() {
  const { id = "" } = useParams();
  const shop = shopById[id];
  const history = eventHistory(id);
  const map = pworldMapByShop[id];
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const closeViewer = useCallback(() => setViewerIndex(null), []);
  const moveViewer = useCallback((i: number) => setViewerIndex(i), []);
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
          {shop.slots20 ? (
            <div>
              <dt>20スロ台数</dt>
              <dd>{`${shop.slots20}台`}</dd>
            </div>
          ) : null}
          {shop.machines ? (
            <div>
              <dt>台数</dt>
              <dd>{shop.machines}</dd>
            </div>
          ) : null}
          {!shop.slots20 && !shop.machines ? (
            <div>
              <dt>20スロ台数</dt>
              <dd>
                <span className="none-text">未登録</span>
              </dd>
            </div>
          ) : null}
          {shop.entry ? (
            <div>
              <dt>入場方法</dt>
              <dd>{shop.entry}</dd>
            </div>
          ) : null}
          <div>
            <dt>交換率</dt>
            <dd className="rates">{shop.rates ? shop.rates.split("\n").map((line) => <span key={line}>{line}<br /></span>) : <span className="none-text">未登録</span>}</dd>
          </div>
        </dl>
      </section>
      <section className="sec shop-pwmap">
        <h2>
          島図・設置構成（P-WORLD参照）
          {map?.images.length ? <small className="sec-n">島図画像 {map.images.length}枚</small> : null}
        </h2>
        {map ? (
          <div className="pw-card is-detail">
            {map.images.length ? <MapGallery data={map} onOpen={(i) => setViewerIndex(i)} /> : <p className="pw-noimg">P-WORLDに島図画像の掲載なし（設置構成のみ）</p>}
            <RateSummary data={map} top={6} />
            <PworldLinks data={map} />
            <p className="pw-src-note">
              {md(PWORLD_CHECKED)}時点のP-WORLD掲載内容です。
              <Link to="/maps">島図一覧を見る</Link>
            </p>
          </div>
        ) : (
          <span className="none-text">未登録</span>
        )}
      </section>
      <MapImageModal
        viewer={map && viewerIndex !== null ? { images: map.images, index: viewerIndex, shopId: map.shopId } : null}
        onClose={closeViewer}
        onIndex={moveViewer}
      />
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
