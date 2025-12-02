import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Package, CreditCard, ArrowDownLeft, ArrowUpRight } from "lucide-react";

export interface ActivityItem {
  id: string;
  type: "sale" | "stock" | "payment_received" | "payment_made";
  description: string;
  amount?: number;
  timestamp: string;
}

interface RecentActivityProps {
  activities: ActivityItem[];
}

const iconMap = {
  sale: <ShoppingCart className="h-4 w-4" />,
  stock: <Package className="h-4 w-4" />,
  payment_received: <ArrowDownLeft className="h-4 w-4" />,
  payment_made: <ArrowUpRight className="h-4 w-4" />,
};

const typeLabels = {
  sale: "Sale",
  stock: "Stock",
  payment_received: "Received",
  payment_made: "Payment",
};

export default function RecentActivity({ activities }: RecentActivityProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[300px] px-4 pb-4">
          <div className="space-y-3">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-3 p-3 rounded-md bg-muted/50 hover-elevate"
                data-testid={`activity-item-${activity.id}`}
              >
                <div className={`p-2 rounded-md shrink-0 ${
                  activity.type === "sale" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" :
                  activity.type === "stock" ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" :
                  activity.type === "payment_received" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" :
                  "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400"
                }`}>
                  {iconMap[activity.type]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="secondary" className="text-xs">
                      {typeLabels[activity.type]}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{activity.timestamp}</span>
                  </div>
                  <p className="text-sm mt-1 truncate">{activity.description}</p>
                </div>
                {activity.amount !== undefined && (
                  <span className={`text-sm font-medium tabular-nums shrink-0 ${
                    activity.type === "payment_received" || activity.type === "sale"
                      ? "text-green-600 dark:text-green-400"
                      : "text-foreground"
                  }`}>
                    {activity.type === "payment_received" || activity.type === "sale" ? "+" : ""}₹{activity.amount.toLocaleString()}
                  </span>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
