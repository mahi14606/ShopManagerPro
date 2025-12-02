import { Card, CardContent } from "@/components/ui/card";

interface QuickActionCardProps {
  title: string;
  icon: React.ReactNode;
  onClick: () => void;
  variant?: "default" | "primary";
  index?: number;
}

const colors = [
  "bg-blue-50 dark:bg-blue-950",
  "bg-green-50 dark:bg-green-950",
  "bg-purple-50 dark:bg-purple-950",
  "bg-orange-50 dark:bg-orange-950",
  "bg-pink-50 dark:bg-pink-950",
  "bg-indigo-50 dark:bg-indigo-950",
];

const iconColors = [
  "bg-blue-100 dark:bg-blue-900",
  "bg-green-100 dark:bg-green-900",
  "bg-purple-100 dark:bg-purple-900",
  "bg-orange-100 dark:bg-orange-900",
  "bg-pink-100 dark:bg-pink-900",
  "bg-indigo-100 dark:bg-indigo-900",
];

export default function QuickActionCard({ title, icon, onClick, variant = "default", index = 0 }: QuickActionCardProps) {
  const isPrimary = variant === "primary";
  const colorIndex = index % colors.length;
  
  return (
    <Card 
      className={`cursor-pointer hover-elevate active-elevate-2 ${isPrimary ? 'bg-primary text-primary-foreground border-primary-border' : colors[colorIndex]}`}
      onClick={onClick}
      data-testid={`action-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <CardContent className="p-4 flex flex-col items-center justify-center gap-2 text-center">
        <div className={`p-3 rounded-md ${isPrimary ? 'bg-primary-foreground/20' : iconColors[colorIndex]}`}>
          {icon}
        </div>
        <span className="text-sm font-medium">{title}</span>
      </CardContent>
    </Card>
  );
}
