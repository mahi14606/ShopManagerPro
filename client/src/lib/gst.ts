export interface GSTBreakdown {
  rate: number;
  cgst: number;
  sgst: number;
  igst: number;
  total: number;
}

export interface GSTCalculation {
  subtotal: number;
  cgstTotal: number;
  sgstTotal: number;
  igstTotal: number;
  grandTotal: number;
  breakdown: Record<number, GSTBreakdown>;
}

export function calculateGST(amount: number, gstRate: number): { cgst: number; sgst: number; igst: number } {
  const cgst = (amount * gstRate) / 2 / 100;
  const sgst = (amount * gstRate) / 2 / 100;
  return { cgst, sgst, igst: 0 };
}

export function calculateBillGST(items: any[]): GSTCalculation {
  const breakdown: Record<number, GSTBreakdown> = {};
  let subtotal = 0;
  let cgstTotal = 0;
  let sgstTotal = 0;
  let igstTotal = 0;

  for (const item of items) {
    const itemAmount = item.product.price * item.quantity;
    subtotal += itemAmount;
    const gst = calculateGST(itemAmount, item.product.gstRate);
    cgstTotal += gst.cgst;
    sgstTotal += gst.sgst;
    igstTotal += gst.igst;

    const rate = item.product.gstRate;
    if (!breakdown[rate]) {
      breakdown[rate] = { rate, cgst: 0, sgst: 0, igst: 0, total: 0 };
    }
    breakdown[rate].cgst += gst.cgst;
    breakdown[rate].sgst += gst.sgst;
    breakdown[rate].igst += gst.igst;
    breakdown[rate].total = breakdown[rate].cgst + breakdown[rate].sgst + breakdown[rate].igst;
  }

  return {
    subtotal,
    cgstTotal,
    sgstTotal,
    igstTotal,
    grandTotal: subtotal + cgstTotal + sgstTotal,
    breakdown,
  };
}
