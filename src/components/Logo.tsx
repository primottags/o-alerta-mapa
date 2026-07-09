import { Link } from "@tanstack/react-router";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`inline-flex items-center gap-2 ${className}`}>
      <span className="relative flex h-9 w-9 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-primary" />
        <span className="absolute inset-[3px] rounded-full bg-background" />
        <span
          className="relative h-3 w-3 rounded-full"
          style={{ background: "var(--accent)" }}
        />
        <span
          className="absolute -bottom-0.5 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45"
          style={{ background: "var(--primary)" }}
        />
      </span>
      <span className="font-display text-xl font-bold tracking-tight text-foreground">
        Espia<span style={{ color: "var(--accent)" }}>Só</span>
      </span>
    </Link>
  );
}
