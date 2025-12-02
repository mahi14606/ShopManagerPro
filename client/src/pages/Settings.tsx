import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import SyncStatus from "@/components/SyncStatus";
import { Save, RefreshCw, Store, FileText, Cloud } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { settingsAPI, apiRequest } from "@/lib/api";

export default function Settings() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [shopName, setShopName] = useState("ShopManager Store");
  const [shopAddress, setShopAddress] = useState("123 Main Street, City");
  const [gstin, setGstin] = useState("29XXXXX1234X1Z5");
  const [phone, setPhone] = useState("9876543210");
  const [autoSync, setAutoSync] = useState(true);
  const [lowStockAlert, setLowStockAlert] = useState(true);
  const [lowStockThreshold, setLowStockThreshold] = useState("10");
  const [creditReminder, setCreditReminder] = useState(true);

  const { data: settings } = useQuery({
    queryKey: ["/api/settings"],
    queryFn: () => settingsAPI.get(),
    onSuccess: (data: any) => {
      if (data) {
        setShopName(data.shopName || "ShopManager Store");
        setShopAddress(data.shopAddress || "");
        setGstin(data.gstin || "");
        setPhone(data.phone || "");
        setAutoSync(data.autoSync ?? true);
        setLowStockAlert(data.lowStockAlert ?? true);
        setLowStockThreshold(data.lowStockThreshold?.toString() || "10");
        setCreditReminder(data.creditReminder ?? true);
      }
    },
  });

  const saveSettingsMutation = useMutation({
    mutationFn: () => settingsAPI.update({
      shopName,
      shopAddress,
      gstin,
      phone,
      autoSync,
      lowStockAlert,
      lowStockThreshold: parseInt(lowStockThreshold),
      creditReminder,
    }),
    onSuccess: () => {
      toast({ title: "Settings Saved", description: "Your settings have been saved successfully." });
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
    },
  });

  const syncMutation = useMutation({
    mutationFn: () => apiRequest("POST", "/api/sync", {}),
    onSuccess: () => {
      toast({ title: "Syncing...", description: "Data is being synced with Google Sheets." });
    },
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold">Settings</h1>
          <p className="text-muted-foreground">Configure your shop and application settings.</p>
        </div>
        <div className="flex items-center gap-2">
          <SyncStatus status="synced" lastSyncTime="5 min ago" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Store className="h-5 w-5" />
              <CardTitle className="text-lg">Shop Details</CardTitle>
            </div>
            <CardDescription>Configure your shop information for bills and invoices.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="shopName">Shop Name</Label>
              <Input
                id="shopName"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                placeholder="Enter shop name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="shopAddress">Address</Label>
              <Input
                id="shopAddress"
                value={shopAddress}
                onChange={(e) => setShopAddress(e.target.value)}
                placeholder="Enter shop address"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="gstin">GSTIN</Label>
                <Input
                  id="gstin"
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value)}
                  placeholder="Enter GSTIN"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="shopPhone">Phone</Label>
                <Input
                  id="shopPhone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter phone"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Cloud className="h-5 w-5" />
              <CardTitle className="text-lg">Google Sheets Sync</CardTitle>
            </div>
            <CardDescription>Configure real-time data backup to Google Sheets.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto Sync</Label>
                <p className="text-sm text-muted-foreground">Automatically sync data to Google Sheets</p>
              </div>
              <Switch checked={autoSync} onCheckedChange={setAutoSync} />
            </div>
            <Separator />
            <div className="space-y-2">
              <Label>Sync Status</Label>
              <div className="flex items-center gap-2">
                <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                  Connected
                </Badge>
                <span className="text-sm text-muted-foreground">Last synced: 5 min ago</span>
              </div>
            </div>
            <Button variant="outline" onClick={() => syncMutation.mutate()} className="w-full">
              <RefreshCw className="h-4 w-4 mr-2" />
              Sync Now
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              <CardTitle className="text-lg">Inventory Settings</CardTitle>
            </div>
            <CardDescription>Configure inventory alerts and thresholds.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Low Stock Alerts</Label>
                <p className="text-sm text-muted-foreground">Get notified when stock is low</p>
              </div>
              <Switch checked={lowStockAlert} onCheckedChange={setLowStockAlert} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="threshold">Low Stock Threshold</Label>
              <Input
                id="threshold"
                type="number"
                value={lowStockThreshold}
                onChange={(e) => setLowStockThreshold(e.target.value)}
                disabled={!lowStockAlert}
              />
              <p className="text-xs text-muted-foreground">Alert when stock falls below this quantity</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Credit & Payment Settings</CardTitle>
            <CardDescription>Configure credit reminders and payment notifications.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Credit Reminders</Label>
                <p className="text-sm text-muted-foreground">Show reminders for pending collections</p>
              </div>
              <Switch checked={creditReminder} onCheckedChange={setCreditReminder} />
            </div>
            <Separator />
            <div className="p-3 rounded-md bg-muted/50">
              <p className="text-sm font-medium">Reminder Schedule</p>
              <p className="text-xs text-muted-foreground mt-1">
                Reminders are shown 3 days before due date, on due date, and daily after overdue.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button onClick={() => saveSettingsMutation.mutate()} data-testid="btn-save-settings">
          <Save className="h-4 w-4 mr-2" />
          Save Settings
        </Button>
      </div>
    </div>
  );
}
