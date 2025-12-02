import LedgerTable, { type LedgerEntry } from "../LedgerTable";

const mockEntries: LedgerEntry[] = [
  { id: "1", date: "Jan 01, 2024", description: "Opening Balance", type: "debit", amount: 5000, balance: 5000 },
  { id: "2", date: "Jan 05, 2024", description: "Invoice #INV-001 - Purchase", type: "debit", amount: 8500, balance: 13500 },
  { id: "3", date: "Jan 10, 2024", description: "Payment Received - Cash", type: "credit", amount: 5000, balance: 8500 },
  { id: "4", date: "Jan 12, 2024", description: "Invoice #INV-002 - Purchase", type: "debit", amount: 4000, balance: 12500 },
  { id: "5", date: "Jan 15, 2024", description: "Payment Received - UPI", type: "credit", amount: 8000, balance: 4500 },
  { id: "6", date: "Jan 18, 2024", description: "Invoice #INV-003 - Purchase", type: "debit", amount: 8000, balance: 12500 },
];

export default function LedgerTableExample() {
  return <LedgerTable entityName="Rahul Sharma" entries={mockEntries} currentBalance={12500} />;
}
