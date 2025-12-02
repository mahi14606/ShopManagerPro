import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Edit, Trash2, Shield, ShieldCheck, User } from "lucide-react";

export type UserRole = "admin" | "manager" | "cashier";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  lastLogin?: string;
}

interface UserRoleCardProps {
  user: UserProfile;
  onEdit: (user: UserProfile) => void;
  onDelete: (user: UserProfile) => void;
  currentUserId?: string;
}

const roleConfig = {
  admin: { label: "Admin", icon: ShieldCheck, className: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" },
  manager: { label: "Manager", icon: Shield, className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" },
  cashier: { label: "Cashier", icon: User, className: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" },
};

export default function UserRoleCard({ user, onEdit, onDelete, currentUserId }: UserRoleCardProps) {
  const initials = user.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
  const config = roleConfig[user.role];
  const Icon = config.icon;
  const isCurrentUser = user.id === currentUserId;

  return (
    <Card className="hover-elevate" data-testid={`user-card-${user.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Avatar>
            <AvatarFallback className={`${config.className}`}>{initials}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="font-medium truncate">{user.name}</h4>
              {isCurrentUser && (
                <Badge variant="secondary" className="text-xs">You</Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground truncate">{user.email}</p>
          </div>
          <Badge className={`${config.className} shrink-0`}>
            <Icon className="h-3 w-3 mr-1" />
            {config.label}
          </Badge>
        </div>

        <div className="mt-3 pt-3 border-t flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant={user.isActive ? "secondary" : "outline"}>
              {user.isActive ? "Active" : "Inactive"}
            </Badge>
            {user.lastLogin && (
              <span className="text-xs text-muted-foreground">
                Last login: {user.lastLogin}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onEdit(user)}
              data-testid={`btn-edit-user-${user.id}`}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onDelete(user)}
              disabled={isCurrentUser}
              className="text-destructive"
              data-testid={`btn-delete-user-${user.id}`}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
