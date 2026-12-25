import type { CSSProperties, ReactNode } from "react";

type FlakeKind = "crystal-a" | "crystal-b" | "crystal-c" | "star" | "speck";

type Flake = {
  left: string;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
  sway: number;
  spin: number;
  kind: FlakeKind;
};

const FLAKES: Flake[] = [
  { left: "3%", size: 26, duration: 12.4, delay: -2.2, drift: 18, opacity: 1, sway: 4.2, spin: 14, kind: "crystal-a" },
  { left: "8%", size: 5, duration: 7.2, delay: -4.8, drift: -12, opacity: 0.92, sway: 3.1, spin: 0, kind: "speck" },
  { left: "12%", size: 14, duration: 9.1, delay: -1.4, drift: 14, opacity: 0.94, sway: 3.6, spin: 11, kind: "star" },
  { left: "16%", size: 22, duration: 11.2, delay: -7.6, drift: -20, opacity: 0.98, sway: 4.0, spin: 16, kind: "crystal-b" },
  { left: "21%", size: 12, duration: 8.4, delay: -3.3, drift: 16, opacity: 0.93, sway: 3.4, spin: 10, kind: "star" },
  { left: "25%", size: 28, duration: 13, delay: -9.1, drift: 22, opacity: 1, sway: 4.4, spin: 18, kind: "crystal-c" },
  { left: "29%", size: 4, duration: 6.4, delay: -5.5, drift: -10, opacity: 0.9, sway: 2.9, spin: 0, kind: "speck" },
  { left: "33%", size: 20, duration: 10.6, delay: -0.8, drift: -16, opacity: 0.97, sway: 3.8, spin: 13, kind: "crystal-a" },
  { left: "37%", size: 13, duration: 8.8, delay: -6.2, drift: 12, opacity: 0.94, sway: 3.5, spin: 9, kind: "star" },
  { left: "41%", size: 24, duration: 12.1, delay: -10.4, drift: 19, opacity: 0.99, sway: 4.1, spin: 15, kind: "crystal-b" },
  { left: "45%", size: 5, duration: 7.6, delay: -2.7, drift: -14, opacity: 0.91, sway: 3.2, spin: 0, kind: "speck" },
  { left: "49%", size: 15, duration: 9.4, delay: -8.3, drift: 15, opacity: 0.95, sway: 3.7, spin: 12, kind: "star" },
  { left: "53%", size: 25, duration: 11.8, delay: -4.1, drift: -22, opacity: 1, sway: 4.3, spin: 17, kind: "crystal-c" },
  { left: "57%", size: 11, duration: 7.9, delay: -11.2, drift: 11, opacity: 0.92, sway: 3.3, spin: 8, kind: "star" },
  { left: "61%", size: 21, duration: 10.2, delay: -1.9, drift: -18, opacity: 0.98, sway: 3.9, spin: 14, kind: "crystal-a" },
  { left: "65%", size: 4, duration: 6.8, delay: -6.8, drift: 9, opacity: 0.88, sway: 2.8, spin: 0, kind: "speck" },
  { left: "69%", size: 27, duration: 12.8, delay: -9.7, drift: 20, opacity: 1, sway: 4.5, spin: 16, kind: "crystal-b" },
  { left: "73%", size: 14, duration: 8.6, delay: -3.6, drift: -13, opacity: 0.94, sway: 3.5, spin: 11, kind: "star" },
  { left: "77%", size: 18, duration: 9.8, delay: -7.1, drift: 17, opacity: 0.96, sway: 3.8, spin: 13, kind: "crystal-c" },
  { left: "81%", size: 23, duration: 11.5, delay: -12.4, drift: -15, opacity: 0.99, sway: 4.0, spin: 15, kind: "crystal-a" },
  { left: "85%", size: 5, duration: 7.1, delay: -0.5, drift: 13, opacity: 0.92, sway: 3.0, spin: 0, kind: "speck" },
  { left: "89%", size: 16, duration: 10.9, delay: -5.9, drift: -19, opacity: 0.97, sway: 3.9, spin: 12, kind: "crystal-b" },
  { left: "93%", size: 12, duration: 8.2, delay: -10.8, drift: 10, opacity: 0.93, sway: 3.4, spin: 9, kind: "star" },
  { left: "97%", size: 22, duration: 12.6, delay: -2.4, drift: -21, opacity: 0.98, sway: 4.2, spin: 17, kind: "crystal-c" },
  { left: "6%", size: 16, duration: 9.6, delay: -8.8, drift: 14, opacity: 0.95, sway: 3.6, spin: 10, kind: "star" },
  { left: "18%", size: 5, duration: 6.9, delay: -3.9, drift: -11, opacity: 0.9, sway: 3.1, spin: 0, kind: "speck" },
  { left: "27%", size: 19, duration: 11.1, delay: -6.6, drift: 18, opacity: 0.97, sway: 4.0, spin: 14, kind: "crystal-a" },
  { left: "35%", size: 15, duration: 8.9, delay: -1.1, drift: -17, opacity: 0.94, sway: 3.5, spin: 11, kind: "star" },
  { left: "47%", size: 26, duration: 12.2, delay: -9.4, drift: 21, opacity: 1, sway: 4.3, spin: 16, kind: "crystal-b" },
  { left: "55%", size: 4, duration: 7.4, delay: -4.4, drift: -9, opacity: 0.89, sway: 2.9, spin: 0, kind: "speck" },
  { left: "63%", size: 17, duration: 10.4, delay: -7.8, drift: 12, opacity: 0.96, sway: 3.8, spin: 13, kind: "crystal-c" },
  { left: "71%", size: 13, duration: 8.1, delay: -2.6, drift: -14, opacity: 0.93, sway: 3.4, spin: 9, kind: "star" },
  { left: "79%", size: 24, duration: 11.7, delay: -11.6, drift: 16, opacity: 0.99, sway: 4.1, spin: 15, kind: "crystal-a" },
  { left: "87%", size: 5, duration: 6.6, delay: -5.2, drift: -12, opacity: 0.91, sway: 3.0, spin: 0, kind: "speck" },
  { left: "95%", size: 16, duration: 9.3, delay: -0.9, drift: 15, opacity: 0.95, sway: 3.7, spin: 12, kind: "star" },
  { left: "43%", size: 20, duration: 10.8, delay: -13.1, drift: -18, opacity: 0.98, sway: 3.9, spin: 14, kind: "crystal-c" },
];

