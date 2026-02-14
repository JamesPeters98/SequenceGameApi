import { Card, CardContent } from "@/components/ui/card";
import { GameBoard } from "@/features/game/components/GameBoard";
import type { BoardSpace, GameResponse, PlayingCard } from "@/features/game/lobby/types";

import { GameInfoSidebar } from "./GameInfoSidebar";

export function GameBoardSection({
  data,
  selectedCard,
  playerColour,
  onSpaceClick,
  isMovePending,
  isInteractive,
  hasHandDock,
}: {
  data: GameResponse;
  selectedCard: PlayingCard | null;
  playerColour?: "RED" | "BLUE" | "GREEN";
  onSpaceClick: (space: BoardSpace) => void;
  isMovePending: boolean;
  isInteractive: boolean;
  hasHandDock: boolean;
}) {
  const boardMaxSize = hasHandDock
    ? "max(24rem, min(calc(100dvh - 20rem), calc(100vw - 30rem)))"
    : "max(24rem, min(calc(100dvh - 14rem), calc(100vw - 30rem)))";

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-3">
      <div
        className="w-full md:w-[var(--board-max-size)] md:max-w-[var(--board-max-size)]"
        style={{ ["--board-max-size" as string]: boardMaxSize }}
      >
        <Card size="sm" className="w-full">
          <CardContent className="px-3">
            <GameBoard
              board={data.board}
              selectedCard={selectedCard}
              playerColour={playerColour}
              onSpaceClick={onSpaceClick}
              isActionPending={isMovePending}
              isInteractive={isInteractive}
            />
          </CardContent>
        </Card>
      </div>
      <GameInfoSidebar data={data} />
    </div>
  );
}
