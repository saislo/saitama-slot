import { Link, useParams } from "react-router-dom";
import { diary, diaryBySlug } from "../data/diary";
import { shopById } from "../data/shops";
import { mdw } from "../lib/dates";

export function DiaryListPage() {
  return (
    <div className="wrap">
      <div className="mast mast-plain">
        <div className="mast-text">
          <h1>埼玉稼働記録 etc...</h1>
        </div>
      </div>
      <ul className="entries">
        {diary.map((a) => (
          <li className="diary-row" key={a.slug}>
            <Link to={`/diary/${a.slug}`}>
              <span className="diary-thumb" aria-hidden="true">
                {shopById[a.shopId]?.name.slice(0, 2)}
              </span>
              <span className="diary-text">
                <b>
                  {a.date.slice(0, 4)}年 {Number(a.date.slice(5, 7))}月{Number(a.date.slice(8))}日
                  <br />
                  {a.title}
                </b>
                <span className="entry-meta">
                  <span>{shopById[a.shopId]?.name}</span>
                  <span>{mdw(a.date)}</span>
                </span>
                <span className="entry-excerpt">{a.excerpt}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DiaryDetailPage() {
  const { slug = "" } = useParams();
  const article = diaryBySlug(slug);
  if (!article) {
    return (
      <div className="wrap">
        <p className="empty">記事が見つかりません。</p>
      </div>
    );
  }
  const shop = shopById[article.shopId];
  return (
    <div className="wrap">
      <article className="article">
        <div className="mast mast-plain">
          <div className="mast-text">
            <h1>{article.title}</h1>
          </div>
        </div>
        <dl className="entry-info">
          <div>
            <dt>日付</dt>
            <dd>{mdw(article.date)}</dd>
          </div>
          <div>
            <dt>店舗</dt>
            <dd>
              <Link to={`/shop/${article.shopId}`}>{shop?.name}</Link>
            </dd>
          </div>
        </dl>
        {article.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <Link className="result-link" to={`/list/${article.date}`}>
          この日の店舗リストを見る
        </Link>
      </article>
    </div>
  );
}
