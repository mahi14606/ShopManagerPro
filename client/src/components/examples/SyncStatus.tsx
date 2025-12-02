import SyncStatus from "../SyncStatus";

export default function SyncStatusExample() {
  return (
    <div className="flex flex-wrap gap-4">
      <SyncStatus status="synced" lastSyncTime="2 min ago" />
      <SyncStatus status="syncing" />
      <SyncStatus status="error" />
      <SyncStatus status="offline" />
    </div>
  );
}
