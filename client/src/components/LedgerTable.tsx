import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

export interface LedgerEntry {
  id: string;
  date: string;
  description: string;
  type: "credit" | "debit";
  amount: number;
  balance: number;
}

interface LedgerTableProps {
  entityName: string;
  entries: LedgerEntry[];
  currentBalance: number;
}

export default function LedgerTable({ entityName, entries, currentBalance }: LedgerTableProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <CardTitle className="text-lg">{entityName} - Account Ledger</CardTitle>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Current Balance:</span>
            <Badge variant={currentBalance > 0 ? "destructive" : "secondary"} className="text-sm">
              ₹{Math.abs(currentBalance).toLocaleString()} {currentBalance > 0 ? "Dr" : currentBalance < 0 ? "Cr" : ""}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[400px]">
          <Table>
            <TableHeader className="sticky top-0 bg-background z-10">
              <TableRow>
                <TableHead className="w-[120px]">Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-right w-[120px]">Debit</TableHead>
                <TableHead className="text-right w-[120px]">Credit</TableHead>
                <TableHead className="text-right w-[140px]">Balance</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {entries.map((entry, index) => (
                <TableRow key={entry.id} data-testid={`ledger-row-${entry.id}`} className={index % 2 === 0 ? "" : "bg-muted/30"}>
                  <TableCell className="text-sm">{entry.date}</TableCell>
                  <TableCell className="text-sm">{entry.description}</TableCell>
                  <TableCell className="text-right tabular-nums text-sm text-red-600 dark:text-red-400">
                    {entry.type === "debit" ? `₹${entry.amount.toLocaleString()}` : ""}
                  </TableCell>
                  <TableCell className="text-right tabular-nums text-sm text-green-600 dark:text-green-400">
                    {entry.type === "credit" ? `₹${entry.amount.toLocaleString()}` : ""}
                  </TableCell>
                  <TableCell className="text-right tabular-nums text-sm font-medium">
                    ₹{Math.abs(entry.balance).toLocaleString()} {entry.balance > 0 ? "Dr" : entry.balance < 0 ? "Cr" : ""}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
