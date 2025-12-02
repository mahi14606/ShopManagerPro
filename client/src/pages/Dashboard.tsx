import { useState } from "react";
import MetricCard from "@/components/MetricCard";
import QuickActionCard from "@/components/QuickActionCard";
import RecentActivity, { type ActivityItem } from "@/components/RecentActivity";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IndianRupee, AlertTriangle, CreditCard, Package, ShoppingCart, Receipt, Users, Truck, Bell } from "lucide-react";
import { useLocation } from "wouter";

// todo: remove mock functionality
const mockActivities: ActivityItem[] = [
  { id: "1", type: "sale", description: "Sale to Rahul Sharma - 5 items", amount: 2450, timestamp: "2 min ago" },
  { id: "2", type: "payment_received", description: "Payment from Priya Enterprises", amount: 15000, timestamp: "15 min ago" },
  { id: "3", type: "stock", description: "Added 50 units of Rice Premium", timestamp: "1 hour ago" },
  { id: "4", type: "payment_made", description: "Paid to ABC Distributors", amount: 25000, timestamp: "2 hours ago" },
  { id: "5", type: "sale", description: "Sale to Walk-in Customer - 2 items", amount: 890, timestamp: "3 hours ago" },
];

export default function Dashboard() {
  const [, setLocation] = useLocation();

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's your shop overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Today's Sales"
          value="₹24,500"
          icon={<IndianRupee className="h-5 w-5" />}
          trend={{ value: 12.5, isPositive: true }}
          subtitle="32 transactions"
        />
        <MetricCard
          title="Pending Collections"
          value="₹1,82,000"
          icon={<CreditCard className="h-5 w-5" />}
          trend={{ value: -5.2, isPositive: false }}
          subtitle="18 customers"
        />
        <MetricCard
          title="Low Stock Items"
          value="12"
          icon={<AlertTriangle className="h-5 w-5" />}
          subtitle="Action required"
        />
        <MetricCard
          title="Total Products"
          value="1,245"
          icon={<Package className="h-5 w-5" />}
          trend={{ value: 3.1, isPositive: true }}
          subtitle="In inventory"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <QuickActionCard
                  title="New Sale"
                  icon={<ShoppingCart className="h-6 w-6" />}
                  onClick={() => setLocation("/pos")}
                  variant="primary"
                />
                <QuickActionCard
                  title="Add Stock"
                  icon={<Package className="h-6 w-6" />}
                  onClick={() => setLocation("/inventory")}
                />
                <QuickActionCard
                  title="View Reports"
                  icon={<Receipt className="h-6 w-6" />}
                  onClick={() => setLocation("/reports")}
                />
                <QuickActionCard
                  title="Customers"
                  icon={<Users className="h-6 w-6" />}
                  onClick={() => setLocation("/customers")}
                />
                <QuickActionCard
                  title="Suppliers"
                  icon={<Truck className="h-6 w-6" />}
                  onClick={() => setLocation("/suppliers")}
                />
                <QuickActionCard
                  title="Reminders"
                  icon={<Bell className="h-6 w-6" />}
                  onClick={() => setLocation("/reminders")}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <RecentActivity activities={mockActivities} />
        </div>
      </div>
    </div>
  );
}
