import CustomerCard, { type Customer } from "../CustomerCard";

const mockCustomers: Customer[] = [
  { id: "1", name: "Rahul Sharma", phone: "9876543210", email: "rahul@email.com", creditLimit: 50000, currentBalance: 12500, lastTransaction: "2 days ago" },
  { id: "2", name: "Priya Enterprises", phone: "9123456789", creditLimit: 100000, currentBalance: 115000, lastTransaction: "1 week ago" },
  { id: "3", name: "Amit Kumar", phone: "9988776655", email: "amit.k@gmail.com", creditLimit: 25000, currentBalance: 0, lastTransaction: "Today" },
];

export default function CustomerCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {mockCustomers.map((customer) => (
        <CustomerCard
          key={customer.id}
          customer={customer}
          onViewLedger={(c) => console.log("View ledger for", c.name)}
          onRecordPayment={(c) => console.log("Record payment for", c.name)}
        />
      ))}
    </div>
  );
}
