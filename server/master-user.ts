// Master user and multi-shop/franchise system
import { db } from "./db";
import { users } from "@shared/schema";
import { storage } from "./storage";
import { hashPassword } from "./auth";
import { eq } from "drizzle-orm";

export interface ShopConfig {
  shopId: string;
  shopName: string;
  type: "single" | "multi_franchise";
  franchiseCount?: number;
}

export async function createMasterUser(email: string, name: string, password: string) {
  try {
    const hashedPassword = await hashPassword(password);
    const masterUser = await storage.createUser({
      name,
      email,
      password: hashedPassword,
      role: "admin",
    });

    return { success: true, user: masterUser, message: "Master user created successfully" };
  } catch (error) {
    console.error("Error creating master user:", error);
    throw error;
  }
}

export async function createShopAdmin(
  masterUserId: string,
  adminName: string,
  adminEmail: string,
  adminPassword: string,
  shopConfig: ShopConfig
) {
  try {
    const hashedPassword = await hashPassword(adminPassword);

    const shopAdmin = await storage.createUser({
      name: adminName,
      email: adminEmail,
      password: hashedPassword,
      role: "admin",
    });

    // TODO: Link shop admin to master user and shop configuration
    // This requires new database tables/fields for:
    // - users_shops (relationship table)
    // - shops (shop configuration table)
    // - franchises (franchise table)

    return { success: true, user: shopAdmin, shopConfig };
  } catch (error) {
    console.error("Error creating shop admin:", error);
    throw error;
  }
}
