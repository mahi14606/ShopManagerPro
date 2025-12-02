import { storage } from "./storage";
import { hashPassword } from "./auth";

export async function seedDemoUsers() {
  try {
    // Check if demo users already exist
    const adminExists = await storage.getUserByEmail("admin@shop.com");
    const managerExists = await storage.getUserByEmail("manager@shop.com");
    const cashierExists = await storage.getUserByEmail("cashier@shop.com");

    if (adminExists && managerExists && cashierExists) {
      console.log("Demo users already exist in database");
      return;
    }

    // Create demo users
    const demoUsers = [
      {
        name: "Admin User",
        email: "admin@shop.com",
        password: await hashPassword("admin123"),
        role: "admin" as const,
      },
      {
        name: "Manager User",
        email: "manager@shop.com",
        password: await hashPassword("manager123"),
        role: "manager" as const,
      },
      {
        name: "Cashier User",
        email: "cashier@shop.com",
        password: await hashPassword("cashier123"),
        role: "cashier" as const,
      },
    ];

    for (const user of demoUsers) {
      const existing = await storage.getUserByEmail(user.email);
      if (!existing) {
        await storage.createUser(user);
        console.log(`Created demo user: ${user.email}`);
      }
    }

    console.log("✓ Demo users seeded successfully");
  } catch (error) {
    console.error("Error seeding demo users:", error);
  }
}
