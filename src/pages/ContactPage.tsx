import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  CONTACT_CONTENT_MAX,
  CONTACT_COOLDOWN,
  CONTACT_FAIL,
  CONTACT_KINDS,
  CONTACT_OK,
  contactCooldownRemaining,
  formatJstIso,
  postContactSubmission,
  writeContactLastSent,
  type ContactKind,
} from "../lib/contact";

const PAGE_TITLE = "修正のご連絡・改善のご要望はこちら";

export function ContactPage() {
  const [kind, setKind] = useState<ContactKind | "">("");
  const [hall, setHall] = useState("");
  const [content, setContent] = useState("");
  const [contact, setContact] = useState("");
  const [honey, setHoney] = useState("");
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const sendingRef = useRef(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `${PAGE_TITLE}｜埼スロナビ`;
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const markEdited = () => {
    setSuccess("");
    setError("");
  };

  const validate = () => {
    if (!kind) return "種類を選んでください。";
    if (!content.trim()) return "内容を入れてください。";
    if (content.length > CONTACT_CONTENT_MAX) return `内容は${CONTACT_CONTENT_MAX}文字までです。`;
    return "";
  };

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (sendingRef.current || busy) return;

    if (honey.trim()) {
      setError("");
      setSuccess(CONTACT_OK);
      return;
    }

    const problem = validate();
    if (problem) {
      setSuccess("");
      setError(problem);
      return;
    }

    if (contactCooldownRemaining() > 0) {
      setSuccess("");
      setError(CONTACT_COOLDOWN);
      return;
    }

    sendingRef.current = true;
    setBusy(true);
    setError("");
    setSuccess("");

    try {
      await postContactSubmission({
        mode: "contact",
        kind,
        hall: hall.trim(),
        content: content.trim(),
        contact: contact.trim(),
        submitted_at: formatJstIso(),
        _subject: `【埼スロナビ】修正・改善のご連絡（${kind}）`,
        _template: "table",
        _captcha: "false",
        _honey: "",
      });
      writeContactLastSent();
      setHall("");
      setContent("");
      setContact("");
      setKind("");
      setSuccess(CONTACT_OK);
    } catch {
      setError(CONTACT_FAIL);
    } finally {
      sendingRef.current = false;
      setBusy(false);
    }
  };

  return (
    <div className="wrap contact-page">
      <div className="mast mast-plain">
        <div className="mast-text">
          <h1>{PAGE_TITLE}</h1>
        </div>
      </div>
      <p className="contact-lead">掲載内容の間違いや、サイトへのご要望をお送りください。</p>

      <form className="contact-card" onSubmit={(ev) => void submit(ev)} noValidate>
        <fieldset className="contact-field">
          <legend>
            種類 <small>必須</small>
          </legend>
          <div className="contact-kinds" role="radiogroup" aria-required="true" aria-label="種類">
            {CONTACT_KINDS.map((item) => (
              <label key={item} className="contact-kind">
                <input
                  type="radio"
                  name="kind"
                  value={item}
                  checked={kind === item}
                  onChange={() => {
                    setKind(item);
                    markEdited();
                  }}
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="contact-field">
          <label htmlFor="contact-hall">
            ホール名 <small>任意</small>
          </label>
          <input
            id="contact-hall"
            type="text"
            value={hall}
            autoComplete="off"
            placeholder="例: マルハン鷲宮"
            onChange={(e) => {
              setHall(e.target.value);
              markEdited();
            }}
          />
        </div>

        <div className="contact-field">
          <label htmlFor="contact-content">
            内容 <small>必須</small>
          </label>
          <textarea
            id="contact-content"
            rows={7}
            value={content}
            maxLength={CONTACT_CONTENT_MAX}
            placeholder="どこが違うか、どうしてほしいかを書いてください"
            onChange={(e) => {
              setContent(e.target.value);
              markEdited();
            }}
          />
          <p className="contact-count">
            {content.length}/{CONTACT_CONTENT_MAX}
          </p>
        </div>

        <div className="contact-field">
          <label htmlFor="contact-reply">
            返信用の連絡先 <small>任意</small>
          </label>
          <input
            id="contact-reply"
            type="text"
            value={contact}
            autoComplete="off"
            placeholder="XのIDやメール"
            onChange={(e) => {
              setContact(e.target.value);
              markEdited();
            }}
          />
        </div>

        <div className="contact-honey" aria-hidden="true">
          <label htmlFor="contact-honey">ウェブサイト</label>
          <input
            id="contact-honey"
            name="_honey"
            type="text"
            value={honey}
            tabIndex={-1}
            autoComplete="off"
            onChange={(e) => setHoney(e.target.value)}
          />
        </div>

        {success ? (
          <p className="contact-success" role="status">
            {success}
          </p>
        ) : null}
        {error ? (
          <p className="contact-error" role="alert">
            {error}
          </p>
        ) : null}

        <button type="submit" className="contact-submit" disabled={busy}>
          {busy ? "送信中…" : "送信する"}
        </button>
      </form>

      <p className="contact-note">いただいた内容は運営者が確認します。個人情報は書かないでください。</p>
    </div>
  );
}
