import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CustomerCard, { type Customer } from "@/components/CustomerCard";
import LedgerTable, { type LedgerEntry } from "@/components/LedgerTable";
import AddCustomerDialog from "@/components/AddCustomerDialog";
import RecordPaymentDialog from "@/components/RecordPaymentDialog";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Search, UserPlus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// todo: remove mock functionality
const initialCustomers: Customer[] = [
  { id: "1", name: "Rahul Sharma", phone: "9876543210", email: "rahul@email.com", creditLimit: 50000, currentBalance: 12500, lastTransaction: "2 days ago" },
  { id: "2", name: "Priya Enterprises", phone: "9123456789", creditLimit: 100000, currentBalance: 115000, lastTransaction: "1 week ago" },
  { id: "3", name: "Amit Kumar", phone: "9988776655", email: "amit.k@gmail.com", creditLimit: 25000, currentBalance: 0, lastTransaction: "Today" },
  { id: "4", name: "Sanjay Traders", phone: "9876512345", creditLimit: 75000, currentBalance: 45000, lastTransaction: "3 days ago" },
  { id: "5", name: "Neha Gupta", phone: "9123498765", email: "neha@shop.com", creditLimit: 30000, currentBalance: 8500, lastTransaction: "5 days ago" },
];

const mockLedgerEntries: LedgerEntry[] = [
  { id: "1", date: "Jan 01, 2024", description: "Opening Balance", type: "debit", amount: 5000, balance: 5000 },
  { id: "2", date: "Jan 05, 2024", description: "Invoice #INV-001 - Purchase", type: "debit", amount: 8500, balance: 13500 },
  { id: "3", date: "Jan 10, 2024", description: "Payment Received - Cash", type: "credit", amount: 5000, balance: 8500 },
  { id: "4", date: "Jan 12, 2024", description: "Invoice #INV-002 - Purchase", type: "debit", amount: 4000, balance: 12500 },
];

export default function Customers() {
  const { toast } = useToast();
  const [customers, setCustomers] = useState(initialCustomers);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [showRecordPayment, setShowRecordPayment] = useState(false);
  const [showLedger, setShowLedger] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const filteredCustomers = customers.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.phone.includes(searchTerm)
  );

  const customersWithBalance = filteredCustomers.filter((c) => c.currentBalance > 0);
  const customersWithoutBalance = filteredCustomers.filter((c) => c.currentBalance === 0);

  const handleAddCustomer = (customer: Omit<Customer, "id" | "currentBalance">) => {
    const newCustomer: Customer = {
      ...customer,
      id: Date.now().toString(),
      currentBalance: 0,
    };
    setCustomers((prev) => [...prev, newCustomer]);
    toast({
      title: "Customer Added",
      description: `${customer.name} has been added.`,
    });
  };

  const handleRecordPayment = (payment: { customerId: string; amount: number }) => {
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === payment.customerId
          ? { ...c, currentBalance: Math.max(0, c.currentBalance - payment.amount) }
          : c
      )
    );
    toast({
      title: "Payment Recorded",
      description: `₹${payment.amount.toLocaleString()} payment recorded successfully.`,
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold">Customers</h1>
          <p className="text-muted-foreground">Manage your customers and their credit accounts.</p>
        </div>
        <Button onClick={() => setShowAddCustomer(true)} data-testid="btn-add-customer">
          <UserPlus className="h-4 w-4 mr-2" />
          Add Customer
        </Button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by name or phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-9"
          data-testid="input-search-customers"
        />
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All ({filteredCustomers.length})</TabsTrigger>
          <TabsTrigger value="outstanding">With Balance ({customersWithBalance.length})</TabsTrigger>
          <TabsTrigger value="clear">Cleared ({customersWithoutBalance.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCustomers.map((customer) => (
              <CustomerCard
                key={customer.id}
                customer={customer}
                onViewLedger={(c) => {
                  setSelectedCustomer(c);
                  setShowLedger(true);
                }}
                onRecordPayment={(c) => {
                  setSelectedCustomer(c);
                  setShowRecordPayment(true);
                }}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="outstanding" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {customersWithBalance.map((customer) => (
              <CustomerCard
                key={customer.id}
                customer={customer}
                onViewLedger={(c) => {
                  setSelectedCustomer(c);
                  setShowLedger(true);
                }}
                onRecordPayment={(c) => {
                  setSelectedCustomer(c);
                  setShowRecordPayment(true);
                }}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="clear" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {customersWithoutBalance.map((customer) => (
              <CustomerCard
                key={customer.id}
                customer={customer}
                onViewLedger={(c) => {
                  setSelectedCustomer(c);
                  setShowLedger(true);
                }}
                onRecordPayment={(c) => {
                  setSelectedCustomer(c);
                  setShowRecordPayment(true);
                }}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <AddCustomerDialog
        open={showAddCustomer}
        onOpenChange={setShowAddCustomer}
        onSave={handleAddCustomer}
      />

      <RecordPaymentDialog
        open={showRecordPayment}
        onOpenChange={setShowRecordPayment}
        customer={selectedCustomer}
        onSave={handleRecordPayment}
      />

      <Dialog open={showLedger} onOpenChange={setShowLedger}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Account Ledger</DialogTitle>
          </DialogHeader>
          {selectedCustomer && (
            <LedgerTable
              entityName={selectedCustomer.name}
              entries={mockLedgerEntries}
              currentBalance={selectedCustomer.currentBalance}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
