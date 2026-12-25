import type { CSSProperties } from "react";

type Flake = {
  left: string;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
  sway: number;
  crystal?: boolean;
};

const FLAKES: Flake[] = [
  { left: "3%", size: 6, duration: 14, delay: -2.1, drift: 18, opacity: 0.68, sway: 3.6 },
  { left: "8%", size: 9, duration: 11, delay: -7.4, drift: -22, opacity: 0.62, sway: 4.1, crystal: true },
  { left: "13%", size: 5, duration: 17, delay: -1.2, drift: 12, opacity: 0.74, sway: 3.2 },
  { left: "18%", size: 7, duration: 12.5, delay: -9.8, drift: -14, opacity: 0.66, sway: 3.8 },
  { left: "22%", size: 10, duration: 9.5, delay: -4.6, drift: 24, opacity: 0.58, sway: 4.4, crystal: true },
  { left: "27%", size: 6, duration: 16, delay: -11.3, drift: -10, opacity: 0.7, sway: 3.5 },
  { left: "32%", size: 8, duration: 13, delay: -3.7, drift: 20, opacity: 0.64, sway: 4.0 },
  { left: "36%", size: 5, duration: 18, delay: -8.2, drift: -16, opacity: 0.76, sway: 3.1 },
  { left: "41%", size: 11, duration: 10, delay: -5.5, drift: 14, opacity: 0.56, sway: 4.6, crystal: true },
  { left: "46%", size: 6, duration: 15, delay: -0.8, drift: -20, opacity: 0.7, sway: 3.7 },
  { left: "50%", size: 7, duration: 12, delay: -6.9, drift: 11, opacity: 0.66, sway: 3.9 },
  { left: "55%", size: 5, duration: 17.5, delay: -12.4, drift: -8, opacity: 0.73, sway: 3.3 },
  { left: "59%", size: 9, duration: 8.8, delay: -2.9, drift: 26, opacity: 0.6, sway: 4.2, crystal: true },
  { left: "64%", size: 6, duration: 14.5, delay: -10.1, drift: -18, opacity: 0.69, sway: 3.6 },
  { left: "68%", size: 8, duration: 11.5, delay: -4.2, drift: 15, opacity: 0.63, sway: 4.0 },
  { left: "73%", size: 5, duration: 16.5, delay: -7.7, drift: -12, opacity: 0.75, sway: 3.2 },
  { left: "77%", size: 10, duration: 9.2, delay: -1.6, drift: 22, opacity: 0.57, sway: 4.5, crystal: true },
  { left: "81%", size: 7, duration: 13.5, delay: -9.1, drift: -24, opacity: 0.67, sway: 3.8 },
  { left: "85%", size: 6, duration: 15.5, delay: -5.8, drift: 10, opacity: 0.72, sway: 3.4 },
  { left: "89%", size: 8, duration: 10.8, delay: -13.2, drift: -15, opacity: 0.65, sway: 4.1 },
  { left: "93%", size: 5, duration: 18, delay: -3.3, drift: 19, opacity: 0.74, sway: 3.0 },
  { left: "97%", size: 9, duration: 12.2, delay: -8.6, drift: -11, opacity: 0.61, sway: 4.3, crystal: true },
  { left: "11%", size: 7, duration: 16.8, delay: -14.5, drift: 13, opacity: 0.66, sway: 3.7 },
  { left: "39%", size: 6, duration: 9.8, delay: -6.1, drift: -19, opacity: 0.7, sway: 3.5 },
  { left: "62%", size: 8, duration: 14.2, delay: -0.4, drift: 17, opacity: 0.64, sway: 4.0 },
  { left: "87%", size: 6, duration: 11.8, delay: -11.8, drift: -9, opacity: 0.71, sway: 3.3 },
];

export function Snowfall() {
  return (
    <div className="snow" aria-hidden="true">
      {FLAKES.map((flake, i) => (
        <span
          key={i}
          className={flake.crystal ? "snowflake is-crystal" : "snowflake"}
          style={
            {
              left: flake.left,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              "--drift": `${flake.drift}px`,
              "--op": flake.opacity,
            } as CSSProperties
          }
        >
          <i
            style={{
              width: flake.crystal ? undefined : flake.size,
              height: flake.crystal ? undefined : flake.size,
              fontSize: flake.crystal ? flake.size + 3 : undefined,
              animationDuration: `${flake.sway}s`,
              animationDelay: `${flake.delay / 2}s`,
            }}
          />
        </span>
      ))}
    </div>
  );
}
