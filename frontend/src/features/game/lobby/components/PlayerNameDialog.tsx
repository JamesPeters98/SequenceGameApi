import { useState } from "react";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function PlayerNameDialog({
  isOpen,
  mode,
  playerName,
  isPending,
  errorMessage,
  onPlayerNameChange,
  onClose,
  onSubmit,
}: {
  isOpen: boolean;
  mode: "create" | "join";
  playerName: string;
  isPending: boolean;
  errorMessage: string | null;
  onPlayerNameChange: (value: string) => void;
  onClose: () => void;
  onSubmit: () => void;
}) {
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);

  const isCreateMode = mode === "create";
  const title = isCreateMode ? "Create a new game" : "Join this lobby";
  const description = isCreateMode
    ? "Enter your player name to create and host a new game."
    : "Enter your player name to join this game.";
  const submitLabel = isCreateMode ? "Create game" : "Join game";
  const trimmedName = playerName.trim();
  const showEmptyNameError = hasAttemptedSubmit && trimmedName.length === 0;

  return (
    <AlertDialog
      open={isOpen}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          onClose();
        }
      }}
    >
      <AlertDialogContent className="max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>

        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (trimmedName.length === 0) {
              setHasAttemptedSubmit(true);
              return;
            }
            onSubmit();
          }}
        >
          <label className="grid gap-2 text-sm">
            <span className="font-medium text-muted-foreground">Player name</span>
            <Input
              autoFocus
              onChange={(event) => {
                onPlayerNameChange(event.target.value);
                if (hasAttemptedSubmit) {
                  setHasAttemptedSubmit(false);
                }
              }}
              placeholder="Enter your name"
              type="text"
              value={playerName}
            />
            {showEmptyNameError ? (
              <span className="text-xs text-destructive">Please enter a player name.</span>
            ) : (
              <span className="text-xs text-muted-foreground">This name will be visible to other players.</span>
            )}
          </label>

          {errorMessage ? (
            <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {errorMessage}
            </div>
          ) : null}

          <div className="flex items-center justify-end gap-2">
            <Button variant="outline" onClick={onClose} type="button">
              Cancel
            </Button>
            <Button disabled={isPending} type="submit">
              {isPending ? (isCreateMode ? "Creating..." : "Joining...") : submitLabel}
            </Button>
          </div>
        </form>
      </AlertDialogContent>
    </AlertDialog>
  );
}
