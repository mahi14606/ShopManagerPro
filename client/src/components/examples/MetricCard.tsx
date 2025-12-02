import MetricCard from "../MetricCard";
import { IndianRupee, AlertTriangle, CreditCard, Package } from "lucide-react";

export default function MetricCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <MetricCard
        title="Today's Sales"
        value="₹24,500"
        icon={<IndianRupee className="h-5 w-5" />}
        trend={{ value: 12.5, isPositive: true }}
        subtitle="32 transactions"
      />
      <MetricCard
        title="Pending Payments"
        value="₹18,200"
        icon={<CreditCard className="h-5 w-5" />}
        trend={{ value: -5.2, isPositive: false }}
        subtitle="8 customers"
      />
      <MetricCard
        title="Low Stock Items"
        value="12"
        icon={<AlertTriangle className="h-5 w-5" />}
        subtitle="Action required"
      />
      <MetricCard
        title="Total Inventory"
        value="1,245"
        icon={<Package className="h-5 w-5" />}
        trend={{ value: 3.1, isPositive: true }}
        subtitle="Products in stock"
      />
    </div>
  );
}
