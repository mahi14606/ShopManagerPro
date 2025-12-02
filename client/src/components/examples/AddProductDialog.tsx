import { useState } from "react";
import AddProductDialog from "../AddProductDialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function AddProductDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setOpen(true)}>
        <Plus className="h-4 w-4 mr-1" />
        Add Product
      </Button>
      <AddProductDialog
        open={open}
        onOpenChange={setOpen}
        onSave={(product) => console.log("Product saved:", product)}
      />
    </div>
  );
}
