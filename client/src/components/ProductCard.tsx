import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  category: string;
  gstRate: number;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
  cartQuantity?: number;
}

export default function ProductCard({ product, onAddToCart, cartQuantity = 0 }: ProductCardProps) {
  const [quantity, setQuantity] = useState(cartQuantity);
  const isLowStock = product.stock <= 10;
  const isOutOfStock = product.stock === 0;

  const handleAdd = () => {
    if (quantity < product.stock) {
      const newQty = quantity + 1;
      setQuantity(newQty);
      onAddToCart(product, newQty);
    }
  };

  const handleRemove = () => {
    if (quantity > 0) {
      const newQty = quantity - 1;
      setQuantity(newQty);
      onAddToCart(product, newQty);
    }
  };

  return (
    <Card 
      className={`hover-elevate ${isOutOfStock ? 'opacity-60' : ''}`}
      data-testid={`product-card-${product.id}`}
    >
      <CardContent className="p-3">
        <div className="flex flex-col gap-2">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h4 className="font-medium text-sm truncate">{product.name}</h4>
              <p className="text-xs text-muted-foreground">{product.sku}</p>
            </div>
            <Badge variant="secondary" className="text-xs shrink-0">
              {product.category}
            </Badge>
          </div>
          
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-semibold tabular-nums">₹{product.price.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">GST: {product.gstRate}%</p>
            </div>
            <div className="text-right">
              <Badge 
                variant={isOutOfStock ? "destructive" : isLowStock ? "secondary" : "secondary"}
                className={isLowStock && !isOutOfStock ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" : ""}
              >
                {isOutOfStock ? "Out of Stock" : `${product.stock} in stock`}
              </Badge>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-2 border-t">
            {quantity > 0 ? (
              <div className="flex items-center gap-2">
                <Button
                  size="icon"
                  variant="outline"
                  onClick={handleRemove}
                  data-testid={`btn-remove-${product.id}`}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-8 text-center font-medium tabular-nums">{quantity}</span>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={handleAdd}
                  disabled={quantity >= product.stock}
                  data-testid={`btn-add-${product.id}`}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <Button
                size="sm"
                onClick={handleAdd}
                disabled={isOutOfStock}
                className="w-full"
                data-testid={`btn-add-to-cart-${product.id}`}
              >
                <Plus className="h-4 w-4 mr-1" />
                Add to Cart
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
