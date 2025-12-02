import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import type { Product } from "./ProductCard";
import type { Supplier } from "./SupplierCard";

interface AddStockDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  products: Product[];
  suppliers: Supplier[];
  selectedProduct?: Product;
  onSave: (entry: {
    productId: string;
    quantity: number;
    purchasePrice: number;
    supplierId: string;
    date: string;
  }) => void;
}

export default function AddStockDialog({ open, onOpenChange, products, suppliers, selectedProduct, onSave }: AddStockDialogProps) {
  const [formData, setFormData] = useState({
    productId: selectedProduct?.id || "",
    quantity: "",
    purchasePrice: "",
    supplierId: "",
    date: new Date().toISOString().split("T")[0],
  });

  const handleSave = () => {
    onSave({
      productId: formData.productId,
      quantity: parseInt(formData.quantity) || 0,
      purchasePrice: parseFloat(formData.purchasePrice) || 0,
      supplierId: formData.supplierId,
      date: formData.date,
    });
    setFormData({ productId: "", quantity: "", purchasePrice: "", supplierId: "", date: new Date().toISOString().split("T")[0] });
    onOpenChange(false);
  };

  const isValid = formData.productId && formData.quantity && formData.purchasePrice && formData.supplierId;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Stock Entry</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Product</Label>
            <Select 
              value={formData.productId} 
              onValueChange={(v) => setFormData({ ...formData, productId: v })}
            >
              <SelectTrigger data-testid="select-stock-product">
                <SelectValue placeholder="Select product" />
              </SelectTrigger>
              <SelectContent>
                {products.map((product) => (
                  <SelectItem key={product.id} value={product.id}>
                    {product.name} ({product.sku})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                placeholder="0"
                data-testid="input-stock-quantity"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="purchasePrice">Purchase Price (₹)</Label>
              <Input
                id="purchasePrice"
                type="number"
                value={formData.purchasePrice}
                onChange={(e) => setFormData({ ...formData, purchasePrice: e.target.value })}
                placeholder="0.00"
                data-testid="input-purchase-price"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Supplier</Label>
            <Select 
              value={formData.supplierId} 
              onValueChange={(v) => setFormData({ ...formData, supplierId: v })}
            >
              <SelectTrigger data-testid="select-supplier">
                <SelectValue placeholder="Select supplier" />
              </SelectTrigger>
              <SelectContent>
                {suppliers.map((supplier) => (
                  <SelectItem key={supplier.id} value={supplier.id}>
                    {supplier.name} {supplier.company ? `(${supplier.company})` : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="date">Entry Date</Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              data-testid="input-stock-date"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleSave} disabled={!isValid} data-testid="btn-save-stock">
            Add Stock
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
