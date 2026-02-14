import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function LobbyActionsCard({
  startGameMutation,
  gameUuid,
  privatePlayerUuid,
}: {
  startGameMutation: {
    isPending: boolean;
    mutate: (args: { gameUuid: string; hostUuid: string }) => void;
  };
  gameUuid: string;
  privatePlayerUuid?: string;
}) {
  return (
    <Card size="sm">
      <CardContent className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="text-sm font-semibold">Host controls</span>
          <span className="text-xs text-muted-foreground">
            Start the match when everyone is ready.
          </span>
        </div>
        <Button
          onClick={() =>
            startGameMutation.mutate({
              gameUuid,
              hostUuid: privatePlayerUuid!,
            })
          }
          disabled={startGameMutation.isPending}
          type="button"
        >
          {startGameMutation.isPending ? "Starting..." : "Start game"}
        </Button>
      </CardContent>
    </Card>
  );
}
