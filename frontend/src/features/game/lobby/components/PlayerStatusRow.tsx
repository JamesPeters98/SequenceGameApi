import { Badge } from "@/components/ui/badge";
import { teamColourStyles } from "@/features/game/lobby/constants";

export function PlayerStatusRow({
  isViewer,
  isInProgress,
  isPlayersTurn,
  playerColour,
}: {
  isViewer: boolean;
  isInProgress: boolean;
  isPlayersTurn: boolean;
  playerColour?: "RED" | "BLUE" | "GREEN";
}) {
  if (isViewer) return null;

  const colourStyle = playerColour ? teamColourStyles[playerColour] : null;
  const turnLabel = isInProgress
    ? (isPlayersTurn ? "Your turn" : "Waiting for turn")
    : "Waiting for game start";
  const turnClass = isInProgress
    ? (isPlayersTurn
      ? "border-green-500/40 bg-green-500/10 text-green-600 dark:text-green-400"
      : "border-border bg-muted text-muted-foreground")
    : "border-border bg-muted text-muted-foreground";

  return (
    <div className="flex flex-wrap items-center gap-2">
      {colourStyle ? (
        <Badge variant="outline" className={`gap-1.5 ${colourStyle.bg} ${colourStyle.text}`}>
          <span className={`inline-block h-2 w-2 rounded-full ${colourStyle.dot}`} />
          Team {playerColour}
        </Badge>
      ) : null}
      <Badge variant="outline" className={turnClass}>
        {turnLabel}
      </Badge>
    </div>
  );
}
