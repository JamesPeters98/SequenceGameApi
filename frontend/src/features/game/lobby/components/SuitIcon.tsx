import { suitIcons } from "@/features/game/lobby/constants";
import type { Suit } from "@/features/game/lobby/types";

export function SuitIcon({ suit }: { suit: Suit }) {
  const suitIcon = suitIcons[suit];
  const isRedSuit = suit === "HEARTS" || suit === "DIAMONDS";

  return (
    <span
      aria-label={suit}
      className={`h-3.5 w-3.5 ${isRedSuit ? "bg-red-500" : "bg-foreground"}`}
      style={{
        maskImage: `url(${suitIcon})`,
        maskPosition: "center",
        maskRepeat: "no-repeat",
        maskSize: "contain",
        WebkitMaskImage: `url(${suitIcon})`,
        WebkitMaskPosition: "center",
        WebkitMaskRepeat: "no-repeat",
        WebkitMaskSize: "contain",
      }}
    />
  );
}
