import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, Clock, AlertCircle, Bell } from "lucide-react";

export interface Reminder {
  id: string;
  type: "customer" | "supplier";
  name: string;
  amount: number;
  dueDate: string;
  daysOverdue?: number;
  status: "overdue" | "due_today" | "upcoming";
}

interface ReminderCardProps {
  reminder: Reminder;
  onMarkPaid: (reminder: Reminder) => void;
  onSnooze: (reminder: Reminder) => void;
}

export default function ReminderCard({ reminder, onMarkPaid, onSnooze }: ReminderCardProps) {
  const statusConfig = {
    overdue: { 
      label: "Overdue", 
      icon: AlertCircle, 
      className: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
      badgeVariant: "destructive" as const
    },
    due_today: { 
      label: "Due Today", 
      icon: Clock, 
      className: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
      badgeVariant: "secondary" as const
    },
    upcoming: { 
      label: "Upcoming", 
      icon: Bell, 
      className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      badgeVariant: "secondary" as const
    },
  };

  const config = statusConfig[reminder.status];
  const Icon = config.icon;

  return (
    <Card className="hover-elevate" data-testid={`reminder-card-${reminder.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className={`p-2 rounded-md shrink-0 ${config.className}`}>
            <Icon className="h-4 w-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant={config.badgeVariant} className="text-xs">
                {config.label}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {reminder.type === "customer" ? "Collection" : "Payment"}
              </Badge>
            </div>
            <h4 className="font-medium mt-1 truncate">{reminder.name}</h4>
            <div className="flex items-center justify-between gap-2 mt-1">
              <span className="text-sm text-muted-foreground">Due: {reminder.dueDate}</span>
              <span className="font-semibold tabular-nums text-sm">₹{reminder.amount.toLocaleString()}</span>
            </div>
            {reminder.daysOverdue && reminder.daysOverdue > 0 && (
              <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                {reminder.daysOverdue} days overdue
              </p>
            )}
          </div>
        </div>

        <div className="flex gap-2 mt-3">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => onSnooze(reminder)}
            data-testid={`btn-snooze-${reminder.id}`}
          >
            <Clock className="h-4 w-4 mr-1" />
            Snooze
          </Button>
          <Button
            size="sm"
            className="flex-1"
            onClick={() => onMarkPaid(reminder)}
            data-testid={`btn-mark-paid-${reminder.id}`}
          >
            <Check className="h-4 w-4 mr-1" />
            Mark Paid
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
