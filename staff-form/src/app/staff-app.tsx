"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { formatJstClock, shiftJstDate, todayJst } from "@/lib/dates";

const CATEGORIES = ["確定報告", "イベント・取材", "抽選人数", "記事・メモ", "修正・その他"] as const;
const EMOJIS = ["🌈", "🦒", "🐸", "🏆", "🥈", "🥉", "×"] as const;
const NAME_KEY = "saislo_staff_sender";

type HistoryItem = {
  id: number;
  category: string;
  date: string;
  hall: string;
  excerpt: string;
  sender: string;
  submittedAtJst: string;
  status: string;
};

function statusLabel(status: string): string {
  if (status === "sent") return "送信済み";
  if (status === "accepted") return "受付のみ";
  if (status === "failed") return "送信失敗";
  if (status === "sending") return "送信中";
  return "受付済み";
}

export function StaffApp() {
  const [ready, setReady] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [passcodeReady, setPasscodeReady] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [lockError, setLockError] = useState("");
  const [locking, setLocking] = useState(false);

  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("確定報告");
  const [date, setDate] = useState(todayJst());
  const [hall, setHall] = useState("");
  const [content, setContent] = useState("");
  const [note, setNote] = useState("");
  const [sender, setSender] = useState("");
  const [formError, setFormError] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const contentRef = useRef<HTMLTextAreaElement>(null);

  const today = useMemo(() => todayJst(), []);

  async function refreshSession() {
    const response = await fetch("/api/session", { cache: "no-store" });
    const data = (await response.json()) as { unlocked?: boolean; passcodeReady?: boolean; today?: string };
    setUnlocked(Boolean(data.unlocked));
    setPasscodeReady(Boolean(data.passcodeReady));
    if (data.today) setDate((current) => current || data.today || todayJst());
    setReady(true);
    return Boolean(data.unlocked);
  }

  async function refreshHistory() {
    const response = await fetch("/api/history", { cache: "no-store" });
    if (!response.ok) return;
    const data = (await response.json()) as { items?: HistoryItem[] };
    setHistory(Array.isArray(data.items) ? data.items : []);
  }

  useEffect(() => {
    try {
      setSender(localStorage.getItem(NAME_KEY) ?? "");
    } catch {
      /* ignore */
    }
    void refreshSession().then((ok) => {
      if (ok) void refreshHistory();
    });
  }, []);

  async function onUnlock(event: FormEvent) {
    event.preventDefault();
    setLocking(true);
    setLockError("");
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setLockError(data.error || "合言葉が違います。");
        return;
      }
      setPasscode("");
      setUnlocked(true);
      await refreshHistory();
    } catch {
      setLockError("通信できませんでした。電波の良いところで再度お試しください。");
    } finally {
      setLocking(false);
    }
  }

  async function onLogout() {
    await fetch("/api/logout", { method: "POST" });
    setUnlocked(false);
    setHistory([]);
    setFormMessage("");
  }

  function insertEmoji(emoji: string) {
    const field = contentRef.current;
    if (!field) {
      setContent((current) => current + emoji);
      return;
    }
    const start = field.selectionStart ?? content.length;
    const end = field.selectionEnd ?? content.length;
    const next = `${content.slice(0, start)}${emoji}${content.slice(end)}`;
    setContent(next);
    requestAnimationFrame(() => {
      field.focus();
      const cursor = start + emoji.length;
      field.setSelectionRange(cursor, cursor);
    });
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError("");
    setFormMessage("");
    if (content.trim() === "") {
      setFormError("内容を入力してください。");
      contentRef.current?.focus();
      return;
    }
    setSending(true);
    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ category, date, hall, content, note, sender }),
      });
      const data = (await response.json()) as { error?: string; message?: string };
      if (!response.ok) {
        setFormError(data.message || data.error || "送れませんでした。");
        if (response.status === 401) setUnlocked(false);
        await refreshHistory();
        return;
      }
      try {
        localStorage.setItem(NAME_KEY, sender.trim());
      } catch {
        /* ignore */
      }
      setFormMessage(data.message || "送信しました！少し待つと埼スロナビに自動反映されます");
      setContent("");
      setNote("");
      await refreshHistory();
    } catch {
      setFormError("通信できませんでした。電波の良いところで再度お試しください。");
    } finally {
      setSending(false);
    }
  }

  if (!ready) {
    return (
      <main className="shell">
        <p className="loading">読み込み中…</p>
      </main>
    );
  }

  if (!unlocked) {
    return (
      <main className="shell lock-shell">
        <section className="card lock-card">
          <p className="eyebrow">埼スロナビ</p>
          <h1>協力者入力</h1>
          <p className="lead">確定報告やイベント情報を送る画面です。合言葉を入れてください。</p>
          {passcodeReady ? (
            <form className="stack" onSubmit={onUnlock}>
              <label>
                合言葉
                <input
                  type="password"
                  name="passcode"
                  autoComplete="current-password"
                  value={passcode}
                  onChange={(event) => setPasscode(event.target.value)}
                  placeholder="合言葉を入力"
                  required
                />
              </label>
              {lockError ? <p className="error">{lockError}</p> : null}
              <button className="primary" type="submit" disabled={locking}>
                {locking ? "確認中…" : "入る"}
              </button>
            </form>
          ) : (
            <p className="notice">合言葉がまだ用意されていないため、いまは開けません。</p>
          )}
        </section>
      </main>
    );
  }

  return (
    <main className="shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">埼スロナビ</p>
          <h1>協力者入力</h1>
        </div>
        <button className="ghost" type="button" onClick={() => void onLogout()}>
          ログアウト
        </button>
      </header>

      <form className="card stack" onSubmit={onSubmit}>
        <fieldset>
          <legend>種別</legend>
          <div className="choice-grid">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                className="choice"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </fieldset>

        <label>
          日付
          <input type="date" value={date} onChange={(event) => setDate(event.target.value)} required />
          <span className="date-iso">{date}</span>
        </label>
        <div className="date-row">
          <button type="button" className={date === today ? "chip on" : "chip"} onClick={() => setDate(today)}>
            今日
          </button>
          <button
            type="button"
            className={date === shiftJstDate(today, 1) ? "chip on" : "chip"}
            onClick={() => setDate(shiftJstDate(today, 1))}
          >
            明日
          </button>
          <button
            type="button"
            className={date === shiftJstDate(today, -1) ? "chip on" : "chip"}
            onClick={() => setDate(shiftJstDate(today, -1))}
          >
            昨日
          </button>
        </div>

        <label>
          店舗名
          <input
            type="text"
            value={hall}
            onChange={(event) => setHall(event.target.value)}
            placeholder="例：ガーデン東浦和、マルハン鷲宮"
            autoComplete="off"
          />
        </label>

        <div className="stack tight">
          <span className="label">内容</span>
          <div className="emoji-row" aria-label="絵文字を入れる">
            {EMOJIS.map((emoji) => (
              <button key={emoji} type="button" className="emoji" onClick={() => insertEmoji(emoji)}>
                {emoji}
              </button>
            ))}
          </div>
          <textarea
            ref={contentRef}
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="オプチャの文章をそのまま貼り付けOK"
            rows={8}
            required
          />
        </div>

        <label>
          補足・メモ（任意）
          <input
            type="text"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="例：末尾7が強め、既存行の書き換え など"
          />
        </label>

        <label>
          お名前（任意）
          <input
            type="text"
            value={sender}
            onChange={(event) => setSender(event.target.value)}
            placeholder="例：MK、じょにー"
            autoComplete="nickname"
          />
        </label>

        {formError ? <p className="error">{formError}</p> : null}
        {formMessage ? <p className="success">{formMessage}</p> : null}

        <button className="primary" type="submit" disabled={sending}>
          {sending ? "送信中…" : "送信する"}
        </button>
      </form>

      <section className="card history">
        <h2>最近の送信履歴</h2>
        <p className="hint">ほかのメンバーがすでに送った内容と重なっていないか、ここで確認できます。</p>
        {history.length === 0 ? (
          <p className="empty">まだ送信はありません。</p>
        ) : (
          <ul>
            {history.map((item) => (
              <li key={item.id}>
                <div className="history-head">
                  <span className="badge">{item.category}</span>
                  <span className="muted">{item.date}</span>
                  <span className={`status status-${item.status}`}>{statusLabel(item.status)}</span>
                </div>
                <p className="history-hall">{item.hall || "店舗名なし"}</p>
                <p className="history-body">{item.excerpt}</p>
                <p className="history-meta">
                  {item.sender || "名前なし"} ・ {formatJstClock(item.submittedAtJst)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
