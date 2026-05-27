import { cn } from "@/lib/utils";

export function GridBg({
  className,
  fade = true,
  bright = false,
}: {
  className?: string;
  fade?: boolean;
  bright?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0",
        bright ? "bg-grid-pattern-bright" : "bg-grid-pattern",
        "bg-grid",
        fade &&
          "[mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]",
        className
      )}
    />
  );
}

export function NoiseOverlay({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-overlay noise",
        className
      )}
    />
  );
}
