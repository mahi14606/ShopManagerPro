import UserRoleCard, { type UserProfile } from "../UserRoleCard";

const mockUsers: UserProfile[] = [
  { id: "1", name: "Rajesh Kumar", email: "rajesh@shop.com", role: "admin", isActive: true, lastLogin: "2 hours ago" },
  { id: "2", name: "Priya Sharma", email: "priya@shop.com", role: "manager", isActive: true, lastLogin: "1 day ago" },
  { id: "3", name: "Amit Singh", email: "amit@shop.com", role: "cashier", isActive: true, lastLogin: "5 hours ago" },
  { id: "4", name: "Neha Gupta", email: "neha@shop.com", role: "cashier", isActive: false, lastLogin: "2 weeks ago" },
];

export default function UserRoleCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {mockUsers.map((user) => (
        <UserRoleCard
          key={user.id}
          user={user}
          onEdit={(u) => console.log("Edit user:", u.name)}
          onDelete={(u) => console.log("Delete user:", u.name)}
          currentUserId="1"
        />
      ))}
    </div>
  );
}
