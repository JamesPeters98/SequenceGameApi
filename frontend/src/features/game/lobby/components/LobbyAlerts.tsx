export function LobbyAlerts({ alerts }: { alerts: { key: string; message: string }[] }) {
  if (!alerts.length) {
    return null;
  }

  return (
    <>
      {alerts.map((alert) => (
        <div key={alert.key} className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {alert.message}
        </div>
      ))}
    </>
  );
}
