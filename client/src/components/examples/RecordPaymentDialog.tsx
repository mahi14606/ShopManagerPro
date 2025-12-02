import { useState } from "react";
import RecordPaymentDialog from "../RecordPaymentDialog";
import { Button } from "@/components/ui/button";
import { CreditCard } from "lucide-react";
import type { Customer } from "../CustomerCard";

const mockCustomer: Customer = {
  id: "1",
  name: "Rahul Sharma",
  phone: "9876543210",
  email: "rahul@email.com",
  creditLimit: 50000,
  currentBalance: 12500,
  lastTransaction: "2 days ago"
};

export default function RecordPaymentDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setOpen(true)}>
        <CreditCard className="h-4 w-4 mr-1" />
        Record Payment
      </Button>
      <RecordPaymentDialog
        open={open}
        onOpenChange={setOpen}
        customer={mockCustomer}
        onSave={(payment) => console.log("Payment recorded:", payment)}
      />
    </div>
  );
}
