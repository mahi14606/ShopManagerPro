import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ProductCard, { type Product } from "@/components/ProductCard";
import CartSummary, { type CartItem } from "@/components/CartSummary";
import BillPreviewDialog from "@/components/BillPreviewDialog";
import { Search, Filter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// todo: remove mock functionality
const mockProducts: Product[] = [
  { id: "1", name: "Basmati Rice Premium 5kg", sku: "RICE001", price: 1200, stock: 45, category: "Grains", gstRate: 5 },
  { id: "2", name: "Tata Salt 1kg", sku: "SALT001", price: 28, stock: 8, category: "Essentials", gstRate: 0 },
  { id: "3", name: "Sunflower Oil 1L", sku: "OIL001", price: 180, stock: 30, category: "Oils", gstRate: 5 },
  { id: "4", name: "Fortune Refined Oil 5L", sku: "OIL002", price: 750, stock: 25, category: "Oils", gstRate: 5 },
  { id: "5", name: "Aashirvaad Atta 10kg", sku: "FLOUR001", price: 450, stock: 60, category: "Grains", gstRate: 0 },
  { id: "6", name: "Sugar 1kg", sku: "SUGAR001", price: 45, stock: 150, category: "Essentials", gstRate: 0 },
  { id: "7", name: "Toor Dal 1kg", sku: "DAL001", price: 140, stock: 5, category: "Pulses", gstRate: 0 },
  { id: "8", name: "Masoor Dal 1kg", sku: "DAL002", price: 95, stock: 35, category: "Pulses", gstRate: 0 },
  { id: "9", name: "Surf Excel 1kg", sku: "DET001", price: 220, stock: 40, category: "Essentials", gstRate: 18 },
  { id: "10", name: "Vim Bar", sku: "DISH001", price: 15, stock: 0, category: "Essentials", gstRate: 18 },
  { id: "11", name: "Tea Powder 500g", sku: "TEA001", price: 280, stock: 20, category: "Beverages", gstRate: 5 },
  { id: "12", name: "Coffee 200g", sku: "COFFEE001", price: 350, stock: 15, category: "Beverages", gstRate: 5 },
];

const categories = ["All", "Grains", "Oils", "Pulses", "Essentials", "Beverages"];

export default function PointOfSale() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "credit">("cash");
  const [showBillPreview, setShowBillPreview] = useState(false);

  const filteredProducts = mockProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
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
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <ScrollArea className="flex-1 p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map((product) => (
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
          toast({ title: "Printing bill...", description: "Bill sent to printer." });
          setShowBillPreview(false);
          setCartItems([]);
        }}
        onDownload={() => {
          toast({ title: "Downloading bill...", description: "Bill downloaded as PDF." });
        }}
      />
    </div>
  );
}
