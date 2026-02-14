import type { components } from "@/api/schema";

export type Suit = "SPADES" | "HEARTS" | "DIAMONDS" | "CLUBS";

export type PlayingCard = {
  suit?: Suit;
  value?: number;
  oneEyedJack?: boolean;
  twoEyedJack?: boolean;
};

export type BoardSpace = {
  row: number;
  col: number;
  card?: PlayingCard;
  colour?: "RED" | "BLUE" | "GREEN";
  partOfSequence?: boolean;
};

export type GameResponse = components["schemas"]["GameResponse"];
export type MoveAction = components["schemas"]["MoveAction"];
export type MoveHistoryEntry = components["schemas"]["PairUUIDMoveAction"];
export type GameStatus = "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED";
