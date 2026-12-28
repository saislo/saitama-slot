import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { diary, diaryBySlug } from "../data/diary";
import { diaryAuthorOf, type DiaryAuthor } from "../data/diaryAuthors";
import { shopById } from "../data/shops";
import type { DiaryArticle } from "../data/types";
import { publicAsset } from "../lib/asset";
import { md, mdw, msUntilNextJstMidnight, norm, parseDate, shiftDate, todayJst, weekday } from "../lib/dates";

const RECENT_DAYS = 2;

function useTodayJst() {
  const [today, setToday] = useState(() => todayJst());

  useEffect(() => {
    let timer = 0;
    const sync = () => {
      window.clearTimeout(timer);
      setToday(todayJst());
      timer = window.setTimeout(sync, msUntilNextJstMidnight() + 50);
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") sync();
    };
    sync();
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onVisible);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onVisible);
    };
  }, []);

  return today;
}

function dateSearchText(iso: string) {
  const { y, m, d } = parseDate(iso);
  const mm = String(m).padStart(2, "0");
  const dd = String(d).padStart(2, "0");
  return [iso, `${y}${mm}${dd}`, `${m}/${d}`, `${mm}/${dd}`, `${m}-${d}`, `${mm}-${dd}`, `${m}月${d}日`, `${y}年${m}月${d}日`, md(iso), mdw(iso), weekday(iso)].join(" ");
}

function articleSearchText(article: DiaryArticle) {
  const shop = shopById[article.shopId];
  const author = diaryAuthorOf(article.author);
  return `${article.title} ${article.excerpt} ${article.body.join(" ")} ${shop?.name ?? ""} ${shop?.area ?? ""} ${shop?.city ?? ""} ${(shop?.aliases ?? []).join(" ")} ${author?.name ?? ""} ${author?.handle ?? ""} ${dateSearchText(article.date)}`;
}

function uniqueDiaryDates() {
  return [...new Set(diary.map((article) => article.date))].sort((a, b) => (a < b ? 1 : -1));
}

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

function DiaryRow({ article }: { article: DiaryArticle }) {
  const author = diaryAuthorOf(article.author);
  return (
    <li className="diary-row">
      <Link to={`/diary/${article.slug}`}>
        {author ? (
          <span className="diary-thumb diary-thumb-author">
            <AuthorAvatar author={author} />
          </span>
        ) : (
          <span className="diary-thumb" aria-hidden="true">
            {shopById[article.shopId]?.name.slice(0, 2)}
          </span>
        )}
        <span className="diary-text">
          <b>
            {article.date.slice(0, 4)}年 {Number(article.date.slice(5, 7))}月{Number(article.date.slice(8))}日
            <br />
            {article.title}
          </b>
          <span className="entry-meta">
            <span>{shopById[article.shopId]?.name}</span>
            <span>{mdw(article.date)}</span>
          </span>
          {author && (
            <span className="diary-author-line">
              記事元：{author.name} <span className="diary-author-handle">{author.handle}</span>
            </span>
          )}
          <span className="entry-excerpt">{article.excerpt}</span>
        </span>
      </Link>
    </li>
  );
}

export function DiaryListPage() {
  const today = useTodayJst();
  const recentFrom = shiftDate(today, -RECENT_DAYS);
  const [pickedDate, setPickedDate] = useState("");
  const [q, setQ] = useState("");
  const dateOptions = useMemo(() => uniqueDiaryDates(), []);
  const nq = norm(q);
  const searching = Boolean(nq);
  const defaultRecent = !pickedDate && !searching;
  const dateMin = dateOptions.length ? dateOptions[dateOptions.length - 1] : today;
  const dateMax = dateOptions.length ? (dateOptions[0] > today ? dateOptions[0] : today) : today;

  const filtered = useMemo(() => {
    return diary.filter((article) => {
      if (pickedDate) {
        if (article.date !== pickedDate) return false;
      } else if (!searching && article.date < recentFrom) {
        return false;
      }
      if (!nq) return true;
      return norm(articleSearchText(article)).includes(nq);
    });
  }, [pickedDate, searching, recentFrom, nq]);

  const selectDates = pickedDate && !dateOptions.includes(pickedDate) ? [pickedDate, ...dateOptions] : dateOptions;
  const pickedHasArticles = !pickedDate || diary.some((article) => article.date === pickedDate);
  const defaultDateLabel = searching ? "すべての日付" : "2日前まで";

  function clearDate() {
    setPickedDate("");
  }

  function pickDate(next: string) {
    setPickedDate(next);
  }

  return (
    <div className="wrap">
      <div className="mast mast-plain">
        <div className="mast-text">
          <h1>主な記事一覧</h1>
          <div className="mast-sub">
            <span className="count">{filtered.length}件</span>
          </div>
        </div>
      </div>
      {dateOptions.length > 0 ? (
        <div className="kak-date-filter">
          <label htmlFor="diary-date-select">日付で絞り込む</label>
          <div className="chips kak-date-chips" role="tablist" aria-label="日付">
            <button type="button" className="chip" aria-pressed={!pickedDate} onClick={clearDate}>
              {defaultDateLabel}
            </button>
            {dateOptions.map((dt) => (
              <button key={dt} type="button" className="chip" aria-pressed={pickedDate === dt} onClick={() => pickDate(dt)}>
                {md(dt)}({weekday(dt)})
              </button>
            ))}
          </div>
          <select id="diary-date-select" value={pickedDate} onChange={(e) => pickDate(e.target.value)}>
            <option value="">{defaultDateLabel}</option>
            {selectDates.map((dt) => (
              <option key={dt} value={dt}>
                {dateOptions.includes(dt) ? `${md(dt)}(${weekday(dt)})` : dt}
              </option>
            ))}
          </select>
          <div className="kak-date-pick">
            <input
              id="diary-date-input"
              type="date"
              min={dateMin}
              max={dateMax}
              value={pickedDate}
              onChange={(e) => pickDate(e.target.value)}
              aria-label="日付を選ぶ"
            />
            <button type="button" className="kak-date-clear" onClick={clearDate} disabled={!pickedDate}>
              クリア
            </button>
          </div>
        </div>
      ) : null}
      <div className="search">
        <label htmlFor="diary-q">店名・記事名・日付で探す</label>
        <input
          id="diary-q"
          type="search"
          placeholder="例: マルハン、カバネリ、12/21"
          autoComplete="off"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      {defaultRecent ? (
        <p className="kak-recent-note">※ 2日前までを表示中（過去分は日付検索・キーワード検索から探せます）</p>
      ) : null}
      {filtered.length > 0 ? (
        <ul className="entries">
          {filtered.map((article) => (
            <DiaryRow key={article.slug} article={article} />
          ))}
        </ul>
      ) : (
        <p className="empty">
          {pickedDate && !pickedHasArticles
            ? "この日付の記事はありません。"
            : pickedDate
              ? "この日付の条件に合う記事はありません。"
              : defaultRecent
                ? "直近2日の記事はありません。"
                : "この条件の記事はありません。"}
        </p>
      )}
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
