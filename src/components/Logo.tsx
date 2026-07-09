import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/espia-so-logo.png.asset.json";

export function Logo({ className = "", size = 40 }: { className?: string; size?: number }) {
  return (
    <Link to="/" className={`inline-flex items-center gap-2 ${className}`}>
      <img
        src={logoAsset.url}
        alt="Espia Só"
        width={size}
        height={size}
        className="object-contain"
        style={{ height: size, width: "auto" }}
      />
      <span className="font-display text-xl font-bold tracking-tight text-foreground">
        Espia<span style={{ color: "var(--accent)" }}>Só</span>
      </span>
    </Link>
  );
}
