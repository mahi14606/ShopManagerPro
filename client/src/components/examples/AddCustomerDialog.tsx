import { useState } from "react";
import AddCustomerDialog from "../AddCustomerDialog";
import { Button } from "@/components/ui/button";
import { UserPlus } from "lucide-react";

export default function AddCustomerDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setOpen(true)}>
        <UserPlus className="h-4 w-4 mr-1" />
        Add Customer
      </Button>
      <AddCustomerDialog
        open={open}
        onOpenChange={setOpen}
        onSave={(customer) => console.log("Customer saved:", customer)}
      />
    </div>
  );
}
