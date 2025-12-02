import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Phone, Mail, CreditCard, Eye } from "lucide-react";

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  creditLimit: number;
  currentBalance: number;
  lastTransaction?: string;
}

interface CustomerCardProps {
  customer: Customer;
  onViewLedger: (customer: Customer) => void;
  onRecordPayment: (customer: Customer) => void;
}

export default function CustomerCard({ customer, onViewLedger, onRecordPayment }: CustomerCardProps) {
  const initials = customer.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
  const hasOutstanding = customer.currentBalance > 0;
  const isOverLimit = customer.currentBalance > customer.creditLimit;

  return (
    <Card className="hover-elevate" data-testid={`customer-card-${customer.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Avatar>
            <AvatarFallback className="bg-primary/10 text-primary">{initials}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="font-medium truncate">{customer.name}</h4>
              {isOverLimit && (
                <Badge variant="destructive" className="text-xs">Over Limit</Badge>
              )}
            </div>
            <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Phone className="h-3 w-3" />
                {customer.phone}
              </span>
              {customer.email && (
                <span className="flex items-center gap-1 truncate">
                  <Mail className="h-3 w-3" />
                  {customer.email}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Credit Limit</p>
              <p className="font-medium tabular-nums">₹{customer.creditLimit.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Outstanding</p>
              <p className={`font-medium tabular-nums ${hasOutstanding ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                ₹{customer.currentBalance.toLocaleString()}
              </p>
            </div>
          </div>
          {customer.lastTransaction && (
            <p className="text-xs text-muted-foreground mt-2">
              Last transaction: {customer.lastTransaction}
            </p>
          )}
        </div>

        <div className="flex gap-2 mt-3">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => onViewLedger(customer)}
            data-testid={`btn-view-ledger-${customer.id}`}
          >
            <Eye className="h-4 w-4 mr-1" />
            Ledger
          </Button>
          <Button
            size="sm"
            className="flex-1"
            onClick={() => onRecordPayment(customer)}
            disabled={!hasOutstanding}
            data-testid={`btn-record-payment-${customer.id}`}
          >
            <CreditCard className="h-4 w-4 mr-1" />
            Payment
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
