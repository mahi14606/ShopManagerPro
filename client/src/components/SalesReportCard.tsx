import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Calendar } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

interface SalesData {
  name: string;
  sales: number;
}

interface PaymentBreakdown {
  name: string;
  value: number;
  color: string;
}

interface SalesReportCardProps {
  title: string;
  period: string;
  totalSales: number;
  totalTransactions: number;
  chartData: SalesData[];
  paymentBreakdown: PaymentBreakdown[];
  onExport: () => void;
  onChangePeriod: () => void;
}

export default function SalesReportCard({
  title,
  period,
  totalSales,
  totalTransactions,
  chartData,
  paymentBreakdown,
  onExport,
  onChangePeriod,
}: SalesReportCardProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <CardTitle className="text-lg">{title}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">{period}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={onChangePeriod} data-testid="btn-change-period">
              <Calendar className="h-4 w-4 mr-1" />
              Change Period
            </Button>
            <Button size="sm" onClick={onExport} data-testid="btn-export-report">
              <Download className="h-4 w-4 mr-1" />
              Export
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="p-4 rounded-md bg-muted/50">
            <p className="text-sm text-muted-foreground">Total Sales</p>
            <p className="text-2xl font-semibold tabular-nums">₹{totalSales.toLocaleString()}</p>
          </div>
          <div className="p-4 rounded-md bg-muted/50">
            <p className="text-sm text-muted-foreground">Total Transactions</p>
            <p className="text-2xl font-semibold tabular-nums">{totalTransactions}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <h4 className="text-sm font-medium mb-3">Sales Trend</h4>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" className="text-xs" />
                  <YAxis className="text-xs" tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`} />
                  <Tooltip 
                    formatter={(value: number) => [`₹${value.toLocaleString()}`, "Sales"]}
                    contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}
                  />
                  <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-3">Payment Methods</h4>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={paymentBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {paymentBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => [`₹${value.toLocaleString()}`, ""]} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-2 mt-2 justify-center">
              {paymentBreakdown.map((item, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  <span className="w-2 h-2 rounded-full mr-1" style={{ backgroundColor: item.color }} />
                  {item.name}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
