import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Trash2, Plus, Minus, Receipt } from "lucide-react";
import type { Product } from "./ProductCard";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartSummaryProps {
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onGenerateBill: () => void;
  paymentMethod: "cash" | "credit";
  onPaymentMethodChange: (method: "cash" | "credit") => void;
}

export default function CartSummary({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onGenerateBill,
  paymentMethod,
  onPaymentMethodChange,
}: CartSummaryProps) {
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  
  const gstBreakdown = items.reduce((acc, item) => {
    const itemTotal = item.product.price * item.quantity;
    const gstAmount = (itemTotal * item.product.gstRate) / 100;
    const rate = item.product.gstRate;
    if (!acc[rate]) acc[rate] = 0;
    acc[rate] += gstAmount;
    return acc;
  }, {} as Record<number, number>);

  const totalGst = Object.values(gstBreakdown).reduce((sum, val) => sum + val, 0);
  const grandTotal = subtotal + totalGst;

  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-lg">Cart</CardTitle>
          <Badge variant="secondary">{items.length} items</Badge>
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 p-0 overflow-hidden">
        <ScrollArea className="h-[250px] px-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground py-8">
              <Receipt className="h-12 w-12 mb-2 opacity-50" />
              <p>Cart is empty</p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex items-center gap-3 p-2 rounded-md bg-muted/50"
                  data-testid={`cart-item-${item.product.id}`}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.product.name}</p>
                    <p className="text-xs text-muted-foreground">
                      ₹{item.product.price} × {item.quantity}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                      data-testid={`cart-decrease-${item.product.id}`}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-6 text-center text-sm tabular-nums">{item.quantity}</span>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                      disabled={item.quantity >= item.product.stock}
                      data-testid={`cart-increase-${item.product.id}`}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => onRemoveItem(item.product.id)}
                      className="text-destructive"
                      data-testid={`cart-remove-${item.product.id}`}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                  <span className="text-sm font-medium tabular-nums w-20 text-right">
                    ₹{(item.product.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>

      <CardFooter className="flex-col p-4 border-t">
        <div className="w-full space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="tabular-nums">₹{subtotal.toLocaleString()}</span>
          </div>
          {Object.entries(gstBreakdown).map(([rate, amount]) => (
            Number(rate) > 0 && (
              <div key={rate} className="flex justify-between text-muted-foreground">
                <span>GST ({rate}%)</span>
                <span className="tabular-nums">₹{amount.toFixed(2)}</span>
              </div>
            )
          ))}
          <Separator />
          <div className="flex justify-between font-semibold text-base">
            <span>Total</span>
            <span className="tabular-nums">₹{grandTotal.toFixed(2)}</span>
          </div>
        </div>

        <div className="w-full mt-4 space-y-3">
          <div className="flex gap-2">
            <Button
              variant={paymentMethod === "cash" ? "default" : "outline"}
              className="flex-1"
              onClick={() => onPaymentMethodChange("cash")}
              data-testid="btn-payment-cash"
            >
              Cash
            </Button>
            <Button
              variant={paymentMethod === "credit" ? "default" : "outline"}
              className="flex-1"
              onClick={() => onPaymentMethodChange("credit")}
              data-testid="btn-payment-credit"
            >
              Credit
            </Button>
          </div>
          <Button
            className="w-full"
            size="lg"
            onClick={onGenerateBill}
            disabled={items.length === 0}
            data-testid="btn-generate-bill"
          >
            <Receipt className="h-4 w-4 mr-2" />
            Generate Bill
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
