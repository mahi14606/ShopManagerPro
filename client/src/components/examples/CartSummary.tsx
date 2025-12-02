import { useState } from "react";
import CartSummary, { type CartItem } from "../CartSummary";

const mockCartItems: CartItem[] = [
  { product: { id: "1", name: "Basmati Rice Premium", sku: "RICE001", price: 1200, stock: 45, category: "Grains", gstRate: 5 }, quantity: 2 },
  { product: { id: "2", name: "Tata Salt", sku: "SALT001", price: 28, stock: 100, category: "Essentials", gstRate: 0 }, quantity: 5 },
  { product: { id: "3", name: "Sunflower Oil 1L", sku: "OIL001", price: 180, stock: 30, category: "Oils", gstRate: 5 }, quantity: 3 },
];

export default function CartSummaryExample() {
  const [items, setItems] = useState(mockCartItems);
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "credit">("cash");

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems(items.filter(item => item.product.id !== productId));
    } else {
      setItems(items.map(item => 
        item.product.id === productId ? { ...item, quantity } : item
      ));
    }
  };

  const handleRemoveItem = (productId: string) => {
    setItems(items.filter(item => item.product.id !== productId));
  };

  return (
    <div className="max-w-md">
      <CartSummary
        items={items}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onGenerateBill={() => console.log("Generating bill...")}
        paymentMethod={paymentMethod}
        onPaymentMethodChange={setPaymentMethod}
      />
    </div>
  );
}
