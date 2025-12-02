import { useState } from "react";
import InventoryTable from "@/components/InventoryTable";
import AddProductDialog from "@/components/AddProductDialog";
import AddStockDialog from "@/components/AddStockDialog";
import type { Product } from "@/components/ProductCard";
import type { Supplier } from "@/components/SupplierCard";
import { useToast } from "@/hooks/use-toast";

// todo: remove mock functionality
const initialProducts: Product[] = [
  { id: "1", name: "Basmati Rice Premium 5kg", sku: "RICE001", price: 1200, stock: 45, category: "Grains", gstRate: 5 },
  { id: "2", name: "Tata Salt 1kg", sku: "SALT001", price: 28, stock: 8, category: "Essentials", gstRate: 0 },
  { id: "3", name: "Sunflower Oil 1L", sku: "OIL001", price: 180, stock: 0, category: "Oils", gstRate: 5 },
  { id: "4", name: "Fortune Refined Oil 5L", sku: "OIL002", price: 750, stock: 25, category: "Oils", gstRate: 5 },
  { id: "5", name: "Aashirvaad Atta 10kg", sku: "FLOUR001", price: 450, stock: 60, category: "Grains", gstRate: 0 },
  { id: "6", name: "Sugar 1kg", sku: "SUGAR001", price: 45, stock: 150, category: "Essentials", gstRate: 0 },
  { id: "7", name: "Toor Dal 1kg", sku: "DAL001", price: 140, stock: 5, category: "Pulses", gstRate: 0 },
  { id: "8", name: "Masoor Dal 1kg", sku: "DAL002", price: 95, stock: 35, category: "Pulses", gstRate: 0 },
];

const mockSuppliers: Supplier[] = [
  { id: "1", name: "ABC Distributors", phone: "9876543210", company: "ABC Trading Co.", pendingAmount: 45000 },
  { id: "2", name: "XYZ Wholesalers", phone: "9123456789", company: "XYZ Pvt Ltd", pendingAmount: 0 },
  { id: "3", name: "Metro Supplies", phone: "9988776655", pendingAmount: 28000 },
];

export default function Inventory() {
  const { toast } = useToast();
  const [products, setProducts] = useState(initialProducts);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showAddStock, setShowAddStock] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | undefined>();

  const handleAddProduct = (product: Omit<Product, "id">) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
    };
    setProducts((prev) => [...prev, newProduct]);
    toast({
      title: "Product Added",
      description: `${product.name} has been added to inventory.`,
    });
  };

  const handleAddStock = (entry: { productId: string; quantity: number }) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === entry.productId
          ? { ...p, stock: p.stock + entry.quantity }
          : p
      )
    );
    toast({
      title: "Stock Updated",
      description: `Added ${entry.quantity} units to inventory.`,
    });
  };

  const handleDeleteProduct = (product: Product) => {
    setProducts((prev) => prev.filter((p) => p.id !== product.id));
    toast({
      title: "Product Deleted",
      description: `${product.name} has been removed from inventory.`,
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Inventory Management</h1>
        <p className="text-muted-foreground">Manage your products and stock levels.</p>
      </div>

      <InventoryTable
        products={products}
        onEdit={(product) => {
          toast({ title: "Edit Product", description: `Editing ${product.name}` });
        }}
        onDelete={handleDeleteProduct}
        onAddStock={(product) => {
          setSelectedProduct(product);
          setShowAddStock(true);
        }}
        onAddProduct={() => setShowAddProduct(true)}
      />

      <AddProductDialog
        open={showAddProduct}
        onOpenChange={setShowAddProduct}
        onSave={handleAddProduct}
      />

      <AddStockDialog
        open={showAddStock}
        onOpenChange={setShowAddStock}
        products={products}
        suppliers={mockSuppliers}
        selectedProduct={selectedProduct}
        onSave={handleAddStock}
      />
    </div>
  );
}
