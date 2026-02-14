import { Link } from "react-router-dom";
import { IconLink } from "@tabler/icons-react";

import { ModeToggle } from "@/components/mode-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatUuid } from "@/features/game/lobby/utils";

export function LobbyHeader({
  copiedInviteLink,
  gameUuid,
  isCreateIntent,
  onCopyInviteLink,
  status,
}: {
  copiedInviteLink: boolean;
  gameUuid?: string;
  isCreateIntent: boolean;
  onCopyInviteLink: () => void;
  status: { label: string; className: string };
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <header className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Sequence Game
        </p>
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-semibold">Lobby</h1>
          {gameUuid ? (
            <div className="flex items-center gap-1.5 rounded-lg border border-border/80 bg-card px-2 py-1">
              <span className="text-xs text-muted-foreground">Code</span>
              <span className="font-mono text-xs">{formatUuid(gameUuid)}</span>
              <Button
                size="icon-xs"
                variant="ghost"
                onClick={onCopyInviteLink}
                type="button"
                aria-label="Copy invite link"
                title={copiedInviteLink ? "Copied invite link" : "Copy invite link"}
              >
                <IconLink />
              </Button>
            </div>
          ) : null}
          <Badge variant="outline" className={`font-medium ${status.className}`}>
            {isCreateIntent ? "Creating game" : status.label}
          </Badge>
        </div>
      </header>
      <div className="flex items-center gap-2">
        <Button asChild variant="outline" size="sm">
          <Link to="/">Leave lobby</Link>
        </Button>
        <ModeToggle />
      </div>
    </div>
  );
}
