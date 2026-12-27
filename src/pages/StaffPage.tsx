import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { shops } from "../data/shops";
import { md, shiftDate, todayJst } from "../lib/dates";
import {
  canNativeShare,
  copyText,
  eventLine,
  eventTsv,
  formatJstStamp,
  formatStaffDate,
  KAKUTEI_INSERTS,
  kakuteiLine,
  kakuteiTsv,
  normalizeHallName,
  postStaffSubmission,
  readStaffAuthor,
  readStaffHistory,
  readStaffUnlocked,
  searchShops,
  shareText,
  SHOP_UPDATE_CHIPS,
  shopLine,
  shopTsv,
  SIMPLE_INSERTS,
  simpleDateToken,
  simpleLine,
  simpleTsv,
  STAFF_PASSPHRASE,
  STAFF_SHEET_URL,
  STAFF_SIMPLE_SHEET_URL,
  STAFF_TABS,
  SUBMIT_ENDPOINT,
  writeStaffAuthor,
  writeStaffHistory,
  writeStaffUnlocked,
  type StaffHistoryItem,
  type StaffTabId,
} from "../lib/staff";

type StaffMode = "simple" | "detail";

function insertAtCursor(el: HTMLTextAreaElement | null, current: string, token: string, setValue: (next: string) => void) {
  if (!el) {
    setValue(current + token);
    return;
  }
  const start = el.selectionStart ?? current.length;
  const end = el.selectionEnd ?? current.length;
  const next = `${current.slice(0, start)}${token}${current.slice(end)}`;
  setValue(next);
  requestAnimationFrame(() => {
    el.focus();
    const pos = start + token.length;
    el.setSelectionRange(pos, pos);
  });
}

function insertHallName(el: HTMLTextAreaElement | null, current: string, name: string, setValue: (next: string) => void) {
  const hall = normalizeHallName(name);
  if (!el) {
    const prefix = current && !/\s$/.test(current) ? " " : "";
    setValue(`${current}${prefix}${hall}\n`);
    return;
  }
  const start = el.selectionStart ?? current.length;
  const before = current.slice(0, start);
  const prefix = before && !/\s$/.test(before) ? " " : "";
  insertAtCursor(el, current, `${prefix}${hall}\n`, setValue);
}

