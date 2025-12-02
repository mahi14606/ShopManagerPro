import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Phone, Building, CreditCard, Eye } from "lucide-react";

export interface Supplier {
  id: string;
  name: string;
  phone: string;
  company?: string;
  pendingAmount: number;
  lastPayment?: string;
  dueDate?: string;
}

interface SupplierCardProps {
  supplier: Supplier;
  onViewLedger: (supplier: Supplier) => void;
  onMakePayment: (supplier: Supplier) => void;
}

export default function SupplierCard({ supplier, onViewLedger, onMakePayment }: SupplierCardProps) {
  const initials = supplier.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
  const hasPending = supplier.pendingAmount > 0;
  const isOverdue = supplier.dueDate && new Date(supplier.dueDate) < new Date();

  return (
    <Card className="hover-elevate" data-testid={`supplier-card-${supplier.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Avatar>
            <AvatarFallback className="bg-secondary text-secondary-foreground">{initials}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="font-medium truncate">{supplier.name}</h4>
              {isOverdue && (
                <Badge variant="destructive" className="text-xs">Overdue</Badge>
              )}
            </div>
            <div className="flex flex-col gap-1 mt-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Phone className="h-3 w-3" />
                {supplier.phone}
              </span>
              {supplier.company && (
                <span className="flex items-center gap-1 truncate">
                  <Building className="h-3 w-3" />
                  {supplier.company}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Pending Amount</p>
              <p className={`font-medium tabular-nums ${hasPending ? 'text-orange-600 dark:text-orange-400' : 'text-green-600 dark:text-green-400'}`}>
                ₹{supplier.pendingAmount.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Due Date</p>
              <p className={`font-medium ${isOverdue ? 'text-red-600 dark:text-red-400' : ''}`}>
                {supplier.dueDate || "No dues"}
              </p>
            </div>
          </div>
          {supplier.lastPayment && (
            <p className="text-xs text-muted-foreground mt-2">
              Last payment: {supplier.lastPayment}
            </p>
          )}
        </div>

        <div className="flex gap-2 mt-3">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => onViewLedger(supplier)}
            data-testid={`btn-view-supplier-ledger-${supplier.id}`}
          >
            <Eye className="h-4 w-4 mr-1" />
            Ledger
          </Button>
          <Button
            size="sm"
            className="flex-1"
            onClick={() => onMakePayment(supplier)}
            disabled={!hasPending}
            data-testid={`btn-make-payment-${supplier.id}`}
          >
            <CreditCard className="h-4 w-4 mr-1" />
            Pay
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
