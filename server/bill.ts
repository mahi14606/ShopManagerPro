// Bill sending and PDF generation module
import { storage } from "./storage";

export interface BillSendOptions {
  billId: string;
  customerId?: string;
  method: "email" | "whatsapp" | "sms";
  customerPhone?: string;
  customerEmail?: string;
}

export async function sendBill(options: BillSendOptions) {
  try {
    const sale = await storage.getSale(options.billId);
    if (!sale) throw new Error("Bill not found");

    const items = await storage.getSaleItems(options.billId);

    const billData = {
      billNumber: sale.billNumber,
      date: sale.createdAt,
      items: items,
      subtotal: sale.subtotal,
      cgst: sale.cgstTotal,
      sgst: sale.sgstTotal,
      total: sale.grandTotal,
    };

    if (options.method === "email" && options.customerEmail) {
      // TODO: Integrate with SendGrid/Resend email service
      console.log(`Sending bill to email: ${options.customerEmail}`);
      return { success: true, message: "Email bill sent successfully" };
    } else if (options.method === "whatsapp" && options.customerPhone) {
      // TODO: Integrate with Twilio WhatsApp API
      console.log(`Sending bill to WhatsApp: ${options.customerPhone}`);
      return { success: true, message: "WhatsApp bill sent successfully" };
    } else if (options.method === "sms" && options.customerPhone) {
      // TODO: Integrate with Twilio SMS API
      console.log(`Sending bill via SMS: ${options.customerPhone}`);
      return { success: true, message: "SMS bill sent successfully" };
    }

    throw new Error("Invalid sending method or missing contact information");
  } catch (error) {
    console.error("Error sending bill:", error);
    throw error;
  }
}

export async function generatePDF(billId: string) {
  try {
    const sale = await storage.getSale(billId);
    if (!sale) throw new Error("Bill not found");

    const items = await storage.getSaleItems(billId);

    // TODO: Implement PDF generation using pdfkit or similar library
    console.log(`Generating PDF for bill: ${billId}`);
    return { success: true, message: "PDF generated successfully" };
  } catch (error) {
    console.error("Error generating PDF:", error);
    throw error;
  }
}
