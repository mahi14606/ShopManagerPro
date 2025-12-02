import InventoryTable from "../InventoryTable";
import type { Product } from "../ProductCard";

const mockProducts: Product[] = [
  { id: "1", name: "Basmati Rice Premium 5kg", sku: "RICE001", price: 1200, stock: 45, category: "Grains", gstRate: 5 },
  { id: "2", name: "Tata Salt 1kg", sku: "SALT001", price: 28, stock: 8, category: "Essentials", gstRate: 0 },
  { id: "3", name: "Sunflower Oil 1L", sku: "OIL001", price: 180, stock: 0, category: "Oils", gstRate: 5 },
  { id: "4", name: "Fortune Refined Oil 5L", sku: "OIL002", price: 750, stock: 25, category: "Oils", gstRate: 5 },
  { id: "5", name: "Aashirvaad Atta 10kg", sku: "FLOUR001", price: 450, stock: 60, category: "Grains", gstRate: 0 },
  { id: "6", name: "Sugar 1kg", sku: "SUGAR001", price: 45, stock: 150, category: "Essentials", gstRate: 0 },
  { id: "7", name: "Toor Dal 1kg", sku: "DAL001", price: 140, stock: 5, category: "Pulses", gstRate: 0 },
  { id: "8", name: "Masoor Dal 1kg", sku: "DAL002", price: 95, stock: 35, category: "Pulses", gstRate: 0 },
];

export default function InventoryTableExample() {
  return (
    <InventoryTable
      products={mockProducts}
      onEdit={(p) => console.log("Edit:", p.name)}
      onDelete={(p) => console.log("Delete:", p.name)}
      onAddStock={(p) => console.log("Add stock:", p.name)}
      onAddProduct={() => console.log("Add new product")}
    />
  );
}