function HallPicker({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (next: string) => void;
}) {
  const [query, setQuery] = useState(value);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(value);
  }, [value]);

  useEffect(() => {
    const onDoc = (ev: MouseEvent) => {
      if (!wrapRef.current?.contains(ev.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const matches = useMemo(() => searchShops(query), [query]);
  const exact = shops.some((shop) => shop.name === normalizeHallName(query));
  const showFree = query.trim() && !exact;

  const pick = (name: string) => {
    const next = normalizeHallName(name);
    onChange(next);
    setQuery(next);
    setOpen(false);
  };

  return (
    <div className="staff-hall" ref={wrapRef}>
      <label htmlFor={id}>ホール名</label>
      <input
        id={id}
        type="search"
        value={query}
        autoComplete="off"
        placeholder="ホール名・エリアで検索"
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          setQuery(e.target.value);
          onChange(e.target.value);
          setOpen(true);
        }}
      />
      {open ? (
        <ul className="staff-hall-list" role="listbox">
          {matches.map((shop) => (
            <li key={shop.id}>
              <button type="button" onClick={() => pick(shop.name)}>
                <b>{shop.name}</b>
                <small>
                  {shop.area} · {shop.city}
                </small>
              </button>
            </li>
          ))}
          {showFree ? (
            <li>
              <button type="button" className="staff-hall-free" onClick={() => pick(query)}>
                「{query.trim()}」をこのまま使う
              </button>
            </li>
          ) : null}
          {!matches.length && !showFree ? <li className="staff-hall-empty">該当するホールがありません</li> : null}
        </ul>
      ) : null}
    </div>
  );
}

function SimpleHallSearch({ onPick }: { onPick: (name: string) => void }) {
  const [query, setQuery] = useState("");
  const matches = useMemo(() => (query.trim() ? searchShops(query, 8) : []), [query]);

  const pick = (name: string) => {
    onPick(normalizeHallName(name));
    setQuery("");
  };

  return (
    <div className="staff-simple-hall">
      <label htmlFor="staff-simple-hall">ホール名クイック検索</label>
      <input
        id="staff-simple-hall"
        type="search"
        value={query}
        autoComplete="off"
        placeholder="ホール名・エリア"
        onChange={(e) => setQuery(e.target.value)}
      />
      {query.trim() ? (
        <ul className="staff-simple-hall-list" role="listbox">
          {matches.map((shop) => (
            <li key={shop.id}>
              <button type="button" onClick={() => pick(shop.name)}>
                <b>{normalizeHallName(shop.name)}</b>
                <small>
                  {shop.area} · {shop.city}
                </small>
              </button>
            </li>
          ))}
          {!matches.length ? (
            <li>
              <button type="button" className="staff-hall-free" onClick={() => pick(query)}>
                「{query.trim()}」をこのまま入れる
              </button>
            </li>
          ) : null}
        </ul>
      ) : null}
    </div>
  );
}

function DateField({
  id,
  value,
  onChange,
  chips,
}: {
  id: string;
  value: string;
  onChange: (next: string) => void;
  chips: { label: string; iso: string }[];
}) {
  return (
    <div className="staff-field">
      <label htmlFor={id}>日付</label>
      <div className="staff-date-chips">
        {chips.map((chip) => (
          <button
            key={chip.label}
            type="button"
            className="staff-chip"
            aria-pressed={value === chip.iso}
            onClick={() => onChange(chip.iso)}
          >
            {chip.label}
          </button>
        ))}
      </div>
      <div className="staff-date-row">
        <b>{formatStaffDate(value)}</b>
        <input id={id} type="date" value={value} onChange={(e) => onChange(e.target.value)} />
      </div>
    </div>
  );
}

function AuthorField({ value, onChange }: { value: string; onChange: (next: string) => void }) {
  return (
    <div className="staff-field">
      <label htmlFor="staff-author">入力者名</label>
      <input
        id="staff-author"
        type="text"
        value={value}
        autoComplete="nickname"
        placeholder="例: じょにー"
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function Toast({ text }: { text: string }) {
  if (!text) return null;
  return (
    <div className="staff-toast" role="status">
      {text}
    </div>
  );
}

export function StaffPage() {
  const today = todayJst();
  const [unlocked, setUnlocked] = useState(() => (typeof localStorage === "undefined" ? false : readStaffUnlocked()));
  const [pass, setPass] = useState("");
  const [passError, setPassError] = useState("");
  const [mode, setMode] = useState<StaffMode>("simple");
  const [tab, setTab] = useState<StaffTabId>("kakutei");
  const [author, setAuthor] = useState(() => (typeof localStorage === "undefined" ? "" : readStaffAuthor()));
  const [history, setHistory] = useState<StaffHistoryItem[]>(() =>
    typeof localStorage === "undefined" ? [] : readStaffHistory(),
  );
  const [toast, setToast] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [shareReady, setShareReady] = useState(false);

  const [memo, setMemo] = useState("");
  const memoArea = useRef<HTMLTextAreaElement>(null);

  const [kakDate, setKakDate] = useState(today);
  const [kakHall, setKakHall] = useState("");
  const [kakContent, setKakContent] = useState("");
  const [kakNote, setKakNote] = useState("");
  const kakArea = useRef<HTMLTextAreaElement>(null);

  const [evDate, setEvDate] = useState(today);
  const [evHall, setEvHall] = useState("");
  const [evEvent, setEvEvent] = useState("");
  const [evLottery, setEvLottery] = useState("");
  const [evNote, setEvNote] = useState("");

  const [shopHall, setShopHall] = useState("");
  const [shopField, setShopField] = useState<(typeof SHOP_UPDATE_CHIPS)[number] | "">("");
  const [shopContent, setShopContent] = useState("");
  const [shopNote, setShopNote] = useState("");

  const dateChips = [
    { label: `今日(${md(today)})`, iso: today },
    { label: `明日(${md(shiftDate(today, 1))})`, iso: shiftDate(today, 1) },
    { label: `昨日(${md(shiftDate(today, -1))})`, iso: shiftDate(today, -1) },
  ];

  useEffect(() => {
    document.body.classList.add("staff-mode");
    const prevTitle = document.title;
    document.title = "関係者用入力｜埼スロナビ";
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex,nofollow";
    document.head.appendChild(robots);
    setShareReady(canNativeShare());
    return () => {
      document.body.classList.remove("staff-mode");
      document.title = prevTitle;
      robots.remove();
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const persistAuthor = (next: string) => {
    setAuthor(next);
    writeStaffAuthor(next);
  };

  const persistHistory = (item: StaffHistoryItem) => {
    const next = [item, ...history.filter((row) => row.tsv !== item.tsv || row.tab !== item.tab)].slice(0, 10);
    setHistory(next);
    writeStaffHistory(next);
  };

  const unlock = (ev: FormEvent) => {
    ev.preventDefault();
    if (pass.trim() !== STAFF_PASSPHRASE) {
      setPassError("合言葉が違います。");
      return;
    }
    writeStaffUnlocked(true);
    setUnlocked(true);
    setPass("");
    setPassError("");
  };

  const lock = () => {
    writeStaffUnlocked(false);
    setUnlocked(false);
  };

  const insertMemo = (token: string) => {
    const el = memoArea.current;
    const start = el?.selectionStart ?? memo.length;
    const before = memo.slice(0, start);
    const needsBreak = token.startsWith("抽選") && before && !/\n$/.test(before);
    insertAtCursor(el, memo, `${needsBreak ? "\n" : ""}${token}`, setMemo);
  };

  const currentSimple = () => {
    const draft = {
      submittedAt: formatJstStamp(),
      author: author.trim(),
      content: memo.trim(),
    };
    return {
      tabLabel: "かんたん入力",
      tsv: simpleTsv(draft),
      line: simpleLine(draft),
      payload: {
        mode: "simple",
        submittedAt: draft.submittedAt,
        author: draft.author,
        content: draft.content,
      },
    };
  };

  const currentDraft = () => {
    if (mode === "simple") return currentSimple();
    if (tab === "kakutei") {
      return {
        tabLabel: "確定報告",
        tsv: kakuteiTsv({ date: kakDate, hall: kakHall, content: kakContent, author, note: kakNote }),
        line: kakuteiLine({ date: kakDate, hall: kakHall, content: kakContent, author, note: kakNote }),
        payload: {
          tab: "確定報告",
          date: formatStaffDate(kakDate),
          hall: normalizeHallName(kakHall),
          content: kakContent.trim(),
          author: author.trim(),
          note: kakNote.trim(),
        },
      };
    }
    if (tab === "event") {
      return {
        tabLabel: "イベント・抽選人数",
        tsv: eventTsv({
          date: evDate,
          hall: evHall,
          event: evEvent,
          lottery: evLottery,
          author,
          note: evNote,
        }),
        line: eventLine({
          date: evDate,
          hall: evHall,
          event: evEvent,
          lottery: evLottery,
          author,
          note: evNote,
        }),
        payload: {
          tab: "イベント・抽選人数",
          date: formatStaffDate(evDate),
          hall: normalizeHallName(evHall),
          event: evEvent.trim(),
          lottery: evLottery.trim(),
          author: author.trim(),
          note: evNote.trim(),
        },
      };
    }
    return {
      tabLabel: "店舗情報",
      tsv: shopTsv({ hall: shopHall, field: shopField, content: shopContent, author, note: shopNote }),
      line: shopLine({ hall: shopHall, field: shopField, content: shopContent, author, note: shopNote }),
      payload: {
        tab: "店舗情報",
        hall: normalizeHallName(shopHall),
        field: shopField,
        content: shopContent.trim(),
        author: author.trim(),
        note: shopNote.trim(),
      },
    };
  };

  const validate = () => {
    if (!author.trim()) return "入力者名を入れてください。";
    if (mode === "simple") {
      if (!memo.trim()) return "メモを入れてください。";
      return "";
    }
    if (tab === "kakutei") {
      if (!kakDate) return "日付を選んでください。";
      if (!kakHall.trim()) return "ホール名を入れてください。";
      if (!kakContent.trim()) return "確定内容を入れてください。";
      return "";
    }
    if (tab === "event") {
      if (!evDate) return "日付を選んでください。";
      if (!evHall.trim()) return "ホール名を入れてください。";
      if (!evEvent.trim() && !evLottery.trim()) return "イベント内容か抽選人数のどちらかを入れてください。";
      return "";
    }
    if (!shopHall.trim()) return "ホール名を入れてください。";
    if (!shopField) return "更新項目を選んでください。";
    if (!shopContent.trim()) return "内容を入れてください。";
    return "";
  };

  const remember = () => {
    const draft = currentDraft();
    persistHistory({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      tab: mode === "simple" ? "simple" : tab,
      tabLabel: draft.tabLabel,
      tsv: draft.tsv,
      line: draft.line,
      createdAt: new Date().toISOString(),
    });
    return draft;
  };

  const copyKind = async (kind: "tsv" | "line") => {
    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }
    setError("");
    const draft = remember();
    const ok = await copyText(kind === "tsv" ? draft.tsv : draft.line);
    if (kind === "tsv") {
      setToast(ok ? (mode === "simple" ? "シート用にコピーしました" : "スプレッドシート用にコピーしました") : "コピーできませんでした");
      return;
    }
    setToast(ok ? "LINE・チャット用にコピーしました" : "コピーできませんでした");
  };

  const shareLine = async () => {
    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }
    setError("");
    const draft = remember();
    const shared = await shareText(draft.line);
    if (shared) {
      setToast("共有しました");
      return;
    }
    const ok = await copyText(draft.line);
    setToast(ok ? "LINE・チャット用にコピーしました" : "コピーできませんでした");
  };

  const recopy = async (item: StaffHistoryItem, kind: "tsv" | "line") => {
    const ok = await copyText(kind === "tsv" ? item.tsv : item.line);
    setToast(ok ? "コピーしました" : "コピーできませんでした");
  };

  const submitRemote = async () => {
    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }
    setError("");
    setBusy(true);
    try {
      const draft = remember();
      await postStaffSubmission({
        ...draft.payload,
        tsv: draft.tsv,
        line: draft.line,
        submittedAt: "submittedAt" in draft.payload ? draft.payload.submittedAt : new Date().toISOString(),
      });
      setToast("送信しました");
    } catch {
      setError("送信できませんでした。通信状況を確認してください。");
    } finally {
      setBusy(false);
    }
  };

  let form: ReactNode = null;
  if (tab === "kakutei") {
    form = (
      <>
        <DateField
          id="staff-kak-date"
          value={kakDate}
          onChange={setKakDate}
          chips={[
            { label: "今日", iso: today },
            { label: "昨日", iso: shiftDate(today, -1) },
            { label: "一昨日", iso: shiftDate(today, -2) },
          ]}
        />
        <HallPicker id="staff-kak-hall" value={kakHall} onChange={setKakHall} />
        <div className="staff-field">
          <label htmlFor="staff-kak-content">確定内容</label>
          <textarea
            id="staff-kak-content"
            ref={kakArea}
            rows={5}
            value={kakContent}
            placeholder="例: ヴヴヴ2 🌈×2 / 北斗 🦒×1"
            onChange={(e) => setKakContent(e.target.value)}
          />
          <div className="staff-inserts">
            {KAKUTEI_INSERTS.map((token) => (
              <button
                key={token}
                type="button"
                className="staff-chip staff-insert"
                onClick={() => insertAtCursor(kakArea.current, kakContent, token, setKakContent)}
              >
                {token}
              </button>
            ))}
          </div>
        </div>
        <AuthorField value={author} onChange={persistAuthor} />
        <div className="staff-field">
          <label htmlFor="staff-kak-note">
            備考 <small>任意</small>
          </label>
          <input
            id="staff-kak-note"
            type="text"
            value={kakNote}
            placeholder="任意メモ"
            onChange={(e) => setKakNote(e.target.value)}
          />
          <p className="staff-help">※ナインピース発表台は対象外</p>
        </div>
      </>
    );
  } else if (tab === "event") {
    form = (
      <>
        <DateField
          id="staff-ev-date"
          value={evDate}
          onChange={setEvDate}
          chips={[
            { label: "今日", iso: today },
            { label: "明日", iso: shiftDate(today, 1) },
            { label: "昨日", iso: shiftDate(today, -1) },
          ]}
        />
        <HallPicker id="staff-ev-hall" value={evHall} onChange={setEvHall} />
        <div className="staff-field">
          <label htmlFor="staff-ev-event">
            イベント・取材・来店内容 <small>抽選のみなら任意</small>
          </label>
          <input
            id="staff-ev-event"
            type="text"
            value={evEvent}
            placeholder="例: 超ディグスロ / 〇〇来店"
            onChange={(e) => setEvEvent(e.target.value)}
          />
        </div>
        <div className="staff-field">
          <label htmlFor="staff-ev-lottery">
            抽選人数 <small>イベントのみなら任意</small>
          </label>
          <input
            id="staff-ev-lottery"
            type="text"
            inputMode="numeric"
            value={evLottery}
            placeholder="例: 250人"
            onChange={(e) => setEvLottery(e.target.value)}
          />
        </div>
        <AuthorField value={author} onChange={persistAuthor} />
        <div className="staff-field">
          <label htmlFor="staff-ev-note">
            備考・ソースURL <small>任意</small>
          </label>
          <input
            id="staff-ev-note"
            type="text"
            value={evNote}
            placeholder="出典URLや補足"
            onChange={(e) => setEvNote(e.target.value)}
          />
        </div>
      </>
    );
  } else {
    form = (
      <>
        <HallPicker id="staff-shop-hall" value={shopHall} onChange={setShopHall} />
        <div className="staff-field">
          <span className="staff-label">更新項目</span>
          <div className="staff-date-chips">
            {SHOP_UPDATE_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                className="staff-chip"
                aria-pressed={shopField === chip}
                onClick={() => setShopField(chip)}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
        <div className="staff-field">
          <label htmlFor="staff-shop-content">内容</label>
          <textarea
            id="staff-shop-content"
            rows={4}
            value={shopContent}
            placeholder="例: 2のつく日・8のつく日"
            onChange={(e) => setShopContent(e.target.value)}
          />
        </div>
        <AuthorField value={author} onChange={persistAuthor} />
        <div className="staff-field">
          <label htmlFor="staff-shop-note">
            備考 <small>任意</small>
          </label>
          <input
            id="staff-shop-note"
            type="text"
            value={shopNote}
            placeholder="任意メモ"
            onChange={(e) => setShopNote(e.target.value)}
          />
        </div>
      </>
    );
  }

  const sheetUrl = mode === "simple" ? STAFF_SIMPLE_SHEET_URL : STAFF_SHEET_URL;

  return (
    <div className="staff-page">
      <header className="staff-top">
        <div>
          <p className="staff-kicker">埼スロナビ</p>
          <h1>{mode === "simple" ? "かんたん1枠入力" : "関係者用入力"}</h1>
        </div>
        {unlocked ? (
          <button type="button" className="staff-lock" onClick={lock}>
            ロック
          </button>
        ) : null}
      </header>

      {!unlocked ? (
        <form className="staff-card staff-gate" onSubmit={unlock}>
          <label htmlFor="staff-pass">合言葉</label>
          <input
            id="staff-pass"
            type="password"
            value={pass}
            autoComplete="current-password"
            onChange={(e) => setPass(e.target.value)}
          />
          {passError ? <p className="staff-error">{passError}</p> : null}
          <button type="submit" className="staff-primary">
            入力画面を開く
          </button>
        </form>
      ) : (
        <>
          {mode === "simple" ? (
            <form
              className="staff-card staff-simple"
              onSubmit={(ev) => {
                ev.preventDefault();
                if (SUBMIT_ENDPOINT) void submitRemote();
                else void copyKind("tsv");
              }}
            >
              <div className="staff-author-row">
                <label htmlFor="staff-simple-author">入力者名</label>
                <input
                  id="staff-simple-author"
                  type="text"
                  value={author}
                  autoComplete="nickname"
                  placeholder="例: じょにー"
                  onChange={(e) => persistAuthor(e.target.value)}
                />
              </div>

              <div className="staff-helper">
                <div className="staff-date-chips">
                  {dateChips.map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      className="staff-chip"
                      onClick={() => insertMemo(simpleDateToken(chip.iso))}
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
                <SimpleHallSearch onPick={(name) => insertHallName(memoArea.current, memo, name, setMemo)} />
                <div className="staff-inserts">
                  {SIMPLE_INSERTS.map((token) => (
                    <button
                      key={token}
                      type="button"
                      className="staff-chip staff-insert"
                      onClick={() => insertMemo(token)}
                    >
                      {token.trim()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="staff-field">
                <label htmlFor="staff-memo">メモ入力枠</label>
                <textarea
                  id="staff-memo"
                  ref={memoArea}
                  className="staff-memo"
                  rows={8}
                  value={memo}
                  placeholder={"例：\n12/28 マルハン鷲宮\n北斗 🌈×2\nグール 🦒\n抽選 250人"}
                  onChange={(e) => setMemo(e.target.value)}
                />
                <p className="staff-help">※確定・抽選・イベント・店舗情報どれでもそのまま書いてOK（ナインピース発表台は対象外）</p>
              </div>

              {error ? <p className="staff-error">{error}</p> : null}
              <div className="staff-actions">
                {SUBMIT_ENDPOINT ? (
                  <button type="submit" className="staff-primary" disabled={busy}>
                    {busy ? "送信中…" : "送信する"}
                  </button>
                ) : (
                  <button type="submit" className="staff-primary">
                    シート用にコピー
                  </button>
                )}
                <a className="staff-secondary" href={sheetUrl} target="_blank" rel="noopener">
                  入力シートを開く
                </a>
                <button type="button" className="staff-secondary" onClick={() => void copyKind("line")}>
                  LINE・チャット用にコピー
                </button>
                {shareReady ? (
                  <button type="button" className="staff-secondary" onClick={() => void shareLine()}>
                    LINEへ共有
                  </button>
                ) : null}
              </div>
            </form>
          ) : (
            <>
              <div className="staff-tabs" role="tablist" aria-label="入力タブ">
                {STAFF_TABS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={tab === item.id}
                    className="staff-tab"
                    onClick={() => {
                      setTab(item.id);
                      setError("");
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <form
                className="staff-card"
                onSubmit={(ev) => {
                  ev.preventDefault();
                  if (SUBMIT_ENDPOINT) void submitRemote();
                  else void copyKind("tsv");
                }}
              >
                {form}
                {error ? <p className="staff-error">{error}</p> : null}
                <div className="staff-actions">
                  {SUBMIT_ENDPOINT ? (
                    <button type="submit" className="staff-primary" disabled={busy}>
                      {busy ? "送信中…" : "送信する"}
                    </button>
                  ) : (
                    <button type="submit" className="staff-primary">
                      スプレッドシート用にコピー
                    </button>
                  )}
                  <a className="staff-secondary" href={sheetUrl} target="_blank" rel="noopener">
                    入力シートを開く
                  </a>
                  <button type="button" className="staff-secondary" onClick={() => void copyKind("line")}>
                    LINE/チャット用にコピー
                  </button>
                </div>
              </form>
            </>
          )}

          <section className="staff-card staff-history">
            <h2>最近の入力履歴</h2>
            {history.length ? (
              <ul>
                {history.map((item) => (
                  <li key={item.id}>
                    <small>
                      {item.tabLabel} · {formatStaffDate(todayJst(new Date(item.createdAt)))}
                    </small>
                    <p>{item.line}</p>
                    <div className="staff-history-actions">
                      <button type="button" onClick={() => void recopy(item, "tsv")}>
                        TSV再コピー
                      </button>
                      <button type="button" onClick={() => void recopy(item, "line")}>
                        LINE再コピー
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="staff-help">まだ入力履歴はありません。</p>
            )}
          </section>

          <button
            type="button"
            className="staff-mode-toggle"
            onClick={() => {
              setMode((prev) => (prev === "simple" ? "detail" : "simple"));
              setError("");
            }}
          >
            {mode === "simple" ? "詳細な3タブ入力に切り替える" : "かんたん1枠入力に戻す"}
          </button>
        </>
      )}
      <Toast text={toast} />
    </div>
  );
}
