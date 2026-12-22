import { useMemo, useState, type FormEvent } from "react";
import { shops } from "../data/shops";
import { SITE } from "../data/site";
import { md } from "../lib/dates";

const STORE_KEY = "saitama_kakutei_user_reports";

const MARKS = [
  "🌈 設定6",
  "🦒 設定5以上",
  "🐸 設定5以上",
  "🎇 設定5以上",
  "🏆 設定4以上",
  "🥇 設定4以上",
  "その他確定",
] as const;

type UserReport = {
  id: string;
  date: string;
  hall: string;
  machine: string;
  mark: string;
  unit: string;
  memo: string;
  text: string;
};

function compactMark(mark: string) {
  return mark.replace(/\s+/g, "");
}

function formatUnit(unit: string) {
  const trimmed = unit.trim();
  if (!trimmed) return "";
  return trimmed.includes("番台") ? `（${trimmed}）` : `（${trimmed}番台）`;
}

export function formatKakuteiReport(input: {
  date: string;
  hall: string;
  machine: string;
  mark: string;
  unit: string;
  memo: string;
}) {
  const head = `${md(input.date)} ${input.hall.trim()} / ${input.machine.trim()} ${compactMark(input.mark)}${formatUnit(input.unit)}`;
  const memo = input.memo.trim();
  return memo ? `${head}\n${memo}` : head;
}

function readReports(): UserReport[] {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((item): item is UserReport => {
      return (
        item &&
        typeof item.id === "string" &&
        typeof item.text === "string" &&
        typeof item.hall === "string" &&
        typeof item.machine === "string"
      );
    });
  } catch {
    return [];
  }
}

function writeReports(reports: UserReport[]) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(reports));
  } catch {
    /* keep in-memory */
  }
}

export function KakuteiReportForm() {
  const [open, setOpen] = useState(true);
  const [date, setDate] = useState<string>(SITE.featuredDate);
  const [hall, setHall] = useState("");
  const [machine, setMachine] = useState("");
  const [mark, setMark] = useState<(typeof MARKS)[number] | "">("");
  const [unit, setUnit] = useState("");
  const [memo, setMemo] = useState("");
  const [error, setError] = useState("");
  const [reports, setReports] = useState<UserReport[]>(() => (typeof localStorage === "undefined" ? [] : readReports()));
  const [latestText, setLatestText] = useState("");
  const [copied, setCopied] = useState(false);

  const shopNames = useMemo(() => shops.map((s) => s.name), []);
  const tweetHref = latestText
    ? `https://x.com/intent/tweet?text=${encodeURIComponent(`@toraena_ #埼玉確定報告\n${latestText}`)}`
    : "";

  const persist = (next: UserReport[]) => {
    setReports(next);
    writeReports(next);
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    if (!hall.trim() || !machine.trim() || !mark) {
      setError("ホール名、機種名、確定内容を入力してください。");
      return;
    }
    const text = formatKakuteiReport({ date, hall, machine, mark, unit, memo });
    const next: UserReport = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      date,
      hall: hall.trim(),
      machine: machine.trim(),
      mark,
      unit: unit.trim(),
      memo: memo.trim(),
      text,
    };
    persist([next, ...reports]);
    setLatestText(text);
    setCopied(false);
    setError("");
    setMachine("");
    setMark("");
    setUnit("");
    setMemo("");
  };

  const copyLatest = async () => {
    if (!latestText) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(latestText);
      } else {
        throw new Error("clipboard unavailable");
      }
      setCopied(true);
      setError("");
    } catch {
      const area = document.createElement("textarea");
      area.value = latestText;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      if (ok) {
        setCopied(true);
        setError("");
      } else {
        setError("コピーできませんでした。報告文を長押ししてコピーしてください。");
      }
    }
  };

  return (
    <section className="kak-report">
      <button
        type="button"
        className="kak-report-toggle"
        aria-expanded={open}
        aria-controls="kak-report-body"
        onClick={() => setOpen((v) => !v)}
      >
        <span>ユーザーからの確定情報を報告する</span>
        <i aria-hidden="true" />
      </button>
      {open ? (
        <div className="kak-report-body" id="kak-report-body">
          <form className="kak-report-form" onSubmit={onSubmit}>
            <label>
              日付
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
            </label>
            <label>
              ホール名
              <input
                type="text"
                list="kak-shop-names"
                value={hall}
                onChange={(e) => setHall(e.target.value)}
                required
                autoComplete="off"
                placeholder="例: マルハン鷲宮"
              />
              <datalist id="kak-shop-names">
                {shopNames.map((name) => (
                  <option key={name} value={name} />
                ))}
              </datalist>
            </label>
            <label>
              機種名
              <input
                type="text"
                value={machine}
                onChange={(e) => setMachine(e.target.value)}
                required
                placeholder="例: モンキーターンV"
              />
            </label>
            <fieldset>
              <legend>確定内容</legend>
              <div className="kak-report-marks">
                {MARKS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className="chip"
                    aria-pressed={mark === item}
                    onClick={() => setMark(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </fieldset>
            <label>
              台番号 <small>任意</small>
              <input type="text" value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="例: 424番台" />
            </label>
            <label>
              メモ <small>任意</small>
              <textarea
                value={memo}
                onChange={(e) => setMemo(e.target.value)}
                placeholder="例: 終了画面・並び挙動など"
                rows={3}
              />
            </label>
            {error ? <p className="kak-report-error">{error}</p> : null}
            <button type="submit" className="kak-report-submit">
              確定情報を保存する
            </button>
          </form>

          {latestText ? (
            <div className="kak-report-send">
              <p className="kak-report-preview">{latestText}</p>
              <a className="kak-report-x" href={tweetHref} target="_blank" rel="noopener">
                Xで @toraena_ へ送る
              </a>
              <button type="button" className="kak-report-copy" onClick={copyLatest}>
                {copied ? "コピーしました！" : "報告文をコピーして埼スロオプチャへ貼る"}
              </button>
              <a className="kak-report-line" href={SITE.openChatUrl} target="_blank" rel="noopener">
                埼スロオープンチャットを開く
              </a>
            </div>
          ) : (
            <p className="kak-report-line-wrap">
              <a href={SITE.openChatUrl} target="_blank" rel="noopener">
                LINEオープンチャット「埼スロ」へ
              </a>
            </p>
          )}

          {reports.length ? (
            <div className="kak-report-list">
              <h2>送信した確定報告（確認待ち）</h2>
              <ul>
                {reports.map((item) => (
                  <li key={item.id}>
                    <p>{item.text}</p>
                    <button
                      type="button"
                      onClick={() => {
                        const next = reports.filter((r) => r.id !== item.id);
                        persist(next);
                        if (latestText === item.text) setLatestText(next[0]?.text ?? "");
                      }}
                    >
                      削除
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <p className="kak-report-note">いただいた確定情報は確認のうえ、確定報告一覧へ随時反映します。</p>
        </div>
      ) : null}
    </section>
  );
}
