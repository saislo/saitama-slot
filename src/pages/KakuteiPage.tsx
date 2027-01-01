import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { KakuteiReportForm } from "../components/KakuteiReportForm";
import { formatKakCount, groupKakMarks, groupMarkClass, kakuteiByMonth, kakuteiDaysForPage } from "../data/kakutei";
import { shopById } from "../data/shops";
import { AREAS } from "../data/types";
import { md, mdw, msUntilNextJstMidnight, norm, parseDate, shiftDate, todayJst, weekday } from "../lib/dates";
import { useMyhome } from "../lib/myhome";

const MONTHS = ["2026-10", "2026-11", "2026-12", "2027-01"];
const PREF_KEY = "saitama_area";
const RECENT_DAYS = 3;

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

function allKakuteiDays() {
  return kakuteiDaysForPage(Object.values(kakuteiByMonth).flat()).sort((a, b) => (a.date < b.date ? 1 : -1));
}

function dateSearchText(iso: string) {
  const { y, m, d } = parseDate(iso);
  const mm = String(m).padStart(2, "0");
  const dd = String(d).padStart(2, "0");
  return [iso, `${y}${mm}${dd}`, `${m}/${d}`, `${mm}/${dd}`, `${m}-${d}`, `${mm}-${dd}`, `${m}月${d}日`, `${y}年${m}月${d}日`, md(iso), mdw(iso), weekday(iso)].join(" ");
}

function rowSearchText(shopId: string, topic: string | undefined, marks: { machine: string; emoji: string; count?: number; note?: string }[]) {
  const shop = shopById[shopId];
  const markText = marks.map((mk) => `${mk.machine} ${mk.emoji} ${formatKakCount(mk.count)} ${mk.note ?? ""}`).join(" ");
  return `${shop?.name ?? ""} ${shop?.area ?? ""} ${shop?.city ?? ""} ${(shop?.aliases ?? []).join(" ")} ${topic ?? ""} ${markText}`;
}

