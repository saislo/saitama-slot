import { Link, useNavigate, useParams } from "react-router-dom";
import { calendarMonths, eventsInMonth } from "../data/calendar";
import { SITE } from "../data/site";
import { daysInMonth, defaultListedMonth, startWeekday } from "../lib/dates";

export function CalendarPage() {
  const { month } = useParams();
  const nav = useNavigate();
  const ym = calendarMonths.includes(month ?? "") ? month! : defaultListedMonth(calendarMonths);
  const [y, m] = ym.split("-").map(Number);
  const events = eventsInMonth(ym);
  const blanks = startWeekday(y, m);
  const dim = daysInMonth(y, m);

  return (
    <div className="wrap wide">
      <div className="mast mast-plain">
        <div className="mast-text">
          <h1>埼玉注目カレンダー</h1>
        </div>
      </div>
      <div className="month-tabs">
        {calendarMonths.map((item) => (
          <Link key={item} to={`/calendar/${item}`} aria-current={ym === item ? "true" : undefined} onClick={(e) => { e.preventDefault(); nav(`/calendar/${item}`); }}>
            {Number(item.slice(5))}月
          </Link>
        ))}
      </div>
      <div className="cal">
        <div className="cal-head">
          <span className="sun">日</span>
          <span>月</span>
          <span>火</span>
          <span>水</span>
          <span>木</span>
          <span>金</span>
          <span className="sat">土</span>
        </div>
        <div className="cal-body">
          {Array.from({ length: blanks }).map((_, i) => (
            <div className="day pad" aria-hidden="true" key={`p${i}`} />
          ))}
          {Array.from({ length: dim }).map((_, i) => {
            const d = i + 1;
            const iso = `${ym}-${String(d).padStart(2, "0")}`;
            const wd = new Date(y, m - 1, d).getDay();
            const dayEvents = events.filter((e) => e.date === iso);
            const bdays = dayEvents.filter((e) => e.kind === "bday");
            const rest = dayEvents.filter((e) => e.kind !== "bday");
            return (
              <div className={`day${iso === SITE.featuredDate ? " today" : ""}${dayEvents.length ? "" : " none"}`} key={iso}>
                <div className={`dnum${wd === 0 ? " sun" : ""}${wd === 6 ? " sat" : ""}`}>
                  <b>{d}</b>
                  <small className="dw">({"日月火水木金土"[wd]})</small>
                </div>
                {rest.map((e) => (
                  <div className={`ev ${e.kind === "anniv" ? "ev-anniv" : "ev-note"}`} key={e.title}>
                    {e.shopId ? (
                      <Link to={`/shop/${e.shopId}`}>
                        <b>{e.title}</b>
                        {e.detail ? <span>{e.detail}</span> : null}
                      </Link>
                    ) : (
                      <>
                        <b>{e.title}</b>
                        {e.detail ? <span>{e.detail}</span> : null}
                      </>
                    )}
                    {e.sourceUrl ? (
                      <a className="src" href={e.sourceUrl} target="_blank" rel="noreferrer">P-WORLD</a>
                    ) : null}
                  </div>
                ))}
                {bdays.length ? (
                  <div className="ev bday">
                    <em>キャラ誕</em>
                    {bdays.map((e) => (
                      <span key={e.title}>{e.title}</span>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
      <p className="note">内容は変更になる場合があります。</p>
    </div>
  );
}
