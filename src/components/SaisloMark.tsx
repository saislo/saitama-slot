import { publicAsset } from "../lib/asset";

export function SaisloMark({ className }: { className?: string }) {
  return <img className={className} src={publicAsset("saisuro-logo.png")} alt="" />;
}

export function SaisloWordmark({ className }: { className?: string }) {
  return (
    <span className={className}>
      <SaisloMark className="brand-mark" />
    </span>
  );
}