export function KakuteiPage() {
  const { month } = useParams();
  const nav = useNavigate();
  const ym = MONTHS.includes(month ?? "") ? month! : "2027-01";
  const my = useMyhome();
  const today = useTodayJst();
  const recentFrom = shiftDate(today, -RECENT_DAYS);
  const [area, setArea] = useState(() => localStorage.getItem(PREF_KEY) || "");
  const [pickedDate, setPickedDate] = useState("");
  const [q, setQ] = useState("");
  const monthDays = kakuteiDaysForPage(kakuteiByMonth[ym] ?? []);
  const allDays = useMemo(() => allKakuteiDays(), []);
  const dateOptions = useMemo(() => allDays.map((day) => day.date), [allDays]);
  const nq = norm(q);
  const searching = Boolean(nq);
  const defaultRecent = !pickedDate && !searching;
  const dateMin = dateOptions.length ? dateOptions[dateOptions.length - 1] : today;
  const dateMax = dateOptions.length ? (dateOptions[0] > today ? dateOptions[0] : today) : today;

  const filteredDays = useMemo(() => {
    const source = pickedDate || searching ? allDays : monthDays;
    return source
      .filter((day) => {
        if (pickedDate) return day.date === pickedDate;
        if (searching) return true;
        return day.date >= recentFrom;
      })
      .map((day) => ({
        ...day,
        rows: day.rows.filter((row) => {
          const shop = shopById[row.shopId];
          if (!shop) return false;
          if (area === "マイホ") return my.has(row.shopId);
          if (area && shop.area !== area) return false;
          if (!nq) return true;
          if (norm(dateSearchText(day.date)).includes(nq)) return true;
          return norm(rowSearchText(row.shopId, row.topic, row.marks)).includes(nq);
        }),
      }))
      .filter((d) => d.rows.length);
  }, [allDays, monthDays, area, my, pickedDate, nq, searching, recentFrom]);

  const hitCount = filteredDays.reduce((n, day) => n + day.rows.length, 0);
  const selectDates = pickedDate && !dateOptions.includes(pickedDate) ? [pickedDate, ...dateOptions] : dateOptions;
  const pickedHasReports = !pickedDate || allDays.some((day) => day.date === pickedDate);
  const defaultDateLabel = searching ? "すべての日付" : "3日前まで";

  function clearDate() {
    setPickedDate("");
  }

  function pickDate(next: string) {
    setPickedDate(next);
  }

  return (
    <div className="wrap kak-page">
      <div className="mast mast-plain">
        <div className="mast-text">
          <h1>埼玉確定報告</h1>
          <div className="mast-sub">
            <span className="count">{hitCount}件</span>
          </div>
        </div>
      </div>
      <div className="month-tabs">
        {MONTHS.map((m) => (
          <Link key={m} to={`/kakutei/${m}`} aria-current={ym === m ? "true" : undefined} onClick={(e) => { e.preventDefault(); setPickedDate(""); nav(`/kakutei/${m}`); }}>
            {Number(m.slice(5))}月
          </Link>
        ))}
      </div>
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
      {allDays.length > 0 ? (
        <div className="kak-date-filter">
          <label htmlFor="kak-date-select">日付で絞り込む</label>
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
          <select id="kak-date-select" value={pickedDate} onChange={(e) => pickDate(e.target.value)}>
            <option value="">{defaultDateLabel}</option>
            {selectDates.map((dt) => (
              <option key={dt} value={dt}>
                {dateOptions.includes(dt) ? `${md(dt)}(${weekday(dt)})` : dt}
              </option>
            ))}
          </select>
          <div className="kak-date-pick">
            <input
              id="kak-date-input"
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
        <label htmlFor="kak-q">店名・機種名・日付で探す</label>
        <input
          id="kak-q"
          type="search"
          placeholder="例: マルハン、カバネリ、12/27"
          autoComplete="off"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      {defaultRecent ? (
        <p className="kak-recent-note">※ 3日前までを表示中（過去分は日付検索・キーワード検索から探せます）</p>
      ) : null}
      <p className="kak-key">
        <span>🌈 設定6</span>
        <span>🦒🐸🎇🍁⚡️🍀 設定5以上</span>
        <span>🏆🥇設定4以上</span>
      </p>
      {filteredDays.map((day) => {
        const counts: Record<string, number> = {};
        day.rows.forEach((row) =>
          row.marks.forEach((mk) => {
            if (!mk.emoji) return;
            counts[mk.emoji] = (counts[mk.emoji] || 0) + (mk.count ?? 1);
          }),
        );
        return (
          <section className="kak-day" key={day.date} id={`d${day.date.slice(8)}`}>
            <h2 className="dnum">
              <b>{md(day.date)}</b>
              <small className="dw">({weekday(day.date)})</small>
              {day.flash ? <small>速報</small> : null}
              <small className="sec-n">{day.rows.length}店</small>
              <span className="kak-marks">
                {Object.entries(counts).map(([emoji, n]) => (
                  <span key={emoji}>
                    {emoji}
                    <b>{n}</b>
                  </span>
                ))}
              </span>
            </h2>
            <ul className="kak-rows">
              {day.rows.map((row) => {
                const shop = shopById[row.shopId];
                return (
                  <li className="row row-link kak-row" key={row.shopId}>
                    <span className="row-head">
                      <Link className="store" to={`/shop/${row.shopId}`}>
                        {shop?.name}
                      </Link>
                      {row.topic ? <span className="kak-topic">{row.topic}</span> : null}
                    </span>
                    <div className="kak-foot">
                      <ul className="kak-chips">
                        {groupKakMarks(row.marks).map((group, gi) => (
                          <li className={groupMarkClass(group.marks)} key={`${group.machine}-${gi}`}>
                            {group.machine}
                            <span className="kak-mark-bits">
                              {group.marks.map((mk, i) => (
                                <span key={`${mk.emoji}-${i}`}>
                                  {mk.emoji}
                                  {formatKakCount(mk.count) ? <small>{formatKakCount(mk.count)}</small> : null}
                                </span>
                              ))}
                              {group.notes.length ? <small>（{group.notes.join("・")}）</small> : null}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
      {!searching && !pickedDate && monthDays.length === 0 ? <p className="empty">この月の確定報告はまだありません。</p> : null}
      {filteredDays.length === 0 && (searching || pickedDate || monthDays.length > 0) ? (
        <p className="empty">
          {pickedDate && !pickedHasReports
            ? "この日付の確定報告はありません。"
            : area === "マイホ" && my.ids.length === 0
              ? "店舗情報で店の★を押すとここに出ます"
              : area === "マイホ"
                ? pickedDate
                  ? "登録したマイホに、この日付の確定報告はありません。"
                  : defaultRecent
                    ? "登録したマイホに、直近3日の確定報告はありません。"
                    : "登録したマイホに、条件に合う確定報告はありません。"
                : pickedDate
                  ? "この日付の条件に合うお店はありません。"
                  : defaultRecent
                    ? "直近3日の条件に合う確定報告はありません。"
                    : "この条件のお店はありません。"}
        </p>
      ) : null}
      <KakuteiReportForm />
      <p className="note">来店した方からの報告をまとめた参考情報です。ホールの公式情報ではありません。</p>
    </div>
  );
}
