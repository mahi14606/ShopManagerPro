import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import SupplierCard, { type Supplier } from "@/components/SupplierCard";
import LedgerTable, { type LedgerEntry } from "@/components/LedgerTable";
import { Search, UserPlus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// todo: remove mock functionality
const initialSuppliers: Supplier[] = [
  { id: "1", name: "ABC Distributors", phone: "9876543210", company: "ABC Trading Co.", pendingAmount: 45000, lastPayment: "1 week ago", dueDate: "2024-01-15" },
  { id: "2", name: "XYZ Wholesalers", phone: "9123456789", company: "XYZ Pvt Ltd", pendingAmount: 0, lastPayment: "2 days ago" },
  { id: "3", name: "Metro Supplies", phone: "9988776655", pendingAmount: 28000, dueDate: "2024-02-01" },
  { id: "4", name: "Fresh Foods Ltd", phone: "9876598765", company: "Fresh Foods Pvt Ltd", pendingAmount: 62000, dueDate: "2024-01-20" },
];

const mockLedgerEntries: LedgerEntry[] = [
  { id: "1", date: "Jan 01, 2024", description: "Invoice #SUP-001 - Stock Purchase", type: "debit", amount: 50000, balance: 50000 },
  { id: "2", date: "Jan 05, 2024", description: "Payment Made - Bank Transfer", type: "credit", amount: 25000, balance: 25000 },
  { id: "3", date: "Jan 10, 2024", description: "Invoice #SUP-002 - Stock Purchase", type: "debit", amount: 35000, balance: 60000 },
  { id: "4", date: "Jan 15, 2024", description: "Payment Made - UPI", type: "credit", amount: 15000, balance: 45000 },
];

export default function Suppliers() {
  const { toast } = useToast();
  const [suppliers, setSuppliers] = useState(initialSuppliers);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddSupplier, setShowAddSupplier] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [showLedger, setShowLedger] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
  const [paymentAmount, setPaymentAmount] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    company: "",
  });

  const filteredSuppliers = suppliers.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.phone.includes(searchTerm) ||
    (s.company && s.company.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleAddSupplier = () => {
    const newSupplier: Supplier = {
      id: Date.now().toString(),
      name: formData.name,
      phone: formData.phone,
      company: formData.company || undefined,
      pendingAmount: 0,
    };
    setSuppliers((prev) => [...prev, newSupplier]);
    setFormData({ name: "", phone: "", company: "" });
    setShowAddSupplier(false);
    toast({
      title: "Supplier Added",
      description: `${formData.name} has been added.`,
    });
  };

  const handleMakePayment = () => {
    if (!selectedSupplier || !paymentAmount) return;
    const amount = parseFloat(paymentAmount);
    setSuppliers((prev) =>
      prev.map((s) =>
        s.id === selectedSupplier.id
          ? { ...s, pendingAmount: Math.max(0, s.pendingAmount - amount), lastPayment: "Just now" }
          : s
      )
    );
    setPaymentAmount("");
    setShowPayment(false);
    toast({
      title: "Payment Recorded",
      description: `₹${amount.toLocaleString()} paid to ${selectedSupplier.name}.`,
    });
  };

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
          placeholder="Search by name, phone, or company..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-9"
          data-testid="input-search-suppliers"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSuppliers.map((supplier) => (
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
            <Button onClick={handleAddSupplier} disabled={!formData.name || !formData.phone}>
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
                  Pending: <span className="text-orange-600 dark:text-orange-400 font-medium">₹{selectedSupplier.pendingAmount.toLocaleString()}</span>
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
            <Button onClick={handleMakePayment} disabled={!paymentAmount}>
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
              entries={mockLedgerEntries}
              currentBalance={selectedSupplier.pendingAmount}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
