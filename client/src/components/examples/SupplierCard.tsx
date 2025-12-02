import SupplierCard, { type Supplier } from "../SupplierCard";

const mockSuppliers: Supplier[] = [
  { id: "1", name: "ABC Distributors", phone: "9876543210", company: "ABC Trading Co.", pendingAmount: 45000, lastPayment: "1 week ago", dueDate: "2024-01-15" },
  { id: "2", name: "XYZ Wholesalers", phone: "9123456789", company: "XYZ Pvt Ltd", pendingAmount: 0, lastPayment: "2 days ago" },
  { id: "3", name: "Metro Supplies", phone: "9988776655", pendingAmount: 28000, dueDate: "2024-02-01" },
];

export default function SupplierCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {mockSuppliers.map((supplier) => (
        <SupplierCard
          key={supplier.id}
          supplier={supplier}
          onViewLedger={(s) => console.log("View ledger for", s.name)}
          onMakePayment={(s) => console.log("Make payment to", s.name)}
        />
      ))}
    </div>
  );
}
