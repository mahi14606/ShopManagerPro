import * as XLSX from "xlsx";

export function exportSalesReport(sales: any[], filename: string) {
  const ws = XLSX.utils.json_to_sheet(
    sales.map((s) => ({
      "Bill Number": s.billNumber,
      Date: new Date(s.createdAt).toLocaleDateString(),
      Subtotal: s.subtotal,
      "CGST": s.cgstTotal,
      "SGST": s.sgstTotal,
      "Grand Total": s.grandTotal,
      "Payment Method": s.paymentMethod,
      Status: s.status,
    }))
  );
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Sales");
  XLSX.writeFile(wb, filename);
}

export function exportInventory(products: any[], filename: string) {
  const ws = XLSX.utils.json_to_sheet(
    products.map((p) => ({
      SKU: p.sku,
      "Product Name": p.name,
      Category: p.category,
      Price: p.price,
      Stock: p.stock,
      "GST Rate": `${p.gstRate}%`,
    }))
  );
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Inventory");
  XLSX.writeFile(wb, filename);
}

export function exportCustomers(customers: any[], filename: string) {
  const ws = XLSX.utils.json_to_sheet(
    customers.map((c) => ({
      Name: c.name,
      Phone: c.phone,
      Email: c.email || "",
      "Credit Limit": c.creditLimit,
      "Outstanding Balance": c.currentBalance,
    }))
  );
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Customers");
  XLSX.writeFile(wb, filename);
}

export function exportGSTReport(sales: any[], filename: string) {
  const gstData: Record<number, any> = {};

  for (const sale of sales) {
    const rates = Object.keys(gstData);
    if (rates.length === 0) {
      gstData[0] = { rate: "0%", taxable: 0, cgst: 0, sgst: 0, total: 0 };
      gstData[5] = { rate: "5%", taxable: 0, cgst: 0, sgst: 0, total: 0 };
      gstData[12] = { rate: "12%", taxable: 0, cgst: 0, sgst: 0, total: 0 };
      gstData[18] = { rate: "18%", taxable: 0, cgst: 0, sgst: 0, total: 0 };
    }

    // Simplified - in production you'd calculate per item
    const total = parseFloat(sale.grandTotal);
    const cgst = parseFloat(sale.cgstTotal);
    const sgst = parseFloat(sale.sgstTotal);

    gstData[18].taxable += total - cgst - sgst;
    gstData[18].cgst += cgst;
    gstData[18].sgst += sgst;
  }

  const ws = XLSX.utils.json_to_sheet(Object.values(gstData));
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "GST Report");
  XLSX.writeFile(wb, filename);
}
