import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import type { Customer } from "./CustomerCard";

interface RecordPaymentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  customer: Customer | null;
  onSave: (payment: {
    customerId: string;
    amount: number;
    method: string;
    date: string;
    notes?: string;
  }) => void;
}

const paymentMethods = ["Cash", "UPI", "Bank Transfer", "Cheque"];

export default function RecordPaymentDialog({ open, onOpenChange, customer, onSave }: RecordPaymentDialogProps) {
  const [formData, setFormData] = useState({
    amount: "",
    method: "",
    date: new Date().toISOString().split("T")[0],
    notes: "",
  });

  const handleSave = () => {
    if (!customer) return;
    onSave({
      customerId: customer.id,
      amount: parseFloat(formData.amount) || 0,
      method: formData.method,
      date: formData.date,
      notes: formData.notes || undefined,
    });
    setFormData({ amount: "", method: "", date: new Date().toISOString().split("T")[0], notes: "" });
    onOpenChange(false);
  };

  const isValid = formData.amount && formData.method;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Record Payment</DialogTitle>
        </DialogHeader>
        {customer && (
          <div className="space-y-4 py-4">
            <div className="p-3 rounded-md bg-muted/50">
              <p className="text-sm text-muted-foreground">Customer</p>
              <p className="font-medium">{customer.name}</p>
              <p className="text-sm text-muted-foreground mt-1">
                Outstanding: <span className="text-red-600 dark:text-red-400 font-medium">₹{customer.currentBalance.toLocaleString()}</span>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="amount">Amount (₹)</Label>
                <Input
                  id="amount"
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  placeholder="0.00"
                  max={customer.currentBalance}
                  data-testid="input-payment-amount"
                />
              </div>
              <div className="space-y-2">
                <Label>Payment Method</Label>
                <Select value={formData.method} onValueChange={(v) => setFormData({ ...formData, method: v })}>
                  <SelectTrigger data-testid="select-payment-method">
                    <SelectValue placeholder="Select method" />
                  </SelectTrigger>
                  <SelectContent>
                    {paymentMethods.map((method) => (
                      <SelectItem key={method} value={method}>{method}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="paymentDate">Date</Label>
              <Input
                id="paymentDate"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                data-testid="input-payment-date"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Input
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Add any notes..."
                data-testid="input-payment-notes"
              />
            </div>
          </div>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleSave} disabled={!isValid} data-testid="btn-record-payment">
            Record Payment
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
