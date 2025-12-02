import { Badge } from "@/components/ui/badge";
import { Check, Loader2, AlertCircle, Cloud } from "lucide-react";

interface SyncStatusProps {
  status: "synced" | "syncing" | "error" | "offline";
  lastSyncTime?: string;
}

const statusConfig = {
  synced: {
    icon: Check,
    label: "Synced",
    className: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  },
  syncing: {
    icon: Loader2,
    label: "Syncing...",
    className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  },
  error: {
    icon: AlertCircle,
    label: "Sync Error",
    className: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  },
  offline: {
    icon: Cloud,
    label: "Offline",
    className: "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400",
  },
};

export default function SyncStatus({ status, lastSyncTime }: SyncStatusProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div className="flex items-center gap-2" data-testid="sync-status">
      <Badge variant="secondary" className={config.className}>
        <Icon className={`h-3 w-3 mr-1 ${status === "syncing" ? "animate-spin" : ""}`} />
        {config.label}
      </Badge>
      {lastSyncTime && status === "synced" && (
        <span className="text-xs text-muted-foreground hidden md:inline">
          Last sync: {lastSyncTime}
        </span>
      )}
    </div>
  );
}
