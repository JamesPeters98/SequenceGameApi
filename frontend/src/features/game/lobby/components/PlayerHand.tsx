import { Badge } from "@/components/ui/badge";
import type { PlayingCard } from "@/features/game/lobby/types";
import { formatCardValue, isSameCard } from "@/features/game/lobby/utils";

import { SuitIcon } from "./SuitIcon";

export function PlayerHand({
  hand,
  selectedCard,
  onSelectCard,
  isInteractive,
  variant = "default",
}: {
  hand: PlayingCard[];
  selectedCard: PlayingCard | null;
  onSelectCard: (card: PlayingCard | null) => void;
  isInteractive: boolean;
  variant?: "default" | "dock";
}) {
  if (hand.length === 0) {
    return null;
  }

  const isDock = variant === "dock";

  return (
    <div className={isDock ? "flex w-max snap-x snap-mandatory flex-nowrap gap-2" : "flex flex-wrap gap-2"}>
      {hand.map((card, index) => {
        const isJack = Boolean(card.oneEyedJack || card.twoEyedJack);
        const isSelected = selectedCard !== null && isSameCard(card, selectedCard);
        const suit = card.suit;
        const isRedSuit = suit === "HEARTS" || suit === "DIAMONDS";

        let jackLabel: string | null = null;
        if (card.twoEyedJack) jackLabel = "Wild";
        else if (card.oneEyedJack) jackLabel = "Remove";

        return (
          <button
            key={`${card.suit ?? "unknown"}-${card.value ?? "x"}-${index}`}
            type="button"
            onClick={() => onSelectCard(isSelected ? null : card)}
            className={`focus:outline-none ${isDock ? "shrink-0 snap-start" : ""}`}
            disabled={!isInteractive}
          >
            <Badge
              variant="outline"
              className={`h-auto cursor-pointer gap-2 px-2 py-1 font-mono text-xs transition-all ${
                isSelected
                  ? "ring-2 ring-primary border-primary bg-primary/10"
                  : isJack
                    ? "border-purple-500 animate-pulse bg-background/60"
                    : "border-border bg-background/60"
              } ${!isInteractive ? "opacity-60" : ""} ${isDock ? "px-3 py-2 text-sm" : ""}`}
            >
              <span className={isRedSuit ? "text-red-500" : "text-foreground"}>
                {formatCardValue(card.value)}
              </span>
              {suit ? <SuitIcon suit={suit} /> : null}
              {jackLabel ? (
                <span className="text-[10px] font-semibold text-purple-500">{jackLabel}</span>
              ) : null}
            </Badge>
          </button>
        );
      })}
    </div>
  );
}
