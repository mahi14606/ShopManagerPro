import SalesReportCard from "../SalesReportCard";

const mockChartData = [
  { name: "Mon", sales: 24500 },
  { name: "Tue", sales: 31200 },
  { name: "Wed", sales: 28900 },
  { name: "Thu", sales: 35600 },
  { name: "Fri", sales: 42100 },
  { name: "Sat", sales: 58400 },
  { name: "Sun", sales: 21300 },
];

const mockPaymentBreakdown = [
  { name: "Cash", value: 145000, color: "hsl(210, 85%, 45%)" },
  { name: "Credit", value: 87000, color: "hsl(160, 75%, 40%)" },
  { name: "UPI", value: 10000, color: "hsl(30, 85%, 50%)" },
];

export default function SalesReportCardExample() {
  return (
    <SalesReportCard
      title="Weekly Sales Report"
      period="Jan 8 - Jan 14, 2024"
      totalSales={242000}
      totalTransactions={186}
      chartData={mockChartData}
      paymentBreakdown={mockPaymentBreakdown}
      onExport={() => console.log("Exporting report...")}
      onChangePeriod={() => console.log("Changing period...")}
    />
  );
}
