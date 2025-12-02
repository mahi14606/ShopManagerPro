import { useState } from "react";
import AddStockDialog from "../AddStockDialog";
import { Button } from "@/components/ui/button";
import { Package } from "lucide-react";
import type { Product } from "../ProductCard";
import type { Supplier } from "../SupplierCard";

const mockProducts: Product[] = [
  { id: "1", name: "Basmati Rice Premium", sku: "RICE001", price: 1200, stock: 45, category: "Grains", gstRate: 5 },
  { id: "2", name: "Tata Salt", sku: "SALT001", price: 28, stock: 8, category: "Essentials", gstRate: 0 },
];

const mockSuppliers: Supplier[] = [
  { id: "1", name: "ABC Distributors", phone: "9876543210", company: "ABC Trading Co.", pendingAmount: 45000 },
  { id: "2", name: "XYZ Wholesalers", phone: "9123456789", company: "XYZ Pvt Ltd", pendingAmount: 0 },
];

export default function AddStockDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setOpen(true)}>
        <Package className="h-4 w-4 mr-1" />
        Add Stock
      </Button>
      <AddStockDialog
        open={open}
        onOpenChange={setOpen}
        products={mockProducts}
        suppliers={mockSuppliers}
        onSave={(entry) => console.log("Stock entry saved:", entry)}
      />
    </div>
  );
}
