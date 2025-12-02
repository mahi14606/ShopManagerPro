import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import InventoryTable from "@/components/InventoryTable";
import AddProductDialog from "@/components/AddProductDialog";
import AddStockDialog from "@/components/AddStockDialog";
import type { Product } from "@/components/ProductCard";
import type { Supplier } from "@/components/SupplierCard";
import { useToast } from "@/hooks/use-toast";
import { productsAPI, suppliersAPI, stockAPI } from "@/lib/api";

export default function Inventory() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showAddStock, setShowAddStock] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | undefined>();

  // Fetch products from API
  const { data: products = [] } = useQuery({
    queryKey: ["/api/products"],
    queryFn: () => productsAPI.list(),
  });

  // Fetch suppliers from API
  const { data: suppliers = [] } = useQuery({
    queryKey: ["/api/suppliers"],
    queryFn: () => suppliersAPI.list(),
  });

  // Create product mutation
  const createProductMutation = useMutation({
    mutationFn: (product: any) => productsAPI.create(product),
    onSuccess: () => {
      toast({
        title: "Product Added",
        description: "Product has been added to inventory.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      setShowAddProduct(false);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add product. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Add stock mutation
  const addStockMutation = useMutation({
    mutationFn: (entry: any) => stockAPI.create(entry),
    onSuccess: () => {
      toast({
        title: "Stock Updated",
        description: "Stock has been added successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      setShowAddStock(false);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add stock. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Delete product mutation
  const deleteProductMutation = useMutation({
    mutationFn: (productId: string) => productsAPI.delete(productId),
    onSuccess: () => {
      toast({
        title: "Product Deleted",
        description: "Product has been removed from inventory.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete product. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleAddProduct = (product: any) => {
    createProductMutation.mutate(product);
  };

  const handleAddStock = (entry: { productId: string; quantity: number; supplierId?: string; notes?: string }) => {
    addStockMutation.mutate({
      productId: entry.productId,
      quantity: entry.quantity,
      supplierId: entry.supplierId,
      notes: entry.notes,
      entryDate: new Date().toISOString().split("T")[0],
    });
  };

  const handleDeleteProduct = (product: Product) => {
    deleteProductMutation.mutate(product.id);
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
        suppliers={suppliers as Supplier[]}
        selectedProduct={selectedProduct}
        onSave={handleAddStock}
      />
    </div>
  );
}
