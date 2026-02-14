import { Navigate } from "react-router-dom";

import { Card, CardContent } from "@/components/ui/card";
import { GameBoardSection } from "@/features/game/lobby/components/GameBoardSection";
import { GameCompleteDialog } from "@/features/game/lobby/components/GameCompleteDialog";
import { LobbyActionsCard } from "@/features/game/lobby/components/LobbyActionsCard";
import { LobbyAlerts } from "@/features/game/lobby/components/LobbyAlerts";
import { LobbyHeader } from "@/features/game/lobby/components/LobbyHeader";
import { PlayerHandDock } from "@/features/game/lobby/components/PlayerHandDock";
import { PlayerNameDialog } from "@/features/game/lobby/components/PlayerNameDialog";
import { PlayerStatusRow } from "@/features/game/lobby/components/PlayerStatusRow";
import { ViewerNotice } from "@/features/game/lobby/components/ViewerNotice";
import { useLobbyPageState } from "@/features/game/lobby/hooks/useLobbyPageState";

export function LobbyPage() {
  const {
    alerts,
    canStartGame,
    canSubmitMoves,
    closePlayerDialog,
    copiedInviteLink,
    copyInviteLink,
    createGameMutation,
    dismissGameCompleteOverlay,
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
    openPlayerDialog,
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
  } = useLobbyPageState();

  if (!gameUuid && !isCreateIntent) {
    return <Navigate replace to="/" />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className={`mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 md:w-fit md:max-w-none md:px-6 md:py-12 ${hasHandDock ? "pb-40 md:pb-44" : ""}`}>
        <LobbyHeader
          copiedInviteLink={copiedInviteLink}
          gameUuid={gameUuid}
          isCreateIntent={isCreateIntent}
          onCopyInviteLink={copyInviteLink}
          status={status}
        />

        {gameUuid && canStartGame ? (
          <LobbyActionsCard
            startGameMutation={startGameMutation}
            gameUuid={gameUuid}
            privatePlayerUuid={privatePlayerUuid}
          />
        ) : null}

        <LobbyAlerts alerts={alerts} />

        <PlayerStatusRow
          isViewer={isViewer}
          isInProgress={isInProgress}
          isPlayersTurn={isPlayersTurn}
          playerColour={playerColour}
        />

        {gameUuid && isViewer ? <ViewerNotice onJoin={openPlayerDialog} /> : null}

        {gameUuid && lobbyGame.data ? (
          <GameBoardSection
            data={lobbyGame.data}
            selectedCard={canSubmitMoves ? selectedCard : null}
            playerColour={playerColour}
            onSpaceClick={handleBoardClick}
            isMovePending={moveMutation.isPending}
            isInteractive={canSubmitMoves && !moveMutation.isPending}
            hasHandDock={hasHandDock}
          />
        ) : (
          <Card size="sm">
            <CardContent className="text-sm text-muted-foreground">
              {isCreateIntent ? "Create a game to enter the lobby." : "Loading lobby details..."}
            </CardContent>
          </Card>
        )}

        {gameUuid && lobbyGame.data && showGameCompleteOverlay ? (
          <GameCompleteDialog data={lobbyGame.data} onDismiss={dismissGameCompleteOverlay} />
        ) : null}

        <PlayerNameDialog
          isOpen={isPlayerDialogOpen}
          mode={isCreateIntent ? "create" : "join"}
          playerName={playerName}
          isPending={isCreateIntent ? createGameMutation.isPending : joinGameMutation.isPending}
          errorMessage={
            isCreateIntent
              ? (createGameMutation.isError ? createGameMutation.error.message : null)
              : (joinGameMutation.isError ? joinGameMutation.error.message : null)
          }
          onPlayerNameChange={setPlayerName}
          onClose={closePlayerDialog}
          onSubmit={submitPlayerDialog}
        />
      </div>

      {hasHandDock ? (
        <PlayerHandDock
          hand={playerHand}
          selectedCard={selectedCard}
          onSelectCard={setSelectedCard}
          isInteractive={canSubmitMoves}
        />
      ) : null}
    </div>
  );
}
