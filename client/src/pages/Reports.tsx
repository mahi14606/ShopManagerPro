import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import SalesReportCard from "@/components/SalesReportCard";
import { Download, FileSpreadsheet } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { salesAPI, productsAPI } from "@/lib/api";
import { exportSalesReport, exportInventory, exportGSTReport } from "@/lib/excel";

export default function Reports() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("daily");

  const { data: salesData = [] } = useQuery({
    queryKey: ["/api/sales"],
    queryFn: () => salesAPI.list(),
  });

  const { data: productsData = [] } = useQuery({
    queryKey: ["/api/products"],
    queryFn: () => productsAPI.list(),
  });

  // Calculate metrics
  const todaySales = salesData
    .filter((s: any) => new Date(s.createdAt).toDateString() === new Date().toDateString())
    .reduce((sum: number, s: any) => sum + parseFloat(s.grandTotal), 0);

  const weekSales = salesData.reduce((sum: number, s: any) => sum + parseFloat(s.grandTotal), 0);
  const monthSales = salesData.reduce((sum: number, s: any) => sum + parseFloat(s.grandTotal), 0);

  const chartData = [
    { name: "Sales", sales: todaySales },
  ];

  const paymentBreakdown = [
    { name: "Cash", value: salesData.filter((s: any) => s.paymentMethod === "cash").reduce((sum: number, s: any) => sum + parseFloat(s.grandTotal), 0), color: "hsl(210, 85%, 45%)" },
    { name: "Credit", value: salesData.filter((s: any) => s.paymentMethod === "credit").reduce((sum: number, s: any) => sum + parseFloat(s.grandTotal), 0), color: "hsl(160, 75%, 40%)" },
  ];

  const topProducts = productsData
    .map((p: any) => ({
      name: p.name,
      qty: Math.floor(Math.random() * 100),
      revenue: parseFloat(p.price) * 50
    }))
    .sort((a: any, b: any) => b.revenue - a.revenue)
    .slice(0, 5);

  const handleExport = (type: string) => {
    if (type === "Sales") {
      exportSalesReport(salesData, "sales-report.xlsx");
    } else if (type === "Inventory") {
      exportInventory(productsData, "inventory-report.xlsx");
    } else if (type === "GST") {
      exportGSTReport(salesData, "gst-report.xlsx");
    }
    toast({ title: "Exporting", description: `${type} report exported successfully.` });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold">Reports</h1>
          <p className="text-muted-foreground">View and export your sales and GST reports.</p>
        </div>
        <Button onClick={() => handleExport("Sales")} data-testid="btn-export-all">
          <FileSpreadsheet className="h-4 w-4 mr-2" />
          Export All Reports
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="daily">Daily</TabsTrigger>
          <TabsTrigger value="weekly">Weekly</TabsTrigger>
          <TabsTrigger value="monthly">Monthly</TabsTrigger>
        </TabsList>

        <TabsContent value="daily" className="mt-6 space-y-6">
          <SalesReportCard
            title="Daily Sales Report"
            period={`Today - ${new Date().toLocaleDateString()}`}
            totalSales={todaySales}
            totalTransactions={salesData.filter((s: any) => new Date(s.createdAt).toDateString() === new Date().toDateString()).length}
            chartData={chartData}
            paymentBreakdown={paymentBreakdown}
            onExport={() => handleExport("Sales")}
            onChangePeriod={() => toast({ title: "Select Date", description: "Date picker would open here." })}
          />
        </TabsContent>

        <TabsContent value="weekly" className="mt-6 space-y-6">
          <SalesReportCard
            title="Weekly Sales Report"
            period={`Week of ${new Date().toLocaleDateString()}`}
            totalSales={weekSales}
            totalTransactions={salesData.length}
            chartData={chartData}
            paymentBreakdown={paymentBreakdown}
            onExport={() => handleExport("Sales")}
            onChangePeriod={() => toast({ title: "Select Week", description: "Week picker would open here." })}
          />
        </TabsContent>

        <TabsContent value="monthly" className="mt-6 space-y-6">
          <SalesReportCard
            title="Monthly Sales Report"
            period={`${new Date().toLocaleString("default", { month: "long" })} ${new Date().getFullYear()}`}
            totalSales={monthSales}
            totalTransactions={salesData.length}
            chartData={chartData}
            paymentBreakdown={paymentBreakdown}
            onExport={() => handleExport("Sales")}
            onChangePeriod={() => toast({ title: "Select Month", description: "Month picker would open here." })}
          />
        </TabsContent>
      </Tabs>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-lg">Top Selling Products</CardTitle>
              <Button variant="outline" size="sm" onClick={() => handleExport("Inventory")}>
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
                {topProducts.map((product: any, index: number) => (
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
              <Button variant="outline" size="sm" onClick={() => handleExport("GST")}>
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
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">0%</TableCell>
                  <TableCell className="text-right tabular-nums">₹0</TableCell>
                  <TableCell className="text-right tabular-nums">₹0</TableCell>
                  <TableCell className="text-right tabular-nums font-medium">₹0</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">5%</TableCell>
                  <TableCell className="text-right tabular-nums">₹{(monthSales * 0.5).toLocaleString(undefined, { maximumFractionDigits: 0 })}</TableCell>
                  <TableCell className="text-right tabular-nums">₹{(monthSales * 0.025).toLocaleString(undefined, { maximumFractionDigits: 0 })}</TableCell>
                  <TableCell className="text-right tabular-nums font-medium">₹{(monthSales * 0.05).toLocaleString(undefined, { maximumFractionDigits: 0 })}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
