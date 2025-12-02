import ReminderCard, { type Reminder } from "../ReminderCard";

const mockReminders: Reminder[] = [
  { id: "1", type: "customer", name: "Rahul Sharma", amount: 12500, dueDate: "Jan 10, 2024", daysOverdue: 5, status: "overdue" },
  { id: "2", type: "supplier", name: "ABC Distributors", amount: 45000, dueDate: "Jan 15, 2024", status: "due_today" },
  { id: "3", type: "customer", name: "Priya Enterprises", amount: 8000, dueDate: "Jan 20, 2024", status: "upcoming" },
];

export default function ReminderCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {mockReminders.map((reminder) => (
        <ReminderCard
          key={reminder.id}
          reminder={reminder}
          onMarkPaid={(r) => console.log("Marked paid:", r.name)}
          onSnooze={(r) => console.log("Snoozed:", r.name)}
        />
      ))}
    </div>
  );
}
