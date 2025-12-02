import { google } from "googleapis";
import { storage } from "./storage";

const sheets = google.sheets("v4");

let auth: any = null;

export async function initializeGoogleSheets() {
  auth = new google.auth.GoogleAuth({
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
}

export async function syncToGoogleSheets(tableName: string, data: any[]) {
  try {
    if (!auth) await initializeGoogleSheets();

    const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
    if (!spreadsheetId) return;

    const range = `${tableName}!A1`;
    const values = [
      Object.keys(data[0] || {}),
      ...data.map(row => Object.values(row))
    ];

    await sheets.spreadsheets.values.update({
      auth,
      spreadsheetId,
      range,
      valueInputOption: "RAW",
      requestBody: { values }
    });

    await storage.syncLog?.(tableName, "success", "Data synced to Google Sheets");
  } catch (error) {
    console.error("Google Sheets sync error:", error);
    await storage.syncLog?.(tableName, "error", (error as Error).message);
  }
}

export async function syncAllData() {
  const products = await storage.listProducts();
  const customers = await storage.listCustomers();
  const suppliers = await storage.listSuppliers();
  const sales = await storage.listSales();

  await syncToGoogleSheets("Products", products.map(p => ({
    SKU: p.sku,
    Name: p.name,
    Price: p.price,
    Stock: p.stock,
    Category: p.category,
    GST: p.gstRate
  })));

  await syncToGoogleSheets("Customers", customers.map(c => ({
    Name: c.name,
    Phone: c.phone,
    Email: c.email,
    CreditLimit: c.creditLimit,
    Balance: c.currentBalance
  })));

  await syncToGoogleSheets("Suppliers", suppliers.map(s => ({
    Name: s.name,
    Phone: s.phone,
    Company: s.company,
    Pending: s.pendingAmount
  })));

  await syncToGoogleSheets("Sales", sales.map(s => ({
    BillNumber: s.billNumber,
    Date: s.createdAt,
    Total: s.grandTotal,
    Method: s.paymentMethod
  })));
}
