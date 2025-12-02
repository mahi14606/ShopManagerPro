import { db } from "./db";
import { 
  users, products, customers, suppliers, sales, saleItems, stockEntries,
  customerLedger, supplierLedger, payments, reminders, settings, syncLog,
  type User, type Product, type Customer, type Supplier, type Sale, type SaleItem,
  type StockEntry, type Payment, type Reminder, type Settings,
  type InsertUser, type InsertProduct, type InsertCustomer, type InsertSupplier,
  type InsertSale, type InsertSaleItem, type InsertStockEntry, type InsertPayment,
  type InsertReminder, type InsertSettings
} from "@shared/schema";
import { eq, desc, and, gte, lte } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<InsertUser>): Promise<User>;
  listUsers(): Promise<User[]>;
  
  // Products
  getProduct(id: string): Promise<Product | undefined>;
  getProductBySku(sku: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product>;
  listProducts(category?: string): Promise<Product[]>;
  deleteProduct(id: string): Promise<void>;
  
  // Customers
  getCustomer(id: string): Promise<Customer | undefined>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  updateCustomer(id: string, customer: Partial<InsertCustomer>): Promise<Customer>;
  listCustomers(): Promise<Customer[]>;
  deleteCustomer(id: string): Promise<void>;
  
  // Suppliers
  getSupplier(id: string): Promise<Supplier | undefined>;
  createSupplier(supplier: InsertSupplier): Promise<Supplier>;
  updateSupplier(id: string, supplier: Partial<InsertSupplier>): Promise<Supplier>;
  listSuppliers(): Promise<Supplier[]>;
  deleteSupplier(id: string): Promise<void>;
  
  // Sales
  createSale(sale: InsertSale, items: InsertSaleItem[]): Promise<{ sale: Sale; items: SaleItem[] }>;
  getSale(id: string): Promise<Sale | undefined>;
  getSaleItems(saleId: string): Promise<SaleItem[]>;
  listSales(startDate?: string, endDate?: string): Promise<Sale[]>;
  
  // Stock Entries
  createStockEntry(entry: InsertStockEntry): Promise<StockEntry>;
  listStockEntries(productId?: string): Promise<StockEntry[]>;
  
  // Payments
  createPayment(payment: InsertPayment): Promise<Payment>;
  listPayments(entityType: string, entityId: string): Promise<Payment[]>;
  
  // Reminders
  createReminder(reminder: InsertReminder): Promise<Reminder>;
  listReminders(status?: string): Promise<Reminder[]>;
  updateReminder(id: string, reminder: Partial<InsertReminder>): Promise<Reminder>;
  deleteReminder(id: string): Promise<void>;
  
  // Settings
  getSettings(): Promise<Settings | undefined>;
  updateSettings(settings: Partial<InsertSettings>): Promise<Settings>;
  
  // Ledgers
  getCustomerLedger(customerId: string): Promise<typeof customerLedger.$inferSelect[]>;
  getSupplierLedger(supplierId: string): Promise<typeof supplierLedger.$inferSelect[]>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.email, email));
    return result[0];
  }

  async createUser(user: InsertUser): Promise<User> {
    const result = await db.insert(users).values(user).returning();
    return result[0];
  }

  async updateUser(id: string, user: Partial<InsertUser>): Promise<User> {
    const result = await db.update(users).set(user).where(eq(users.id, id)).returning();
    return result[0];
  }

  async listUsers(): Promise<User[]> {
    return db.select().from(users);
  }

  // Products
  async getProduct(id: string): Promise<Product | undefined> {
    const result = await db.select().from(products).where(eq(products.id, id));
    return result[0];
  }

  async getProductBySku(sku: string): Promise<Product | undefined> {
    const result = await db.select().from(products).where(eq(products.sku, sku));
    return result[0];
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const result = await db.insert(products).values(product).returning();
    return result[0];
  }

  async updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product> {
    const result = await db.update(products).set(product).where(eq(products.id, id)).returning();
    return result[0];
  }

  async listProducts(category?: string): Promise<Product[]> {
    if (category) {
      return db.select().from(products).where(eq(products.category, category));
    }
    return db.select().from(products);
  }

  async deleteProduct(id: string): Promise<void> {
    await db.delete(products).where(eq(products.id, id));
  }

  // Customers
  async getCustomer(id: string): Promise<Customer | undefined> {
    const result = await db.select().from(customers).where(eq(customers.id, id));
    return result[0];
  }

  async createCustomer(customer: InsertCustomer): Promise<Customer> {
    const result = await db.insert(customers).values(customer).returning();
    return result[0];
  }

  async updateCustomer(id: string, customer: Partial<InsertCustomer>): Promise<Customer> {
    const result = await db.update(customers).set(customer).where(eq(customers.id, id)).returning();
    return result[0];
  }

  async listCustomers(): Promise<Customer[]> {
    return db.select().from(customers);
  }

  async deleteCustomer(id: string): Promise<void> {
    await db.delete(customers).where(eq(customers.id, id));
  }

  // Suppliers
  async getSupplier(id: string): Promise<Supplier | undefined> {
    const result = await db.select().from(suppliers).where(eq(suppliers.id, id));
    return result[0];
  }

  async createSupplier(supplier: InsertSupplier): Promise<Supplier> {
    const result = await db.insert(suppliers).values(supplier).returning();
    return result[0];
  }

  async updateSupplier(id: string, supplier: Partial<InsertSupplier>): Promise<Supplier> {
    const result = await db.update(suppliers).set(supplier).where(eq(suppliers.id, id)).returning();
    return result[0];
  }

  async listSuppliers(): Promise<Supplier[]> {
    return db.select().from(suppliers);
  }

  async deleteSupplier(id: string): Promise<void> {
    await db.delete(suppliers).where(eq(suppliers.id, id));
  }

  // Sales
  async createSale(sale: InsertSale, items: InsertSaleItem[]): Promise<{ sale: Sale; items: SaleItem[] }> {
    const saleResult = await db.insert(sales).values(sale).returning();
    const saleData = saleResult[0];
    
    const itemsWithSaleId = items.map(item => ({
      ...item,
      saleId: saleData.id
    }));
    
    const itemsResult = await db.insert(saleItems).values(itemsWithSaleId).returning();
    return { sale: saleData, items: itemsResult };
  }

  async getSale(id: string): Promise<Sale | undefined> {
    const result = await db.select().from(sales).where(eq(sales.id, id));
    return result[0];
  }

  async getSaleItems(saleId: string): Promise<SaleItem[]> {
    return db.select().from(saleItems).where(eq(saleItems.saleId, saleId));
  }

  async listSales(startDate?: string, endDate?: string): Promise<Sale[]> {
    if (startDate && endDate) {
      return db.select().from(sales)
        .where(and(
          gte(sales.createdAt, new Date(startDate)),
          lte(sales.createdAt, new Date(endDate))
        ))
        .orderBy(desc(sales.createdAt));
    }
    return db.select().from(sales).orderBy(desc(sales.createdAt));
  }

  // Stock Entries
  async createStockEntry(entry: InsertStockEntry): Promise<StockEntry> {
    const result = await db.insert(stockEntries).values(entry).returning();
    return result[0];
  }

  async listStockEntries(productId?: string): Promise<StockEntry[]> {
    if (productId) {
      return db.select().from(stockEntries).where(eq(stockEntries.productId, productId));
    }
    return db.select().from(stockEntries);
  }

  // Payments
  async createPayment(payment: InsertPayment): Promise<Payment> {
    const result = await db.insert(payments).values(payment).returning();
    return result[0];
  }

  async listPayments(entityType: string, entityId: string): Promise<Payment[]> {
    return db.select().from(payments)
      .where(and(eq(payments.entityType, entityType), eq(payments.entityId, entityId)));
  }

  // Reminders
  async createReminder(reminder: InsertReminder): Promise<Reminder> {
    const result = await db.insert(reminders).values(reminder).returning();
    return result[0];
  }

  async listReminders(status?: string): Promise<Reminder[]> {
    if (status) {
      return db.select().from(reminders).where(eq(reminders.status, status));
    }
    return db.select().from(reminders);
  }

  async updateReminder(id: string, reminder: Partial<InsertReminder>): Promise<Reminder> {
    const result = await db.update(reminders).set(reminder).where(eq(reminders.id, id)).returning();
    return result[0];
  }

  async deleteReminder(id: string): Promise<void> {
    await db.delete(reminders).where(eq(reminders.id, id));
  }

  // Settings
  async getSettings(): Promise<Settings | undefined> {
    const result = await db.select().from(settings).limit(1);
    return result[0];
  }

  async updateSettings(settingsData: Partial<InsertSettings>): Promise<Settings> {
    const existing = await this.getSettings();
    if (existing) {
      const result = await db.update(settings).set(settingsData).where(eq(settings.id, existing.id)).returning();
      return result[0];
    }
    const result = await db.insert(settings).values(settingsData as InsertSettings).returning();
    return result[0];
  }

  // Ledgers
  async getCustomerLedger(customerId: string): Promise<typeof customerLedger.$inferSelect[]> {
    return db.select().from(customerLedger).where(eq(customerLedger.customerId, customerId));
  }

  async getSupplierLedger(supplierId: string): Promise<typeof supplierLedger.$inferSelect[]> {
    return db.select().from(supplierLedger).where(eq(supplierLedger.supplierId, supplierId));
  }
}

export const storage = new DatabaseStorage();
