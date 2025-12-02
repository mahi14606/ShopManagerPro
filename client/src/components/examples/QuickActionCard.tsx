import QuickActionCard from "../QuickActionCard";
import { ShoppingCart, Package, Receipt, Users, Truck, Bell } from "lucide-react";

export default function QuickActionCardExample() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      <QuickActionCard
        title="New Sale"
        icon={<ShoppingCart className="h-6 w-6" />}
        onClick={() => console.log("New Sale clicked")}
        variant="primary"
      />
      <QuickActionCard
        title="Add Stock"
        icon={<Package className="h-6 w-6" />}
        onClick={() => console.log("Add Stock clicked")}
      />
      <QuickActionCard
        title="View Reports"
        icon={<Receipt className="h-6 w-6" />}
        onClick={() => console.log("View Reports clicked")}
      />
      <QuickActionCard
        title="Customers"
        icon={<Users className="h-6 w-6" />}
        onClick={() => console.log("Customers clicked")}
      />
      <QuickActionCard
        title="Suppliers"
        icon={<Truck className="h-6 w-6" />}
        onClick={() => console.log("Suppliers clicked")}
      />
      <QuickActionCard
        title="Reminders"
        icon={<Bell className="h-6 w-6" />}
        onClick={() => console.log("Reminders clicked")}
      />
    </div>
  );
}
