import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import ReminderCard, { type Reminder } from "@/components/ReminderCard";
import { useToast } from "@/hooks/use-toast";
import { remindersAPI } from "@/lib/api";

export default function Reminders() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: reminders = [] } = useQuery({
    queryKey: ["/api/reminders"],
    queryFn: () => remindersAPI.list(),
  });

  const updateReminderMutation = useMutation({
    mutationFn: (data: any) => remindersAPI.update(data.id, data),
    onSuccess: () => {
      toast({ title: "Reminder Updated", description: "Reminder status updated successfully." });
      queryClient.invalidateQueries({ queryKey: ["/api/reminders"] });
    },
  });

  const overdueReminders = reminders.filter((r: any) => {
    const dueDate = new Date(r.dueDate);
    return dueDate < new Date() && r.status !== "completed";
  });

  const dueTodayReminders = reminders.filter((r: any) => {
    const dueDate = new Date(r.dueDate);
    const today = new Date();
    return dueDate.toDateString() === today.toDateString() && r.status !== "completed";
  });

  const upcomingReminders = reminders.filter((r: any) => {
    const dueDate = new Date(r.dueDate);
    return dueDate > new Date() && r.status !== "completed";
  });

  const customerReminders = reminders.filter((r: any) => r.entityType === "customer");
  const supplierReminders = reminders.filter((r: any) => r.entityType === "supplier");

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
            ₹{overdueReminders.reduce((sum: number, r: any) => sum + parseFloat(r.amount), 0).toLocaleString()}
          </p>
        </div>
        <div className="p-4 rounded-md bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900/50">
          <div className="flex items-center justify-between">
            <span className="text-sm text-amber-700 dark:text-amber-400">Due Today</span>
            <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">{dueTodayReminders.length}</Badge>
          </div>
          <p className="text-2xl font-semibold mt-1 text-amber-700 dark:text-amber-400 tabular-nums">
            ₹{dueTodayReminders.reduce((sum: number, r: any) => sum + parseFloat(r.amount), 0).toLocaleString()}
          </p>
        </div>
        <div className="p-4 rounded-md bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900/50">
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-700 dark:text-blue-400">Upcoming</span>
            <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">{upcomingReminders.length}</Badge>
          </div>
          <p className="text-2xl font-semibold mt-1 text-blue-700 dark:text-blue-400 tabular-nums">
            ₹{upcomingReminders.reduce((sum: number, r: any) => sum + parseFloat(r.amount), 0).toLocaleString()}
          </p>
        </div>
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All ({reminders.length})</TabsTrigger>
          <TabsTrigger value="collections">Collections ({customerReminders.length})</TabsTrigger>
          <TabsTrigger value="payments">Payments ({supplierReminders.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <div className="space-y-6">
            {overdueReminders.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-red-600 dark:text-red-400 mb-3">Overdue</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {overdueReminders.map((reminder: any) => (
                    <ReminderCard
                      key={reminder.id}
                      reminder={reminder as Reminder}
                      onMarkPaid={() => updateReminderMutation.mutate({ id: reminder.id, status: "completed" })}
                      onSnooze={() => toast({ title: "Snoozed", description: "Reminder snoozed for 3 days." })}
                    />
                  ))}
                </div>
              </div>
            )}

            {dueTodayReminders.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-amber-600 dark:text-amber-400 mb-3">Due Today</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {dueTodayReminders.map((reminder: any) => (
                    <ReminderCard
                      key={reminder.id}
                      reminder={reminder as Reminder}
                      onMarkPaid={() => updateReminderMutation.mutate({ id: reminder.id, status: "completed" })}
                      onSnooze={() => toast({ title: "Snoozed", description: "Reminder snoozed for 3 days." })}
                    />
                  ))}
                </div>
              </div>
            )}

            {upcomingReminders.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-3">Upcoming</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {upcomingReminders.map((reminder: any) => (
                    <ReminderCard
                      key={reminder.id}
                      reminder={reminder as Reminder}
                      onMarkPaid={() => updateReminderMutation.mutate({ id: reminder.id, status: "completed" })}
                      onSnooze={() => toast({ title: "Snoozed", description: "Reminder snoozed for 3 days." })}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="collections" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {customerReminders.map((reminder: any) => (
              <ReminderCard
                key={reminder.id}
                reminder={reminder as Reminder}
                onMarkPaid={() => updateReminderMutation.mutate({ id: reminder.id, status: "completed" })}
                onSnooze={() => toast({ title: "Snoozed", description: "Reminder snoozed for 3 days." })}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="payments" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {supplierReminders.map((reminder: any) => (
              <ReminderCard
                key={reminder.id}
                reminder={reminder as Reminder}
                onMarkPaid={() => updateReminderMutation.mutate({ id: reminder.id, status: "completed" })}
                onSnooze={() => toast({ title: "Snoozed", description: "Reminder snoozed for 3 days." })}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