function CrystalA() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2.15" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 2.4v27.2M4.2 9.2l23.6 13.6M4.2 22.8 27.8 9.2" />
        <path d="M16 6.2 13.4 8.4M16 6.2 18.6 8.4M16 25.8 13.4 23.6M16 25.8 18.6 23.6" />
        <path d="M7.4 11.1 7.1 14.4M7.4 11.1 10.5 10.2M24.6 20.9 24.9 17.6M24.6 20.9 21.5 21.8" />
        <path d="M7.4 20.9 10.5 21.8M7.4 20.9 7.1 17.6M24.6 11.1 21.5 10.2M24.6 11.1 24.9 14.4" />
      </g>
      <circle cx="16" cy="16" r="1.35" fill="currentColor" />
    </svg>
  );
}

function CrystalB() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2.05" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 3.2v25.6M5 9.6l22 12.8M5 22.4 27 9.6" />
        <path d="M16 8.1 13.8 6.6M16 8.1 18.2 6.6M16 23.9 13.8 25.4M16 23.9 18.2 25.4" />
        <path d="M8.6 12.2 6.4 11.4M8.6 12.2 8.1 14.6M23.4 19.8 25.6 20.6M23.4 19.8 23.9 17.4" />
        <path d="M8.6 19.8 8.1 17.4M8.6 19.8 6.4 20.6M23.4 12.2 23.9 14.6M23.4 12.2 25.6 11.4" />
        <path d="M16 11.2 18.4 12.6 18.4 15.4 16 16.8 13.6 15.4 13.6 12.6Z" />
      </g>
    </svg>
  );
}

function CrystalC() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 2.6v26.8M4.4 9.4l23.2 13.2M4.4 22.6 27.6 9.4" />
        <path d="M16 5.4 12.8 7.8M16 5.4 19.2 7.8M16 26.6 12.8 24.2M16 26.6 19.2 24.2" />
        <path d="M6.8 10.8 4.8 13.6M6.8 10.8 9.8 9.4M25.2 21.2 27.2 18.4M25.2 21.2 22.2 22.6" />
        <path d="M6.8 21.2 9.8 22.6M6.8 21.2 4.8 18.4M25.2 10.8 22.2 9.4M25.2 10.8 27.2 13.6" />
        <path d="M16 12.4v7.2M12.9 14.2l6.2 3.6M12.9 17.8l6.2-3.6" />
      </g>
    </svg>
  );
}

function StarFlake() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2.45" strokeLinecap="round">
        <path d="M16 4.2v23.6M5.8 10.1l20.4 11.8M5.8 21.9 26.2 10.1" />
      </g>
      <circle cx="16" cy="16" r="1.5" fill="currentColor" />
    </svg>
  );
}

function FlakeGraphic({ kind }: { kind: FlakeKind }): ReactNode {
  if (kind === "crystal-a") return <CrystalA />;
  if (kind === "crystal-b") return <CrystalB />;
  if (kind === "crystal-c") return <CrystalC />;
  if (kind === "star") return <StarFlake />;
  return <i className="snow-speck" />;
}

export function Snowfall() {
  return (
    <div className="snow" aria-hidden="true">
      {FLAKES.map((flake, i) => (
        <span
          key={i}
          className={`snowflake is-${flake.kind}`}
          style={
            {
              left: flake.left,
              width: flake.size,
              height: flake.size,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              "--drift": `${flake.drift}px`,
              "--op": flake.opacity,
            } as CSSProperties
          }
        >
          <span
            className="snow-sway"
            style={{
              animationDuration: `${flake.sway}s`,
              animationDelay: `${flake.delay / 2}s`,
            }}
          >
            <span
              className="snow-spin"
              style={
                flake.spin
                  ? { animationDuration: `${flake.spin}s`, animationDelay: `${flake.delay / 3}s` }
                  : undefined
              }
            >
              <FlakeGraphic kind={flake.kind} />
            </span>
          </span>
        </span>
      ))}
    </div>
  );
}
