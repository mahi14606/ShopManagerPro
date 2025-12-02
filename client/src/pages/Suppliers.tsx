import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import SupplierCard, { type Supplier } from "@/components/SupplierCard";
import LedgerTable from "@/components/LedgerTable";
import { Search, UserPlus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { suppliersAPI, paymentsAPI } from "@/lib/api";

export default function Suppliers() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddSupplier, setShowAddSupplier] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [showLedger, setShowLedger] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
  const [paymentAmount, setPaymentAmount] = useState("");
  const [formData, setFormData] = useState({ name: "", phone: "", company: "" });

  const { data: suppliers = [] } = useQuery({
    queryKey: ["/api/suppliers"],
    queryFn: () => suppliersAPI.list(),
  });

  const { data: ledgerEntries = [] } = useQuery({
    queryKey: ["/api/suppliers", selectedSupplier?.id, "ledger"],
    queryFn: () => selectedSupplier ? suppliersAPI.getLedger(selectedSupplier.id) : Promise.resolve([]),
    enabled: !!selectedSupplier,
  });

  const createSupplierMutation = useMutation({
    mutationFn: (data: any) => suppliersAPI.create(data),
    onSuccess: () => {
      toast({ title: "Supplier Added", description: "Supplier created successfully." });
      queryClient.invalidateQueries({ queryKey: ["/api/suppliers"] });
      setShowAddSupplier(false);
      setFormData({ name: "", phone: "", company: "" });
    },
  });

  const makePaymentMutation = useMutation({
    mutationFn: () => paymentsAPI.create({
      entityType: "supplier",
      entityId: selectedSupplier!.id,
      amount: paymentAmount,
      method: "bank_transfer",
      paymentDate: new Date().toISOString().split("T")[0]
    }),
    onSuccess: () => {
      toast({ title: "Payment Recorded", description: "Payment updated successfully." });
      queryClient.invalidateQueries({ queryKey: ["/api/suppliers"] });
      setShowPayment(false);
      setPaymentAmount("");
    },
  });

  const filteredSuppliers = suppliers.filter((s: any) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.phone.includes(searchTerm)
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold">Suppliers</h1>
          <p className="text-muted-foreground">Manage your suppliers and payment records.</p>
        </div>
        <Button onClick={() => setShowAddSupplier(true)} data-testid="btn-add-supplier">
          <UserPlus className="h-4 w-4 mr-2" />
          Add Supplier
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSuppliers.map((supplier: Supplier) => (
          <SupplierCard
            key={supplier.id}
            supplier={supplier}
            onViewLedger={(s) => {
              setSelectedSupplier(s);
              setShowLedger(true);
            }}
            onMakePayment={(s) => {
              setSelectedSupplier(s);
              setShowPayment(true);
            }}
          />
        ))}
      </div>

      <Dialog open={showAddSupplier} onOpenChange={setShowAddSupplier}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Supplier</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="supplierName">Supplier Name</Label>
              <Input
                id="supplierName"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter supplier name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="supplierPhone">Phone Number</Label>
              <Input
                id="supplierPhone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="9876543210"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="supplierCompany">Company (Optional)</Label>
              <Input
                id="supplierCompany"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="Company name"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddSupplier(false)}>Cancel</Button>
            <Button onClick={() => createSupplierMutation.mutate(formData)} disabled={!formData.name || !formData.phone}>
              Save Supplier
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showPayment} onOpenChange={setShowPayment}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Make Payment</DialogTitle>
          </DialogHeader>
          {selectedSupplier && (
            <div className="space-y-4 py-4">
              <div className="p-3 rounded-md bg-muted/50">
                <p className="text-sm text-muted-foreground">Supplier</p>
                <p className="font-medium">{selectedSupplier.name}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Pending: <span className="text-orange-600 dark:text-orange-400 font-medium">₹{selectedSupplier.pendingAmount}</span>
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="paymentAmount">Amount (₹)</Label>
                <Input
                  id="paymentAmount"
                  type="number"
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  placeholder="0.00"
                  max={selectedSupplier.pendingAmount}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPayment(false)}>Cancel</Button>
            <Button onClick={() => makePaymentMutation.mutate()} disabled={!paymentAmount}>
              Record Payment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showLedger} onOpenChange={setShowLedger}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Supplier Ledger</DialogTitle>
          </DialogHeader>
          {selectedSupplier && (
            <LedgerTable
              entityName={selectedSupplier.name}
              entries={ledgerEntries.map((e: any) => ({
                id: e.id,
                date: new Date(e.createdAt).toLocaleDateString(),
                description: e.description,
                type: e.type === "debit" ? "debit" : "credit",
                amount: parseFloat(e.amount),
                balance: parseFloat(e.balance)
              }))}
              currentBalance={selectedSupplier.pendingAmount as any}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
