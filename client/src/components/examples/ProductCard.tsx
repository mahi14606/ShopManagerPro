import ProductCard, { type Product } from "../ProductCard";

const mockProducts: Product[] = [
  { id: "1", name: "Basmati Rice Premium", sku: "RICE001", price: 1200, stock: 45, category: "Grains", gstRate: 5 },
  { id: "2", name: "Tata Salt", sku: "SALT001", price: 28, stock: 8, category: "Essentials", gstRate: 0 },
  { id: "3", name: "Sunflower Oil 1L", sku: "OIL001", price: 180, stock: 0, category: "Oils", gstRate: 5 },
];

export default function ProductCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {mockProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={(p, qty) => console.log(`Added ${qty} of ${p.name} to cart`)}
        />
      ))}
    </div>
  );
}
