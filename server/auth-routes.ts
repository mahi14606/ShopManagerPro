import type { Express } from "express";
import { storage } from "./storage";
import { insertUserSchema } from "@shared/schema";
import { hashPassword, authenticateUser } from "./auth";

export function registerAuthRoutes(app: Express): void {
  // Register endpoint
  app.post("/api/auth/register", async (req, res) => {
    const parsed = insertUserSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error });

    const existing = await storage.getUserByEmail(parsed.data.email);
    if (existing) return res.status(400).json({ error: "Email already registered" });

    const hashedPassword = await hashPassword(parsed.data.password);
    const user = await storage.createUser({ ...parsed.data, password: hashedPassword });

    req.session!.userId = user.id;
    res.json({ message: "Registered successfully", user });
  });

  // Login endpoint
  app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Email and password required" });

    const user = await authenticateUser(email, password);
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    req.session!.userId = user.id;
    res.json({ message: "Logged in successfully", user });
  });

  // Get current user
  app.get("/api/auth/me", async (req, res) => {
    if (!req.session?.userId) return res.status(401).json({ error: "Not authenticated" });
    const user = await storage.getUser(req.session.userId);
    res.json(user);
  });

  // Logout
  app.post("/api/auth/logout", (req, res) => {
    req.session = null;
    res.json({ message: "Logged out successfully" });
  });

  // List all users (admin only)
  app.get("/api/users", async (req, res) => {
    const users = await storage.listUsers();
    res.json(users);
  });

  // Create user (admin only)
  app.post("/api/users", async (req, res) => {
    const parsed = insertUserSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error });

    const hashedPassword = await hashPassword(parsed.data.password);
    const user = await storage.createUser({ ...parsed.data, password: hashedPassword });
    res.json(user);
  });
}
