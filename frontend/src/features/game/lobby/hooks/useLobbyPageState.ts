import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";

import { createGameSession, getGameDetails, getGameDetailsAsViewer, joinGameSession, startGame, submitMove } from "@/features/game/api";
import { toCanonicalUuid, toShortUuid } from "@/lib/uuid";

import type { BoardSpace, PlayingCard } from "../types";
import { buildLobbyUrl, getPlayerColour, getStatusPresentation, matchesPlayer } from "../utils";

type MutationAlertSource = {
  isError: boolean;
  error: { message: string } | null;
};

function collectAlerts(
  lobbyGame: MutationAlertSource,
  startGameMutation: MutationAlertSource,
  moveMutation: MutationAlertSource,
) {
  const alerts: { key: string; message: string }[] = [];

  if (lobbyGame.isError) {
    alerts.push({ key: "lobby-error", message: lobbyGame.error!.message });
  }
  if (startGameMutation.isError) {
    alerts.push({ key: "start-game-error", message: startGameMutation.error!.message });
  }
  if (moveMutation.isError) {
    alerts.push({ key: "move-error", message: moveMutation.error!.message });
  }

  return alerts;
}

export function useLobbyPageState() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchParams, setSearchParams] = useSearchParams();
  const { gameUuid: gameUuidParam, privatePlayerUuid: privatePlayerUuidParam } = useParams();

  const [selectedCard, setSelectedCard] = useState<PlayingCard | null>(null);
  const [dismissedCompleteForGameUuid, setDismissedCompleteForGameUuid] = useState<string | null>(null);
  const [isPlayerDialogOpen, setIsPlayerDialogOpen] = useState(
    () => searchParams.get("join") === "1" || searchParams.get("create") === "1",
  );
  const [playerName, setPlayerName] = useState("");
  const [copiedInviteLink, setCopiedInviteLink] = useState(false);

  const gameUuid = toCanonicalUuid(gameUuidParam);
  const privatePlayerUuid = toCanonicalUuid(privatePlayerUuidParam);
  const isCreateIntent = !gameUuid && searchParams.get("create") === "1";
  const isViewer = !privatePlayerUuid;

  const lobbyGame = useQuery({
    queryKey: ["game", gameUuid, privatePlayerUuid ?? "viewer"],
    queryFn: () => {
      if (privatePlayerUuid) {
        return getGameDetails(gameUuid!, privatePlayerUuid);
      }
      return getGameDetailsAsViewer(gameUuid!);
    },
    enabled: Boolean(gameUuid),
    refetchInterval: 1000,
  });

  const startGameMutation = useMutation({
    mutationFn: ({ gameUuid, hostUuid }: { gameUuid: string; hostUuid: string }) =>
      startGame(gameUuid, hostUuid),
    onSuccess: () => {
      void lobbyGame.refetch();
    },
  });

  const moveMutation = useMutation({
    mutationFn: ({
      gameUuid,
      playerUuid,
      row,
      column,
      card,
    }: {
      gameUuid: string;
      playerUuid: string;
      row: number;
      column: number;
      card?: PlayingCard;
    }) => submitMove(gameUuid, playerUuid, { row, column, card }),
    onSuccess: (updatedGame) => {
      setSelectedCard(null);
      queryClient.setQueryData(["game", gameUuid, privatePlayerUuid], updatedGame);
    },
  });

  const joinGameMutation = useMutation({
    mutationFn: joinGameSession,
    onSuccess: (data) => {
      setIsPlayerDialogOpen(false);
      setPlayerName("");
      navigate(buildLobbyUrl(data.gameUuid, data.privatePlayerUuid), { replace: true });
    },
  });

  const createGameMutation = useMutation({
    mutationFn: createGameSession,
    onSuccess: (data) => {
      setIsPlayerDialogOpen(false);
      setPlayerName("");
      navigate(buildLobbyUrl(data.gameUuid, data.privatePlayerUuid), { replace: true });
    },
  });

  const userPublicUuid = lobbyGame.data?.userPublicUuid;
  const isHost = matchesPlayer(lobbyGame.data?.host, userPublicUuid, privatePlayerUuid);
  const isInProgress = lobbyGame.data?.status === "IN_PROGRESS";
  const canStartGame = Boolean(privatePlayerUuid) && isHost && !isInProgress;
  const isPlayersTurn = matchesPlayer(lobbyGame.data?.currentPlayerTurn, userPublicUuid, privatePlayerUuid);
  const playerColour = getPlayerColour(lobbyGame.data, userPublicUuid, privatePlayerUuid);
  const canSubmitMoves = Boolean(privatePlayerUuid) && isPlayersTurn && isInProgress;
  const isGameCompleted = lobbyGame.data?.status === "COMPLETED";
  const showGameCompleteOverlay = isGameCompleted && dismissedCompleteForGameUuid !== gameUuid;
  const status = getStatusPresentation(isCreateIntent ? "NOT_STARTED" : lobbyGame.data?.status);
  const shortGameCode = gameUuid ? (toShortUuid(gameUuid) ?? gameUuid) : "";
  const playerHand = (!isViewer && lobbyGame.data?.playerHand) ? lobbyGame.data.playerHand : [];
  const hasHandDock = playerHand.length > 0;

  const alerts = collectAlerts(lobbyGame, startGameMutation, moveMutation);

  const copyInviteLink = async () => {
    if (!shortGameCode) return;
    try {
      const inviteUrl = `${window.location.origin}/lobby/${shortGameCode}`;
      await navigator.clipboard.writeText(inviteUrl);
      setCopiedInviteLink(true);
      window.setTimeout(() => setCopiedInviteLink(false), 1500);
    } catch {
      setCopiedInviteLink(false);
    }
  };

  const handleBoardClick = (space: BoardSpace) => {
    if (!gameUuid || !privatePlayerUuid || !canSubmitMoves) {
      return;
    }

    const cardToPlay = selectedCard ?? space.card;

    moveMutation.mutate({
      gameUuid,
      playerUuid: privatePlayerUuid,
      row: space.row,
      column: space.col,
      card: cardToPlay,
    });
  };

  const closePlayerDialog = () => {
    setIsPlayerDialogOpen(false);
    setPlayerName("");
    joinGameMutation.reset();
    createGameMutation.reset();
    if (searchParams.has("join") || searchParams.has("create")) {
      const nextSearchParams = new URLSearchParams(searchParams);
      nextSearchParams.delete("join");
      nextSearchParams.delete("create");
      setSearchParams(nextSearchParams, { replace: true });
    }
  };

  const submitPlayerDialog = () => {
    if (isCreateIntent) {
      createGameMutation.mutate({ playerName });
      return;
    }
    if (!gameUuid) {
      return;
    }
    joinGameMutation.mutate({
      gameUuid,
      playerName,
    });
  };

  return {
    alerts,
    canStartGame,
    canSubmitMoves,
    closePlayerDialog,
    copiedInviteLink,
    copyInviteLink,
    createGameMutation,
    dismissGameCompleteOverlay: () => {
      if (gameUuid) {
        setDismissedCompleteForGameUuid(gameUuid);
      }
    },
    gameUuid,
    handleBoardClick,
    hasHandDock,
    isCreateIntent,
    isInProgress,
    isPlayerDialogOpen,
    isPlayersTurn,
    isViewer,
    joinGameMutation,
    lobbyGame,
    moveMutation,
    openPlayerDialog: () => setIsPlayerDialogOpen(true),
    playerColour,
    playerHand,
    playerName,
    privatePlayerUuid,
    selectedCard,
    setPlayerName,
    setSelectedCard,
    showGameCompleteOverlay,
    startGameMutation,
    status,
    submitPlayerDialog,
  };
}
