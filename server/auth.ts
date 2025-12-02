import bcrypt from "bcryptjs";
import { storage } from "./storage";

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function authenticateUser(email: string, password: string) {
  const user = await storage.getUserByEmail(email);
  if (!user) return null;
  
  const passwordMatch = await verifyPassword(password, user.password);
  if (!passwordMatch) return null;
  
  return user;
}
