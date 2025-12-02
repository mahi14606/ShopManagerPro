import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import UserRoleCard, { type UserProfile, type UserRole } from "@/components/UserRoleCard";
import { UserPlus, Shield, ShieldCheck, User, Check, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// todo: remove mock functionality
const initialUsers: UserProfile[] = [
  { id: "1", name: "Rajesh Kumar", email: "rajesh@shop.com", role: "admin", isActive: true, lastLogin: "2 hours ago" },
  { id: "2", name: "Priya Sharma", email: "priya@shop.com", role: "manager", isActive: true, lastLogin: "1 day ago" },
  { id: "3", name: "Amit Singh", email: "amit@shop.com", role: "cashier", isActive: true, lastLogin: "5 hours ago" },
  { id: "4", name: "Neha Gupta", email: "neha@shop.com", role: "cashier", isActive: false, lastLogin: "2 weeks ago" },
];

const permissions = [
  { name: "Dashboard Access", admin: true, manager: true, cashier: true },
  { name: "Point of Sale", admin: true, manager: true, cashier: true },
  { name: "Inventory Management", admin: true, manager: true, cashier: false },
  { name: "Add/Edit Products", admin: true, manager: true, cashier: false },
  { name: "Customer Management", admin: true, manager: true, cashier: true },
  { name: "Supplier Management", admin: true, manager: true, cashier: false },
  { name: "View Reports", admin: true, manager: true, cashier: false },
  { name: "Export Reports", admin: true, manager: true, cashier: false },
  { name: "User Management", admin: true, manager: false, cashier: false },
  { name: "Settings", admin: true, manager: false, cashier: false },
];

export default function Users() {
  const { toast } = useToast();
  const [users, setUsers] = useState(initialUsers);
  const [showAddUser, setShowAddUser] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "" as UserRole | "",
    password: "",
  });

  const handleAddUser = () => {
    if (!formData.name || !formData.email || !formData.role || !formData.password) return;
    const newUser: UserProfile = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      role: formData.role as UserRole,
      isActive: true,
    };
    setUsers((prev) => [...prev, newUser]);
    setFormData({ name: "", email: "", role: "", password: "" });
    setShowAddUser(false);
    toast({
      title: "User Added",
      description: `${formData.name} has been added as ${formData.role}.`,
    });
  };

  const handleDeleteUser = (user: UserProfile) => {
    setUsers((prev) => prev.filter((u) => u.id !== user.id));
    toast({
      title: "User Deleted",
      description: `${user.name} has been removed.`,
    });
  };

  const handleToggleStatus = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId ? { ...u, isActive: !u.isActive } : u
      )
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold">User Management</h1>
          <p className="text-muted-foreground">Manage user accounts and permissions.</p>
        </div>
        <Button onClick={() => setShowAddUser(true)} data-testid="btn-add-user">
          <UserPlus className="h-4 w-4 mr-2" />
          Add User
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {users.map((user) => (
          <UserRoleCard
            key={user.id}
            user={user}
            onEdit={(u) => toast({ title: "Edit User", description: `Editing ${u.name}` })}
            onDelete={handleDeleteUser}
            currentUserId="1"
          />
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Role Permissions</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Permission</TableHead>
                <TableHead className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    <ShieldCheck className="h-4 w-4" />
                    Admin
                  </div>
                </TableHead>
                <TableHead className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    <Shield className="h-4 w-4" />
                    Manager
                  </div>
                </TableHead>
                <TableHead className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    <User className="h-4 w-4" />
                    Cashier
                  </div>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {permissions.map((perm, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{perm.name}</TableCell>
                  <TableCell className="text-center">
                    {perm.admin ? (
                      <Check className="h-4 w-4 text-green-600 dark:text-green-400 mx-auto" />
                    ) : (
                      <X className="h-4 w-4 text-muted-foreground mx-auto" />
                    )}
                  </TableCell>
                  <TableCell className="text-center">
                    {perm.manager ? (
                      <Check className="h-4 w-4 text-green-600 dark:text-green-400 mx-auto" />
                    ) : (
                      <X className="h-4 w-4 text-muted-foreground mx-auto" />
                    )}
                  </TableCell>
                  <TableCell className="text-center">
                    {perm.cashier ? (
                      <Check className="h-4 w-4 text-green-600 dark:text-green-400 mx-auto" />
                    ) : (
                      <X className="h-4 w-4 text-muted-foreground mx-auto" />
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={showAddUser} onOpenChange={setShowAddUser}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add New User</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="userName">Full Name</Label>
              <Input
                id="userName"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter full name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="userEmail">Email</Label>
              <Input
                id="userEmail"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="email@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label>Role</Label>
              <Select value={formData.role} onValueChange={(v) => setFormData({ ...formData, role: v as UserRole })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="manager">Manager</SelectItem>
                  <SelectItem value="cashier">Cashier</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="userPassword">Password</Label>
              <Input
                id="userPassword"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Enter password"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddUser(false)}>Cancel</Button>
            <Button 
              onClick={handleAddUser} 
              disabled={!formData.name || !formData.email || !formData.role || !formData.password}
            >
              Add User
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
