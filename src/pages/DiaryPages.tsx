import { Link, useParams } from "react-router-dom";
import { diary, diaryBySlug } from "../data/diary";
import { diaryAuthorOf, type DiaryAuthor } from "../data/diaryAuthors";
import { shopById } from "../data/shops";
import { publicAsset } from "../lib/asset";
import { mdw } from "../lib/dates";

/** 記事元の丸型Xアイコン */
function AuthorAvatar({ author, className }: { author: DiaryAuthor; className?: string }) {
  return (
    <img
      className={className ? `diary-author-avatar ${className}` : "diary-author-avatar"}
      src={publicAsset(author.icon)}
      alt={`${author.name}さんのXアイコン`}
      width={96}
      height={96}
      loading="lazy"
      decoding="async"
    />
  );
}

export function DiaryListPage() {
  return (
    <div className="wrap">
      <div className="mast mast-plain">
        <div className="mast-text">
          <h1>埼玉稼働記録 etc...</h1>
        </div>
      </div>
      <ul className="entries">
        {diary.map((a) => {
          const author = diaryAuthorOf(a.author);
          return (
            <li className="diary-row" key={a.slug}>
              <Link to={`/diary/${a.slug}`}>
                {author ? (
                  <span className="diary-thumb diary-thumb-author">
                    <AuthorAvatar author={author} />
                  </span>
                ) : (
                  <span className="diary-thumb" aria-hidden="true">
                    {shopById[a.shopId]?.name.slice(0, 2)}
                  </span>
                )}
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
                  {author && (
                    <span className="diary-author-line">
                      記事元：{author.name} <span className="diary-author-handle">{author.handle}</span>
                    </span>
                  )}
                  <span className="entry-excerpt">{a.excerpt}</span>
                </span>
              </Link>
            </li>
          );
        })}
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
  const author = diaryAuthorOf(article.author);
  return (
    <div className="wrap">
      <article className="article">
        <div className="mast mast-plain">
          <div className="mast-text">
            <h1>{article.title}</h1>
          </div>
        </div>
        {author && (
          <a className="diary-author-card" href={author.xUrl} target="_blank" rel="noopener noreferrer">
            <AuthorAvatar author={author} className="diary-author-avatar-lg" />
            <span className="diary-author-card-text">
              <span className="diary-author-label">記事元</span>
              <b>{author.name}</b>
              <span className="diary-author-handle">{author.handle}</span>
            </span>
            <span className="diary-author-x" aria-hidden="true">
              X
            </span>
          </a>
        )}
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
