import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Printer, Download, X } from "lucide-react";
import type { CartItem } from "./CartSummary";

interface BillPreviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  billNumber: string;
  date: string;
  items: CartItem[];
  customerName?: string;
  paymentMethod: "cash" | "credit";
  onPrint: () => void;
  onDownload: () => void;
}

export default function BillPreviewDialog({
  open,
  onOpenChange,
  billNumber,
  date,
  items,
  customerName,
  paymentMethod,
  onPrint,
  onDownload,
}: BillPreviewDialogProps) {
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  
  const gstBreakdown = items.reduce((acc, item) => {
    const itemTotal = item.product.price * item.quantity;
    const gstAmount = (itemTotal * item.product.gstRate) / 100;
    const rate = item.product.gstRate;
    if (!acc[rate]) acc[rate] = { cgst: 0, sgst: 0 };
    acc[rate].cgst += gstAmount / 2;
    acc[rate].sgst += gstAmount / 2;
    return acc;
  }, {} as Record<number, { cgst: number; sgst: number }>);

  const totalGst = Object.values(gstBreakdown).reduce((sum, val) => sum + val.cgst + val.sgst, 0);
  const grandTotal = subtotal + totalGst;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-center justify-between gap-2">
            <DialogTitle>Bill Preview</DialogTitle>
            <Badge variant={paymentMethod === "cash" ? "secondary" : "outline"}>
              {paymentMethod === "cash" ? "Cash" : "Credit"}
            </Badge>
          </div>
        </DialogHeader>
        
        <div className="border rounded-md p-4 bg-background">
          <div className="text-center mb-4">
            <h3 className="font-semibold text-lg">ShopManager Store</h3>
            <p className="text-sm text-muted-foreground">123 Main Street, City</p>
            <p className="text-sm text-muted-foreground">GSTIN: 29XXXXX1234X1Z5</p>
          </div>

          <Separator className="my-3" />

          <div className="flex justify-between text-sm mb-3">
            <div>
              <p><span className="text-muted-foreground">Bill No:</span> {billNumber}</p>
              <p><span className="text-muted-foreground">Date:</span> {date}</p>
            </div>
            {customerName && (
              <div className="text-right">
                <p className="text-muted-foreground">Customer:</p>
                <p className="font-medium">{customerName}</p>
              </div>
            )}
          </div>

          <Separator className="my-3" />

          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Item</th>
                <th className="text-right py-2">Qty</th>
                <th className="text-right py-2">Rate</th>
                <th className="text-right py-2">Amount</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.product.id} className="border-b border-dashed">
                  <td className="py-2">{item.product.name}</td>
                  <td className="text-right py-2 tabular-nums">{item.quantity}</td>
                  <td className="text-right py-2 tabular-nums">₹{item.product.price}</td>
                  <td className="text-right py-2 tabular-nums">₹{(item.product.price * item.quantity).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-4 space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="tabular-nums">₹{subtotal.toLocaleString()}</span>
            </div>
            {Object.entries(gstBreakdown).map(([rate, values]) => (
              Number(rate) > 0 && (
                <div key={rate}>
                  <div className="flex justify-between text-muted-foreground">
                    <span>CGST ({Number(rate) / 2}%)</span>
                    <span className="tabular-nums">₹{values.cgst.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>SGST ({Number(rate) / 2}%)</span>
                    <span className="tabular-nums">₹{values.sgst.toFixed(2)}</span>
                  </div>
                </div>
              )
            ))}
            <Separator className="my-2" />
            <div className="flex justify-between font-semibold text-base">
              <span>Grand Total</span>
              <span className="tabular-nums">₹{grandTotal.toFixed(2)}</span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t text-center text-xs text-muted-foreground">
            <p>Thank you for shopping with us!</p>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            <X className="h-4 w-4 mr-1" />
            Close
          </Button>
          <Button variant="outline" onClick={onDownload} data-testid="btn-download-bill">
            <Download className="h-4 w-4 mr-1" />
            Download
          </Button>
          <Button onClick={onPrint} data-testid="btn-print-bill">
            <Printer className="h-4 w-4 mr-1" />
            Print
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
