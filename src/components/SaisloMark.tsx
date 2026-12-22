import { publicAsset } from "../lib/asset";

export function SaisloMark({ className }: { className?: string }) {
  return <img className={className} src={publicAsset("saisuro-logo.png")} alt="" />;
}

export function SaisloWordmark({ className }: { className?: string }) {
  return (
    <span className={className}>
      <SaisloMark className="brand-mark" />
      <span className="brand-copy">
        <small>埼玉徹底調査</small>
      </span>
    </span>
  );
}
