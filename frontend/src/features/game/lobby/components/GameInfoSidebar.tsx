import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { teamColourStyles } from "@/features/game/lobby/constants";
import type { GameResponse, PlayingCard } from "@/features/game/lobby/types";
import { formatCardValue, getStatusPresentation, normalizeMoveHistoryEntry } from "@/features/game/lobby/utils";

import { SuitIcon } from "./SuitIcon";

function InfoRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex flex-wrap gap-2">
      <span className="font-medium text-muted-foreground">{label}</span>
      <span className="font-mono">{value}</span>
    </div>
  );
}

function MoveCardBadge({ card }: { card?: PlayingCard }) {
  if (!card) {
    return (
      <Badge variant="outline" className="h-auto px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
        No card
      </Badge>
    );
  }

  const suit = card.suit;
  const isRedSuit = suit === "HEARTS" || suit === "DIAMONDS";
  let specialLabel: string | null = null;
  if (card.twoEyedJack) specialLabel = "Wild";
  if (card.oneEyedJack) specialLabel = "Remove";

  return (
    <Badge variant="outline" className="h-auto gap-1.5 px-2 py-0.5 font-mono text-[11px]">
      <span className={isRedSuit ? "text-red-500" : "text-foreground"}>
        {formatCardValue(card.value)}
      </span>
      {suit ? <SuitIcon suit={suit} /> : null}
      {specialLabel ? <span className="text-[10px] font-semibold text-purple-500">{specialLabel}</span> : null}
    </Badge>
  );
}

export function GameInfoSidebar({ data }: { data: GameResponse }) {
  const status = getStatusPresentation(data.status);
  const hostName = data.host ? data.playerNames?.[data.host] ?? "Unknown player" : "-";
  const currentTurnName = data.currentPlayerTurn
    ? data.playerNames?.[data.currentPlayerTurn] ?? "Unknown player"
    : "-";
  const moveHistory = (data.moveHistory ?? [])
    .map(normalizeMoveHistoryEntry)
    .filter((entry) => entry.playerUuid || entry.move)
    .reverse();

  return (
    <Card className="w-full md:w-80 md:shrink-0">
      <CardHeader>
        <CardTitle>Game info</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-2 text-sm">
          <InfoRow
            label="Status:"
            value={(
              <Badge variant="outline" className={status.className}>
                {status.label}
              </Badge>
            )}
          />
          <InfoRow
            label="Players:"
            value={`${data.playerCount ?? "-"} / ${data.maxPlayerSize ?? "-"}`}
          />
          <InfoRow label="Host:" value={hostName} />
          <InfoRow label="Current Turn:" value={currentTurnName} />
        </div>

        {data.players?.length ? (
          <div className="mt-4 grid gap-2 text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Players
            </p>
            <div className="grid gap-2">
              {data.players.map((playerUuid) => {
                const playerTeam = data.playerTeams?.[playerUuid];
                const colourStyle = playerTeam ? teamColourStyles[playerTeam] : null;
                const playerName = data.playerNames?.[playerUuid] ?? "Unknown player";

                const isCurrentTurn = data.currentPlayerTurn === playerUuid;

                return (
                  <div
                    key={playerUuid}
                    className={`flex items-center justify-between rounded-lg border bg-muted/40 px-3 py-2 ${
                      isCurrentTurn ? "border-green-500/70" : "border-border/70"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {colourStyle ? (
                        <span className={`inline-block h-2.5 w-2.5 rounded-full ${colourStyle.dot}`} />
                      ) : (
                        <span className="inline-block h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
                      )}
                      <span className="font-medium">{playerName}</span>
                    </div>
                    {playerTeam ? (
                      <span className={`text-xs font-semibold ${colourStyle?.text ?? "text-muted-foreground"}`}>
                        {playerTeam}
                      </span>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}

        <div className="mt-4 grid gap-2 text-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Move history
          </p>
          {moveHistory.length ? (
            <div className="max-h-64 overflow-y-auto pr-1">
              <div className="grid gap-2">
                {moveHistory.map((entry, index) => {
                  const moveNumber = moveHistory.length - index;
                  const playerUuid = entry.playerUuid;
                  const playerName = playerUuid ? data.playerNames?.[playerUuid] ?? "Unknown player" : "Unknown player";
                  const playerTeam = playerUuid ? data.playerTeams?.[playerUuid] : undefined;
                  const teamStyle = playerTeam ? teamColourStyles[playerTeam] : null;
                  const row = entry.move?.row;
                  const column = entry.move?.column;

                  return (
                    <div
                      key={`${playerUuid ?? "unknown"}-${row ?? "x"}-${column ?? "x"}-${index}`}
                      className="flex items-center gap-2 rounded-lg border border-border/70 bg-muted/40 px-2 py-1.5 text-xs"
                    >
                      <Badge variant="outline" className="h-auto px-1.5 py-0 text-[10px] font-mono text-muted-foreground">
                        #{moveNumber}
                      </Badge>
                      <span className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${teamStyle?.dot ?? "bg-muted-foreground/40"}`} />
                      <span className="max-w-28 truncate font-medium" title={playerName}>
                        {playerName}
                      </span>
                      <MoveCardBadge card={entry.move?.card} />
                      <span className="ml-auto font-mono text-[11px] text-muted-foreground">
                        ({row ?? "-"}, {column ?? "-"})
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No moves yet.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
