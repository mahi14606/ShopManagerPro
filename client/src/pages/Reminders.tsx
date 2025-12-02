import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import ReminderCard, { type Reminder } from "@/components/ReminderCard";
import { useToast } from "@/hooks/use-toast";

// todo: remove mock functionality
const initialReminders: Reminder[] = [
  { id: "1", type: "customer", name: "Rahul Sharma", amount: 12500, dueDate: "Jan 10, 2024", daysOverdue: 5, status: "overdue" },
  { id: "2", type: "customer", name: "Priya Enterprises", amount: 45000, dueDate: "Jan 8, 2024", daysOverdue: 7, status: "overdue" },
  { id: "3", type: "supplier", name: "ABC Distributors", amount: 45000, dueDate: "Jan 15, 2024", status: "due_today" },
  { id: "4", type: "customer", name: "Sanjay Traders", amount: 18000, dueDate: "Jan 15, 2024", status: "due_today" },
  { id: "5", type: "customer", name: "Neha Gupta", amount: 8500, dueDate: "Jan 20, 2024", status: "upcoming" },
  { id: "6", type: "supplier", name: "Metro Supplies", amount: 28000, dueDate: "Jan 22, 2024", status: "upcoming" },
  { id: "7", type: "supplier", name: "Fresh Foods Ltd", amount: 62000, dueDate: "Jan 25, 2024", status: "upcoming" },
];

export default function Reminders() {
  const { toast } = useToast();
  const [reminders, setReminders] = useState(initialReminders);

  const overdueReminders = reminders.filter((r) => r.status === "overdue");
  const dueTodayReminders = reminders.filter((r) => r.status === "due_today");
  const upcomingReminders = reminders.filter((r) => r.status === "upcoming");

  const customerReminders = reminders.filter((r) => r.type === "customer");
  const supplierReminders = reminders.filter((r) => r.type === "supplier");

  const handleMarkPaid = (reminder: Reminder) => {
    setReminders((prev) => prev.filter((r) => r.id !== reminder.id));
    toast({
      title: "Marked as Paid",
      description: `${reminder.name}'s ${reminder.type === "customer" ? "collection" : "payment"} of ₹${reminder.amount.toLocaleString()} marked as complete.`,
    });
  };

  const handleSnooze = (reminder: Reminder) => {
    toast({
      title: "Snoozed",
      description: `Reminder for ${reminder.name} snoozed for 3 days.`,
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Reminders</h1>
        <p className="text-muted-foreground">Track pending collections and payments.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-md bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/50">
          <div className="flex items-center justify-between">
            <span className="text-sm text-red-700 dark:text-red-400">Overdue</span>
            <Badge variant="destructive">{overdueReminders.length}</Badge>
          </div>
          <p className="text-2xl font-semibold mt-1 text-red-700 dark:text-red-400 tabular-nums">
            ₹{overdueReminders.reduce((sum, r) => sum + r.amount, 0).toLocaleString()}
          </p>
        </div>
        <div className="p-4 rounded-md bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900/50">
          <div className="flex items-center justify-between">
            <span className="text-sm text-amber-700 dark:text-amber-400">Due Today</span>
            <Badge variant="secondary" className="bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">{dueTodayReminders.length}</Badge>
          </div>
          <p className="text-2xl font-semibold mt-1 text-amber-700 dark:text-amber-400 tabular-nums">
            ₹{dueTodayReminders.reduce((sum, r) => sum + r.amount, 0).toLocaleString()}
          </p>
        </div>
        <div className="p-4 rounded-md bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900/50">
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-700 dark:text-blue-400">Upcoming</span>
            <Badge variant="secondary" className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">{upcomingReminders.length}</Badge>
          </div>
          <p className="text-2xl font-semibold mt-1 text-blue-700 dark:text-blue-400 tabular-nums">
            ₹{upcomingReminders.reduce((sum, r) => sum + r.amount, 0).toLocaleString()}
          </p>
        </div>
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All ({reminders.length})</TabsTrigger>
          <TabsTrigger value="collections">
            Collections ({customerReminders.length})
          </TabsTrigger>
          <TabsTrigger value="payments">
            Payments ({supplierReminders.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <div className="space-y-6">
            {overdueReminders.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-red-600 dark:text-red-400 mb-3">Overdue</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {overdueReminders.map((reminder) => (
                    <ReminderCard
                      key={reminder.id}
                      reminder={reminder}
                      onMarkPaid={handleMarkPaid}
                      onSnooze={handleSnooze}
                    />
                  ))}
                </div>
              </div>
            )}

            {dueTodayReminders.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-amber-600 dark:text-amber-400 mb-3">Due Today</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {dueTodayReminders.map((reminder) => (
                    <ReminderCard
                      key={reminder.id}
                      reminder={reminder}
                      onMarkPaid={handleMarkPaid}
                      onSnooze={handleSnooze}
                    />
                  ))}
                </div>
              </div>
            )}

            {upcomingReminders.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-3">Upcoming</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {upcomingReminders.map((reminder) => (
                    <ReminderCard
                      key={reminder.id}
                      reminder={reminder}
                      onMarkPaid={handleMarkPaid}
                      onSnooze={handleSnooze}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="collections" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {customerReminders.map((reminder) => (
              <ReminderCard
                key={reminder.id}
                reminder={reminder}
                onMarkPaid={handleMarkPaid}
                onSnooze={handleSnooze}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="payments" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {supplierReminders.map((reminder) => (
              <ReminderCard
                key={reminder.id}
                reminder={reminder}
                onMarkPaid={handleMarkPaid}
                onSnooze={handleSnooze}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
