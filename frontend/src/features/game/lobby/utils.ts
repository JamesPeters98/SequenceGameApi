import { toShortUuid } from "@/lib/uuid";

import type { GameResponse, GameStatus, MoveAction, MoveHistoryEntry, PlayingCard } from "./types";

export function formatCardValue(value?: number): string {
  if (value === 1) return "A";
  if (value === 11) return "J";
  if (value === 12) return "Q";
  if (value === 13) return "K";
  if (!value) return "-";
  return String(value);
}

export function formatUuid(value?: string): string {
  if (!value) return "-";
  return toShortUuid(value) ?? value;
}

export function buildLobbyUrl(gameUuid: string, privatePlayerUuid?: string): string {
  const shortGameUuid = toShortUuid(gameUuid) ?? gameUuid;
  if (privatePlayerUuid) {
    const shortPrivatePlayerUuid = toShortUuid(privatePlayerUuid) ?? privatePlayerUuid;
    return `/lobby/${shortGameUuid}/${shortPrivatePlayerUuid}`;
  }
  return `/lobby/${shortGameUuid}`;
}

export function isSameCard(a: PlayingCard, b: PlayingCard): boolean {
  return a.suit === b.suit && a.value === b.value && a.oneEyedJack === b.oneEyedJack && a.twoEyedJack === b.twoEyedJack;
}

export function matchesPlayer(value: string | undefined, publicUuid?: string, privateUuid?: string) {
  return Boolean(value) && (value === publicUuid || value === privateUuid);
}

export function getPlayerColour(
  data: GameResponse | undefined,
  userPublicUuid?: string,
  privatePlayerUuid?: string,
): "RED" | "BLUE" | "GREEN" | undefined {
  if (!data?.playerTeams) return undefined;
  if (privatePlayerUuid && data.playerTeams[privatePlayerUuid]) {
    return data.playerTeams[privatePlayerUuid];
  }
  if (userPublicUuid && data.playerTeams[userPublicUuid]) {
    return data.playerTeams[userPublicUuid];
  }
  return undefined;
}

export function getStatusPresentation(status?: string): { label: string; className: string } {
  const value = status as GameStatus | undefined;
  switch (value) {
    case "NOT_STARTED":
      return {
        label: "Waiting for players",
        className: "border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400",
      };
    case "IN_PROGRESS":
      return {
        label: "In progress",
        className: "border-blue-500/40 bg-blue-500/10 text-blue-600 dark:text-blue-400",
      };
    case "COMPLETED":
      return {
        label: "Completed",
        className: "border-green-500/40 bg-green-500/10 text-green-600 dark:text-green-400",
      };
    default:
      return {
        label: "Loading",
        className: "border-border bg-muted text-muted-foreground",
      };
  }
}

export function normalizeMoveHistoryEntry(entry: MoveHistoryEntry): { playerUuid?: string; move?: MoveAction } {
  const dynamicEntry = entry as unknown as Record<string, unknown>;
  const dynamicKeys = Object.keys(dynamicEntry).filter(
    (key) => !["left", "right", "key", "value"].includes(key),
  );
  if (dynamicKeys.length > 0) {
    const firstKey = dynamicKeys[0];
    const maybeMove = dynamicEntry[firstKey] as MoveAction | undefined;
    return {
      playerUuid: firstKey,
      move: maybeMove,
    };
  }

  return {
    playerUuid: entry.left ?? entry.key,
    move: entry.right ?? entry.value,
  };
}
