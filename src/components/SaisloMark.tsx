import { publicAsset } from "../lib/asset";

export function SaisloMark({ className }: { className?: string }) {
  return (
    <picture className="saislo-mark-picture">
      <source srcSet={publicAsset("saisuro-logo.webp")} type="image/webp" />
      <img className={className} src={publicAsset("saisuro-logo.png")} alt="" width={640} height={251} decoding="async" />
    </picture>
  );
}

export function SaisloWordmark({ className }: { className?: string }) {
  return (
    <span className={className}>
      <SaisloMark className="brand-mark" />
    </span>
  );
}
