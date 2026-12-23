import { useEffect, useState } from "react";
import { homeDateJst, msUntilNextHomeBoundary } from "./dates";

export function useHomeDateJst() {
  const [date, setDate] = useState(() => homeDateJst());

  useEffect(() => {
    let timer = 0;
    const sync = () => {
      window.clearTimeout(timer);
      setDate(homeDateJst());
      timer = window.setTimeout(sync, msUntilNextHomeBoundary() + 50);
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

  return date;
}
