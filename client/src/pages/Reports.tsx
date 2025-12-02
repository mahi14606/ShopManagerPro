import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import SalesReportCard from "@/components/SalesReportCard";
import { Calendar, Download, FileSpreadsheet } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// todo: remove mock functionality
const dailyChartData = [
  { name: "Mon", sales: 24500 },
  { name: "Tue", sales: 31200 },
  { name: "Wed", sales: 28900 },
  { name: "Thu", sales: 35600 },
  { name: "Fri", sales: 42100 },
  { name: "Sat", sales: 58400 },
  { name: "Sun", sales: 21300 },
];

const monthlyChartData = [
  { name: "Week 1", sales: 145000 },
  { name: "Week 2", sales: 168000 },
  { name: "Week 3", sales: 152000 },
  { name: "Week 4", sales: 189000 },
];

const annualChartData = [
  { name: "Jan", sales: 654000 },
  { name: "Feb", sales: 589000 },
  { name: "Mar", sales: 712000 },
  { name: "Apr", sales: 678000 },
  { name: "May", sales: 745000 },
  { name: "Jun", sales: 698000 },
];

const paymentBreakdown = [
  { name: "Cash", value: 145000, color: "hsl(210, 85%, 45%)" },
  { name: "Credit", value: 87000, color: "hsl(160, 75%, 40%)" },
  { name: "UPI", value: 10000, color: "hsl(30, 85%, 50%)" },
];

const topProducts = [
  { name: "Basmati Rice Premium", qty: 125, revenue: 150000 },
  { name: "Fortune Refined Oil 5L", qty: 89, revenue: 66750 },
  { name: "Aashirvaad Atta 10kg", qty: 156, revenue: 70200 },
  { name: "Sugar 1kg", qty: 320, revenue: 14400 },
  { name: "Toor Dal 1kg", qty: 95, revenue: 13300 },
];

const gstSummary = [
  { rate: "0%", taxableAmount: 85000, cgst: 0, sgst: 0, total: 0 },
  { rate: "5%", taxableAmount: 120000, cgst: 3000, sgst: 3000, total: 6000 },
  { rate: "12%", taxableAmount: 25000, cgst: 1500, sgst: 1500, total: 3000 },
  { rate: "18%", taxableAmount: 12000, cgst: 1080, sgst: 1080, total: 2160 },
];

export default function Reports() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("daily");

  const handleExport = (type: string) => {
    toast({
      title: "Exporting Report",
      description: `${type} report is being generated as Excel file.`,
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold">Reports</h1>
          <p className="text-muted-foreground">View and export your sales and GST reports.</p>
        </div>
        <Button onClick={() => handleExport("Complete")} data-testid="btn-export-all">
          <FileSpreadsheet className="h-4 w-4 mr-2" />
          Export All Reports
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="daily">Daily</TabsTrigger>
          <TabsTrigger value="weekly">Weekly</TabsTrigger>
          <TabsTrigger value="monthly">Monthly</TabsTrigger>
          <TabsTrigger value="annual">Annual</TabsTrigger>
        </TabsList>

        <TabsContent value="daily" className="mt-6 space-y-6">
          <SalesReportCard
            title="Daily Sales Report"
            period="Today - Jan 15, 2024"
            totalSales={24500}
            totalTransactions={32}
            chartData={dailyChartData.slice(0, 1).map(d => ({ name: "Today", sales: d.sales }))}
            paymentBreakdown={paymentBreakdown}
            onExport={() => handleExport("Daily")}
            onChangePeriod={() => toast({ title: "Select Date", description: "Date picker would open here." })}
          />
        </TabsContent>

        <TabsContent value="weekly" className="mt-6 space-y-6">
          <SalesReportCard
            title="Weekly Sales Report"
            period="Jan 8 - Jan 14, 2024"
            totalSales={242000}
            totalTransactions={186}
            chartData={dailyChartData}
            paymentBreakdown={paymentBreakdown}
            onExport={() => handleExport("Weekly")}
            onChangePeriod={() => toast({ title: "Select Week", description: "Week picker would open here." })}
          />
        </TabsContent>

        <TabsContent value="monthly" className="mt-6 space-y-6">
          <SalesReportCard
            title="Monthly Sales Report"
            period="January 2024"
            totalSales={654000}
            totalTransactions={892}
            chartData={monthlyChartData}
            paymentBreakdown={paymentBreakdown}
            onExport={() => handleExport("Monthly")}
            onChangePeriod={() => toast({ title: "Select Month", description: "Month picker would open here." })}
          />
        </TabsContent>

        <TabsContent value="annual" className="mt-6 space-y-6">
          <SalesReportCard
            title="Annual Sales Report"
            period="Year 2024"
            totalSales={4076000}
            totalTransactions={5234}
            chartData={annualChartData}
            paymentBreakdown={paymentBreakdown}
            onExport={() => handleExport("Annual")}
            onChangePeriod={() => toast({ title: "Select Year", description: "Year picker would open here." })}
          />
        </TabsContent>
      </Tabs>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-lg">Top Selling Products</CardTitle>
              <Button variant="outline" size="sm" onClick={() => handleExport("Top Products")}>
                <Download className="h-4 w-4 mr-1" />
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead className="text-right">Qty Sold</TableHead>
                  <TableHead className="text-right">Revenue</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topProducts.map((product, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell className="text-right tabular-nums">{product.qty}</TableCell>
                    <TableCell className="text-right tabular-nums">₹{product.revenue.toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-lg">GST Summary</CardTitle>
              <Button variant="outline" size="sm" onClick={() => handleExport("GST Summary")}>
                <Download className="h-4 w-4 mr-1" />
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>GST Rate</TableHead>
                  <TableHead className="text-right">Taxable</TableHead>
                  <TableHead className="text-right">CGST</TableHead>
                  <TableHead className="text-right">SGST</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {gstSummary.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{row.rate}</TableCell>
                    <TableCell className="text-right tabular-nums">₹{row.taxableAmount.toLocaleString()}</TableCell>
                    <TableCell className="text-right tabular-nums">₹{row.cgst.toLocaleString()}</TableCell>
                    <TableCell className="text-right tabular-nums">₹{row.sgst.toLocaleString()}</TableCell>
                    <TableCell className="text-right tabular-nums font-medium">₹{row.total.toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
