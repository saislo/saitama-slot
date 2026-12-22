import { useMyhome } from "../lib/myhome";
import { Icons } from "./Icons";

export function StarButton({ id, labeled = false }: { id: string; labeled?: boolean }) {
  const my = useMyhome();
  const on = my.has(id);
  if (labeled) {
    return (
      <button type="button" className="star-btn" aria-pressed={on} onClick={() => my.toggle(id)}>
        {Icons.star}
        <span>{on ? "マイホに登録済み" : "マイホに登録"}</span>
      </button>
    );
  }
  return (
    <button type="button" className="star" aria-pressed={on} aria-label={on ? "マイホから外す" : "マイホに登録"} onClick={() => my.toggle(id)}>
      {Icons.star}
    </button>
  );
}
