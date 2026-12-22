import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

const KEY = "saitama_myhome";

type Ctx = {
  ids: string[];
  has: (id: string) => boolean;
  toggle: (id: string) => void;
};

const MyhomeContext = createContext<Ctx | null>(null);

function read(): string[] {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(saved) ? saved.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function MyhomeProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(() => (typeof localStorage === "undefined" ? [] : read()));

  useEffect(() => {
    const onStorage = (ev: StorageEvent) => {
      if (ev.key === KEY) setIds(read());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      ids,
      has: (id) => ids.includes(id),
      toggle: (id) => {
        setIds((prev) => {
          const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
          try {
            localStorage.setItem(KEY, JSON.stringify(next));
          } catch {
            /* keep in-memory */
          }
          return next;
        });
      },
    }),
    [ids],
  );

  return <MyhomeContext.Provider value={value}>{children}</MyhomeContext.Provider>;
}

export function useMyhome() {
  const ctx = useContext(MyhomeContext);
  if (!ctx) throw new Error("MyhomeProvider missing");
  return ctx;
}
