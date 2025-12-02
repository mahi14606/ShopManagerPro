import RecentActivity, { type ActivityItem } from "../RecentActivity";

const mockActivities: ActivityItem[] = [
  { id: "1", type: "sale", description: "Sale to Rahul Sharma - 5 items", amount: 2450, timestamp: "2 min ago" },
  { id: "2", type: "payment_received", description: "Payment from Priya Enterprises", amount: 15000, timestamp: "15 min ago" },
  { id: "3", type: "stock", description: "Added 50 units of Rice Premium", timestamp: "1 hour ago" },
  { id: "4", type: "payment_made", description: "Paid to ABC Distributors", amount: 25000, timestamp: "2 hours ago" },
  { id: "5", type: "sale", description: "Sale to Walk-in Customer - 2 items", amount: 890, timestamp: "3 hours ago" },
  { id: "6", type: "stock", description: "Added 100 units of Sugar", timestamp: "4 hours ago" },
];

export default function RecentActivityExample() {
  return <RecentActivity activities={mockActivities} />;
}
