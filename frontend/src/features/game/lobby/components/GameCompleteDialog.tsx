import { Link } from "react-router-dom";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import type { GameResponse } from "@/features/game/lobby/types";

export function GameCompleteDialog({ data, onDismiss }: { data: GameResponse; onDismiss: () => void }) {
  return (
    <AlertDialog
      open
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          onDismiss();
        }
      }}
    >
      <AlertDialogContent className="max-w-sm">
        <AlertDialogHeader>
          <AlertDialogTitle>Game Complete</AlertDialogTitle>
          <AlertDialogDescription>
            {data.winner
              ? `Winner: ${data.winner}`
              : "No winner information available."}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="grid gap-2 sm:grid-cols-2">
          <Button variant="outline" onClick={onDismiss}>
            Dismiss
          </Button>
          <Button asChild>
            <Link to="/">Back to home</Link>
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
