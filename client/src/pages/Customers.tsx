import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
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
import { customersAPI, paymentsAPI } from "@/lib/api";

export default function Customers() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [showRecordPayment, setShowRecordPayment] = useState(false);
  const [showLedger, setShowLedger] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const { data: customers = [] } = useQuery({
    queryKey: ["/api/customers"],
    queryFn: () => customersAPI.list(),
  });

  const { data: ledgerEntries = [] } = useQuery({
    queryKey: ["/api/customers", selectedCustomer?.id, "ledger"],
    queryFn: () => selectedCustomer ? customersAPI.getLedger(selectedCustomer.id) : Promise.resolve([]),
    enabled: !!selectedCustomer,
  });

  const createCustomerMutation = useMutation({
    mutationFn: (data: any) => customersAPI.create(data),
    onSuccess: () => {
      toast({ title: "Customer Added", description: "Customer created successfully." });
      queryClient.invalidateQueries({ queryKey: ["/api/customers"] });
      setShowAddCustomer(false);
    },
  });

  const recordPaymentMutation = useMutation({
    mutationFn: (data: any) => paymentsAPI.create(data),
    onSuccess: () => {
      toast({ title: "Payment Recorded", description: "Payment updated successfully." });
      queryClient.invalidateQueries({ queryKey: ["/api/customers"] });
      setShowRecordPayment(false);
    },
  });

  const filteredCustomers = customers.filter((c: any) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.phone.includes(searchTerm)
  );

  const customersWithBalance = filteredCustomers.filter((c: any) => c.currentBalance > 0);
  const customersWithoutBalance = filteredCustomers.filter((c: any) => c.currentBalance === 0);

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
        />
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All ({filteredCustomers.length})</TabsTrigger>
          <TabsTrigger value="outstanding">Outstanding ({customersWithBalance.length})</TabsTrigger>
          <TabsTrigger value="cleared">Cleared ({customersWithoutBalance.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCustomers.map((customer: Customer) => (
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
            {customersWithBalance.map((customer: any) => (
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

        <TabsContent value="cleared" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {customersWithoutBalance.map((customer: any) => (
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
        onSave={(data) => createCustomerMutation.mutate(data)}
      />

      <RecordPaymentDialog
        open={showRecordPayment}
        onOpenChange={setShowRecordPayment}
        customer={selectedCustomer}
        onSave={(payment) => recordPaymentMutation.mutate({
          entityType: "customer",
          entityId: selectedCustomer!.id,
          amount: payment.amount,
          method: payment.method,
          paymentDate: payment.date,
          notes: payment.notes
        })}
      />

      <Dialog open={showLedger} onOpenChange={setShowLedger}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Account Ledger</DialogTitle>
          </DialogHeader>
          {selectedCustomer && (
            <LedgerTable
              entityName={selectedCustomer.name}
              entries={ledgerEntries.map((e: any) => ({
                id: e.id,
                date: new Date(e.createdAt).toLocaleDateString(),
                description: e.description,
                type: e.type === "debit" ? "debit" : "credit",
                amount: parseFloat(e.amount),
                balance: parseFloat(e.balance)
              }))}
              currentBalance={selectedCustomer.currentBalance as any}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
