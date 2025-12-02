import { useState } from "react";
import BillPreviewDialog from "../BillPreviewDialog";
import { Button } from "@/components/ui/button";
import { Receipt } from "lucide-react";
import type { CartItem } from "../CartSummary";

const mockItems: CartItem[] = [
  { product: { id: "1", name: "Basmati Rice Premium", sku: "RICE001", price: 1200, stock: 45, category: "Grains", gstRate: 5 }, quantity: 2 },
  { product: { id: "2", name: "Tata Salt", sku: "SALT001", price: 28, stock: 100, category: "Essentials", gstRate: 0 }, quantity: 5 },
  { product: { id: "3", name: "Sunflower Oil 1L", sku: "OIL001", price: 180, stock: 30, category: "Oils", gstRate: 5 }, quantity: 3 },
];

export default function BillPreviewDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setOpen(true)}>
        <Receipt className="h-4 w-4 mr-1" />
        Preview Bill
      </Button>
      <BillPreviewDialog
        open={open}
        onOpenChange={setOpen}
        billNumber="INV-2024-001"
        date="Jan 15, 2024"
        items={mockItems}
        customerName="Rahul Sharma"
        paymentMethod="credit"
        onPrint={() => console.log("Printing...")}
        onDownload={() => console.log("Downloading...")}
      />
    </div>
  );
}
