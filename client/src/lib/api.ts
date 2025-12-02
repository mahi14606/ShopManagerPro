import { queryClient } from "./queryClient";

export const apiRequest = async (method: string, endpoint: string, data?: any) => {
  const response = await fetch(endpoint, {
    method,
    headers: { "Content-Type": "application/json" },
    body: data ? JSON.stringify(data) : undefined,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "API Error");
  }

  return response.json();
};

// Products
export const productsAPI = {
  list: () => apiRequest("GET", "/api/products"),
  get: (id: string) => apiRequest("GET", `/api/products/${id}`),
  create: (data: any) => apiRequest("POST", "/api/products", data),
  update: (id: string, data: any) => apiRequest("PATCH", `/api/products/${id}`, data),
  delete: (id: string) => apiRequest("DELETE", `/api/products/${id}`),
};

// Customers
export const customersAPI = {
  list: () => apiRequest("GET", "/api/customers"),
  get: (id: string) => apiRequest("GET", `/api/customers/${id}`),
  create: (data: any) => apiRequest("POST", "/api/customers", data),
  update: (id: string, data: any) => apiRequest("PATCH", `/api/customers/${id}`, data),
  getLedger: (id: string) => apiRequest("GET", `/api/customers/${id}/ledger`),
};

// Suppliers
export const suppliersAPI = {
  list: () => apiRequest("GET", "/api/suppliers"),
  get: (id: string) => apiRequest("GET", `/api/suppliers/${id}`),
  create: (data: any) => apiRequest("POST", "/api/suppliers", data),
  update: (id: string, data: any) => apiRequest("PATCH", `/api/suppliers/${id}`, data),
  getLedger: (id: string) => apiRequest("GET", `/api/suppliers/${id}/ledger`),
};

// Sales
export const salesAPI = {
  list: (startDate?: string, endDate?: string) =>
    apiRequest("GET", `/api/sales?${new URLSearchParams({ startDate: startDate || "", endDate: endDate || "" }).toString()}`),
  get: (id: string) => apiRequest("GET", `/api/sales/${id}`),
  create: (sale: any, items: any[]) => apiRequest("POST", "/api/sales", { sale, items }),
};

// Stock Entries
export const stockAPI = {
  list: (productId?: string) =>
    apiRequest("GET", `/api/stock-entries?${productId ? `productId=${productId}` : ""}`),
  create: (data: any) => apiRequest("POST", "/api/stock-entries", data),
};

// Payments
export const paymentsAPI = {
  list: (entityType: string, entityId: string) =>
    apiRequest("GET", `/api/payments?entityType=${entityType}&entityId=${entityId}`),
  create: (data: any) => apiRequest("POST", "/api/payments", data),
};

// Reminders
export const remindersAPI = {
  list: (status?: string) =>
    apiRequest("GET", `/api/reminders?${status ? `status=${status}` : ""}`),
  create: (data: any) => apiRequest("POST", "/api/reminders", data),
  update: (id: string, data: any) => apiRequest("PATCH", `/api/reminders/${id}`, data),
  delete: (id: string) => apiRequest("DELETE", `/api/reminders/${id}`),
};

// Settings
export const settingsAPI = {
  get: () => apiRequest("GET", "/api/settings"),
  update: (data: any) => apiRequest("PATCH", "/api/settings", data),
};
