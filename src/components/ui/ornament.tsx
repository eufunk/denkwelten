import { cn } from "@/lib/cn";

/**
 * Dezente Trennlinie mit einem Mäander-Motiv in der Mitte –
 * ein Verweis auf antike griechische Bauornamente.
 */
export function Ornament({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-4 text-gold", className)} aria-hidden="true">
      <span className="h-px flex-1 bg-line" />
      <svg width="44" height="12" viewBox="0 0 44 12" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M0.5 11.5V0.5H10.5V8.5H4.5V4.5H7.5M14.5 11.5V0.5H24.5V8.5H18.5V4.5H21.5M28.5 11.5V0.5H38.5V8.5H32.5V4.5H35.5" />
      </svg>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}
