export const suitIcons = {
  SPADES: "/suit-spade-fill-svgrepo-com.svg",
  HEARTS: "/suit-heart-fill-svgrepo-com.svg",
  DIAMONDS: "/suit-diamond-fill-svgrepo-com.svg",
  CLUBS: "/suit-club-fill-svgrepo-com.svg",
} as const;

export const teamColourStyles: Record<string, { bg: string; text: string; dot: string }> = {
  RED: { bg: "bg-red-500/10", text: "text-red-500", dot: "bg-red-500" },
  BLUE: { bg: "bg-blue-500/10", text: "text-blue-500", dot: "bg-blue-500" },
  GREEN: { bg: "bg-green-500/10", text: "text-green-500", dot: "bg-green-500" },
};
