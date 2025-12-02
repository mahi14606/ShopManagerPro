import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import MetricCard from "@/components/MetricCard";
import QuickActionCard from "@/components/QuickActionCard";
import RecentActivity, { type ActivityItem } from "@/components/RecentActivity";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IndianRupee, AlertTriangle, CreditCard, Package, ShoppingCart, Receipt, Users, Truck, Bell } from "lucide-react";
import { useLocation } from "wouter";
import { salesAPI, productsAPI, customersAPI, suppliersAPI } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const [, setLocation] = useLocation();

  const { data: salesData = [] } = useQuery({
    queryKey: ["/api/sales"],
    queryFn: () => salesAPI.list(),
  });

  const { data: productsData = [] } = useQuery({
    queryKey: ["/api/products"],
    queryFn: () => productsAPI.list(),
  });

  const { data: customersData = [] } = useQuery({
    queryKey: ["/api/customers"],
    queryFn: () => customersAPI.list(),
  });

  const { data: suppliersData = [] } = useQuery({
    queryKey: ["/api/suppliers"],
    queryFn: () => suppliersAPI.list(),
  });

  // Calculate metrics from real data
  const todaySales = salesData
    .filter((s: any) => new Date(s.createdAt).toDateString() === new Date().toDateString())
    .reduce((sum: number, s: any) => sum + parseFloat(s.grandTotal), 0);

  const todayTransactions = salesData.filter(
    (s: any) => new Date(s.createdAt).toDateString() === new Date().toDateString()
  ).length;

  const pendingCollections = customersData.reduce((sum: number, c: any) => sum + parseFloat(c.currentBalance), 0);

  const lowStockItems = productsData.filter((p: any) => parseInt(p.stock) <= 10).length;

  const activities: ActivityItem[] = salesData.slice(0, 5).map((s: any) => ({
    id: s.id,
    type: "sale",
    description: `Sale ${s.billNumber}`,
    amount: parseFloat(s.grandTotal),
    timestamp: new Date(s.createdAt).toLocaleTimeString(),
  }));

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's your shop overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Today's Sales"
          value={`₹${todaySales.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
          icon={<IndianRupee className="h-5 w-5" />}
          subtitle={`${todayTransactions} transactions`}
        />
        <MetricCard
          title="Pending Collections"
          value={`₹${pendingCollections.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
          icon={<CreditCard className="h-5 w-5" />}
          subtitle={`${customersData.length} customers`}
        />
        <MetricCard
          title="Low Stock Items"
          value={lowStockItems.toString()}
          icon={<AlertTriangle className="h-5 w-5" />}
          subtitle="Action required"
        />
        <MetricCard
          title="Total Products"
          value={productsData.length.toString()}
          icon={<Package className="h-5 w-5" />}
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
                  index={0}
                />
                <QuickActionCard
                  title="Add Stock"
                  icon={<Package className="h-6 w-6" />}
                  onClick={() => setLocation("/inventory")}
                  index={1}
                />
                <QuickActionCard
                  title="View Reports"
                  icon={<Receipt className="h-6 w-6" />}
                  onClick={() => setLocation("/reports")}
                  index={2}
                />
                <QuickActionCard
                  title="Customers"
                  icon={<Users className="h-6 w-6" />}
                  onClick={() => setLocation("/customers")}
                  index={3}
                />
                <QuickActionCard
                  title="Suppliers"
                  icon={<Truck className="h-6 w-6" />}
                  onClick={() => setLocation("/suppliers")}
                  index={4}
                />
                <QuickActionCard
                  title="Reminders"
                  icon={<Bell className="h-6 w-6" />}
                  onClick={() => setLocation("/reminders")}
                  index={5}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <RecentActivity activities={activities} />
        </div>
      </div>
    </div>
  );
}
