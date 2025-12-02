import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProductSchema, insertCustomerSchema, insertSupplierSchema, insertSaleSchema, insertSaleItemSchema, insertPaymentSchema, insertReminderSchema, insertSettingsSchema, insertStockEntrySchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Products routes
  app.get("/api/products", async (req, res) => {
    const category = req.query.category as string | undefined;
    const products = await storage.listProducts(category);
    res.json(products);
  });

  app.get("/api/products/:id", async (req, res) => {
    const product = await storage.getProduct(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  });

  app.post("/api/products", async (req, res) => {
    const parsed = insertProductSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error });
    const product = await storage.createProduct(parsed.data);
    res.json(product);
  });

  app.patch("/api/products/:id", async (req, res) => {
    const parsed = insertProductSchema.partial().safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error });
    const product = await storage.updateProduct(req.params.id, parsed.data);
    res.json(product);
  });

  app.delete("/api/products/:id", async (req, res) => {
    await storage.deleteProduct(req.params.id);
    res.json({ success: true });
  });

  // Customers routes
  app.get("/api/customers", async (req, res) => {
    const customers = await storage.listCustomers();
    res.json(customers);
  });

  app.get("/api/customers/:id", async (req, res) => {
    const customer = await storage.getCustomer(req.params.id);
    if (!customer) return res.status(404).json({ error: "Customer not found" });
    res.json(customer);
  });

  app.post("/api/customers", async (req, res) => {
    const parsed = insertCustomerSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error });
    const customer = await storage.createCustomer(parsed.data);
    res.json(customer);
  });

  app.patch("/api/customers/:id", async (req, res) => {
    const parsed = insertCustomerSchema.partial().safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error });
    const customer = await storage.updateCustomer(req.params.id, parsed.data);
    res.json(customer);
  });

  app.get("/api/customers/:id/ledger", async (req, res) => {
    const ledger = await storage.getCustomerLedger(req.params.id);
    res.json(ledger);
  });

  // Suppliers routes
  app.get("/api/suppliers", async (req, res) => {
    const suppliers = await storage.listSuppliers();
    res.json(suppliers);
  });

  app.get("/api/suppliers/:id", async (req, res) => {
    const supplier = await storage.getSupplier(req.params.id);
    if (!supplier) return res.status(404).json({ error: "Supplier not found" });
    res.json(supplier);
  });

  app.post("/api/suppliers", async (req, res) => {
    const parsed = insertSupplierSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error });
    const supplier = await storage.createSupplier(parsed.data);
    res.json(supplier);
  });

  app.patch("/api/suppliers/:id", async (req, res) => {
    const parsed = insertSupplierSchema.partial().safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error });
    const supplier = await storage.updateSupplier(req.params.id, parsed.data);
    res.json(supplier);
  });

  app.get("/api/suppliers/:id/ledger", async (req, res) => {
    const ledger = await storage.getSupplierLedger(req.params.id);
    res.json(ledger);
  });

  // Sales routes
  app.get("/api/sales", async (req, res) => {
    const startDate = req.query.startDate as string | undefined;
    const endDate = req.query.endDate as string | undefined;
    const sales = await storage.listSales(startDate, endDate);
    res.json(sales);
  });

  app.get("/api/sales/:id", async (req, res) => {
    const sale = await storage.getSale(req.params.id);
    if (!sale) return res.status(404).json({ error: "Sale not found" });
    const items = await storage.getSaleItems(req.params.id);
    res.json({ ...sale, items });
  });

  app.post("/api/sales", async (req, res) => {
    const { sale: saleData, items: itemsData } = req.body;
    const saleParsed = insertSaleSchema.safeParse(saleData);
    if (!saleParsed.success) return res.status(400).json({ error: saleParsed.error });
    
    const itemsParsed = itemsData.map((item: any) => insertSaleItemSchema.safeParse(item));
    if (itemsParsed.some((p: any) => !p.success)) {
      return res.status(400).json({ error: "Invalid sale items" });
    }

    const result = await storage.createSale(saleParsed.data, itemsParsed.map((p: any) => p.data));
    
    // Update product stock
    for (const item of result.items) {
      const product = await storage.getProduct(item.productId);
      if (product) {
        const newStock = parseInt(product.stock.toString()) - item.quantity;
        await storage.updateProduct(item.productId, { stock: newStock });
      }
    }

    res.json(result);
  });

  // Stock entries routes
  app.get("/api/stock-entries", async (req, res) => {
    const productId = req.query.productId as string | undefined;
    const entries = await storage.listStockEntries(productId);
    res.json(entries);
  });

  app.post("/api/stock-entries", async (req, res) => {
    const parsed = insertStockEntrySchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error });
    
    const entry = await storage.createStockEntry(parsed.data);
    
    // Update product stock
    const product = await storage.getProduct(parsed.data.productId);
    if (product) {
      const newStock = parseInt(product.stock.toString()) + parsed.data.quantity;
      await storage.updateProduct(parsed.data.productId, { stock: newStock });
    }

    res.json(entry);
  });

  // Payments routes
  app.get("/api/payments", async (req, res) => {
    const entityType = req.query.entityType as string;
    const entityId = req.query.entityId as string;
    if (!entityType || !entityId) {
      return res.status(400).json({ error: "entityType and entityId required" });
    }
    const payments = await storage.listPayments(entityType, entityId);
    res.json(payments);
  });

  app.post("/api/payments", async (req, res) => {
    const parsed = insertPaymentSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error });
    
    const payment = await storage.createPayment(parsed.data);

    // Update customer/supplier balance
    if (parsed.data.entityType === "customer") {
      const customer = await storage.getCustomer(parsed.data.entityId);
      if (customer) {
        const newBalance = Math.max(0, parseFloat(customer.currentBalance.toString()) - parseFloat(parsed.data.amount.toString()));
        // Direct DB update for calculated field
        const { db } = await import("./db");
        const { customers } = await import("@shared/schema");
        const { eq } = await import("drizzle-orm");
        await db.update(customers).set({ currentBalance: newBalance as any }).where(eq(customers.id, parsed.data.entityId));
      }
    } else if (parsed.data.entityType === "supplier") {
      const supplier = await storage.getSupplier(parsed.data.entityId);
      if (supplier) {
        const newBalance = Math.max(0, parseFloat(supplier.pendingAmount.toString()) - parseFloat(parsed.data.amount.toString()));
        // Direct DB update for calculated field
        const { db } = await import("./db");
        const { suppliers } = await import("@shared/schema");
        const { eq } = await import("drizzle-orm");
        await db.update(suppliers).set({ pendingAmount: newBalance as any }).where(eq(suppliers.id, parsed.data.entityId));
      }
    }

    res.json(payment);
  });

  // Reminders routes
  app.get("/api/reminders", async (req, res) => {
    const status = req.query.status as string | undefined;
    const reminders = await storage.listReminders(status);
    res.json(reminders);
  });

  app.post("/api/reminders", async (req, res) => {
    const parsed = insertReminderSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error });
    const reminder = await storage.createReminder(parsed.data);
    res.json(reminder);
  });

  app.patch("/api/reminders/:id", async (req, res) => {
    const parsed = insertReminderSchema.partial().safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error });
    const reminder = await storage.updateReminder(req.params.id, parsed.data);
    res.json(reminder);
  });

  app.delete("/api/reminders/:id", async (req, res) => {
    await storage.deleteReminder(req.params.id);
    res.json({ success: true });
  });

  // Settings routes
  app.get("/api/settings", async (req, res) => {
    const settings = await storage.getSettings();
    res.json(settings);
  });

  app.patch("/api/settings", async (req, res) => {
    const parsed = insertSettingsSchema.partial().safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error });
    const settings = await storage.updateSettings(parsed.data);
    res.json(settings);
  });

  return httpServer;
}
