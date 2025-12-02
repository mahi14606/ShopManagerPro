import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ProductCard, { type Product } from "@/components/ProductCard";
import CartSummary, { type CartItem } from "@/components/CartSummary";
import BillPreviewDialog from "@/components/BillPreviewDialog";
import { Search, Filter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { productsAPI, salesAPI } from "@/lib/api";
import { calculateBillGST } from "@/lib/gst";

const categories = ["All", "Grains", "Oils", "Pulses", "Essentials", "Beverages"];

export default function PointOfSale() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "credit">("cash");
  const [showBillPreview, setShowBillPreview] = useState(false);

  const { data: productsData = [] } = useQuery({
    queryKey: ["/api/products"],
    queryFn: () => productsAPI.list(),
  });

  const createSaleMutation = useMutation({
    mutationFn: async () => {
      const gstCalc = calculateBillGST(cartItems);
      const billNumber = `INV-${Date.now()}`;

      const saleData = {
        billNumber,
        customerId: null,
        userId: null,
        subtotal: gstCalc.subtotal,
        cgstTotal: gstCalc.cgstTotal,
        sgstTotal: gstCalc.sgstTotal,
        grandTotal: gstCalc.grandTotal,
        paymentMethod,
        status: "completed",
      };

      const itemsData = cartItems.map((item) => ({
        productId: item.product.id,
        productName: item.product.name,
        quantity: item.quantity,
        unitPrice: item.product.price,
        gstRate: item.product.gstRate,
        cgst: (parseFloat(item.product.price as any) * item.quantity * item.product.gstRate) / 200,
        sgst: (parseFloat(item.product.price as any) * item.quantity * item.product.gstRate) / 200,
        total: parseFloat(item.product.price as any) * item.quantity * (1 + item.product.gstRate / 100),
      }));

      return salesAPI.create(saleData, itemsData);
    },
    onSuccess: () => {
      toast({
        title: "Sale Completed",
        description: "Bill generated and inventory updated successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/sales"] });
      setCartItems([]);
      setShowBillPreview(false);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to complete sale. Please try again.",
        variant: "destructive",
      });
    },
  });

  const filteredProducts = productsData.filter((product: Product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (product: Product, quantity: number) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (quantity === 0) {
        return prev.filter((item) => item.product.id !== product.id);
      }
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity } : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
    } else {
      setCartItems((prev) =>
        prev.map((item) =>
          item.product.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleGenerateBill = () => {
    if (cartItems.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Please add items to the cart before generating a bill.",
        variant: "destructive",
      });
      return;
    }
    setShowBillPreview(true);
  };

  const getCartQuantity = (productId: string) => {
    const item = cartItems.find((i) => i.product.id === productId);
    return item?.quantity || 0;
  };

  return (
    <div className="flex h-full">
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="p-4 border-b space-y-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search products by name or SKU..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
                data-testid="input-search-products"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[160px]" data-testid="select-category-filter">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <ScrollArea className="flex-1 p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map((product: Product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                cartQuantity={getCartQuantity(product.id)}
              />
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <p>No products found matching your search.</p>
            </div>
          )}
        </ScrollArea>
      </div>

      <div className="w-[380px] border-l flex flex-col">
        <CartSummary
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onGenerateBill={handleGenerateBill}
          paymentMethod={paymentMethod}
          onPaymentMethodChange={setPaymentMethod}
        />
      </div>

      <BillPreviewDialog
        open={showBillPreview}
        onOpenChange={setShowBillPreview}
        billNumber={`INV-${Date.now()}`}
        date={new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
        items={cartItems}
        paymentMethod={paymentMethod}
        onPrint={() => {
          createSaleMutation.mutate();
        }}
        onDownload={() => {
          createSaleMutation.mutate();
        }}
      />
    </div>
  );
}
