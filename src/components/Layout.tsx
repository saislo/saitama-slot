import { useEffect, useState, type FormEvent } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { SITE } from "../data/site";
import { msUntilNextJstMidnight, relDay } from "../lib/dates";
import { Icons } from "./Icons";
import { SaisloMark, SaisloWordmark } from "./SaisloMark";

const tabs = [
  { to: "/", label: "本日", icon: Icons.today, end: true },
  { to: "/list", label: "過去", icon: Icons.list },
  { to: "/shop", label: "店舗", icon: Icons.shop },
  { to: "/diary", label: "記事", icon: Icons.diary },
  { to: "/data", label: "データ", icon: Icons.data },
  { to: "/kakutei", label: "確定", icon: Icons.kakutei },
  { to: "/calendar", label: "注目", icon: Icons.calendar },
  { to: "/maps", label: "島図", icon: Icons.maps },
];

export function Layout() {
  const loc = useLocation();
  const nav = useNavigate();
  const [, setJstDay] = useState(() => SITE.featuredDate);
  const todayLabel = relDay(SITE.featuredDate) === "明日" ? "明日" : "本日";
  const [q, setQ] = useState("");

  useEffect(() => {
    let timer = 0;
    const schedule = () => {
      timer = window.setTimeout(() => {
        setJstDay(SITE.featuredDate);
        schedule();
      }, msUntilNextJstMidnight() + 50);
    };
    schedule();
    return () => window.clearTimeout(timer);
  }, []);

  const onSearch = (ev: FormEvent) => {
    ev.preventDefault();
    const query = q.trim();
    nav(query ? `/shop?q=${encodeURIComponent(query)}` : "/shop");
  };

  return (
    <>
      <header className="top">
        <NavLink className="brand" to="/" end aria-label="埼スロ">
          <SaisloWordmark />
        </NavLink>
        <nav className="desk-nav" aria-label="メインメニュー">
          {tabs.map((tab) => {
            const current =
              tab.to === "/"
                ? loc.pathname === "/"
                : loc.pathname === tab.to || loc.pathname.startsWith(`${tab.to}/`);
            return (
              <NavLink key={tab.to} to={tab.to} end={tab.end} aria-current={current ? "page" : undefined}>
                {tab.to === "/" ? todayLabel : tab.label}
              </NavLink>
            );
          })}
        </nav>
        <form className="top-search" onSubmit={onSearch} role="search">
          <label className="sr" htmlFor="top-q">
            ホール検索
          </label>
          <input
            id="top-q"
            type="search"
            placeholder="ホール名・エリア"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            autoComplete="off"
          />
        </form>
        <a className="top-line" href={SITE.openChatUrl} target="_blank" rel="noopener">
          埼スロ
        </a>
        <a className="x-link" href={SITE.xUrl} target="_blank" rel="noopener" aria-label={`X ${SITE.xHandle}`} title={SITE.xHandle}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 4h4.2l4.1 5.7L17.2 4H20l-6.3 7.3L20.4 20h-4.2l-4.5-6.2L6.6 20H4l6.7-7.8L4 4Z" />
          </svg>
        </a>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="foot">
        <a className="openchat" href={SITE.openChatUrl} target="_blank" rel="noopener">
          <SaisloMark className="openchat-mark" />
          <span className="openchat-text">
            <b>LINEオープンチャット「埼スロ」に参加する</b>
            <small>埼玉ホールの抽選人数・確定報告・最新情報をリアルタイム共有（4,000人突破）</small>
          </span>
        </a>
        <div className="foot-notice">
          <p>掲載内容は各ホールの告知などの公開情報をもとに作成しており、変更になる場合があります。ホールの公式情報ではありません。</p>
          <p>各ホールのHPやSNS等で最終確認することを推奨します。</p>
        </div>
        <p className="foot-links">
          <a href={SITE.xUrl} target="_blank" rel="noopener">
            X {SITE.xHandle}
          </a>
        </p>
      </footer>
      <nav className="tabs" aria-label="メニュー">
        {tabs.map((tab) => {
          const current =
            tab.to === "/"
              ? loc.pathname === "/"
              : loc.pathname === tab.to || loc.pathname.startsWith(`${tab.to}/`);
          return (
            <NavLink key={tab.to} to={tab.to} end={tab.end} aria-current={current ? "page" : undefined}>
              {tab.icon}
              <span>{tab.to === "/" ? todayLabel : tab.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </>
  );
}
