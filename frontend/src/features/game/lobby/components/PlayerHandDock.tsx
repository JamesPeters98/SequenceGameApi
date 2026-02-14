import type { PlayingCard } from "@/features/game/lobby/types";

import { PlayerHand } from "./PlayerHand";

export function PlayerHandDock({
  hand,
  selectedCard,
  onSelectCard,
  isInteractive,
}: {
  hand: PlayingCard[];
  selectedCard: PlayingCard | null;
  onSelectCard: (card: PlayingCard | null) => void;
  isInteractive: boolean;
}) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40">
      <div className="border-t border-border/80 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-3 md:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground whitespace-nowrap">
            Your hand
          </p>
          <div className="w-full overflow-x-auto pb-1">
            <PlayerHand
              hand={hand}
              selectedCard={selectedCard}
              onSelectCard={onSelectCard}
              isInteractive={isInteractive}
              variant="dock"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
