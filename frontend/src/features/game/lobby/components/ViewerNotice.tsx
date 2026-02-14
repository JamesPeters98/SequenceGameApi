import { Button } from "@/components/ui/button";

export function ViewerNotice({ onJoin }: { onJoin: () => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
      <span>Viewer mode is read-only. Moves and card selection are disabled.</span>
      <Button variant="outline" onClick={onJoin} type="button">
        Join as player
      </Button>
    </div>
  );
}
