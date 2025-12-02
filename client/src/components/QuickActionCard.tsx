import { Card, CardContent } from "@/components/ui/card";

interface QuickActionCardProps {
  title: string;
  icon: React.ReactNode;
  onClick: () => void;
  variant?: "default" | "primary";
}

export default function QuickActionCard({ title, icon, onClick, variant = "default" }: QuickActionCardProps) {
  const isPrimary = variant === "primary";
  
  return (
    <Card 
      className={`cursor-pointer hover-elevate active-elevate-2 ${isPrimary ? 'bg-primary text-primary-foreground border-primary-border' : ''}`}
      onClick={onClick}
      data-testid={`action-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <CardContent className="p-4 flex flex-col items-center justify-center gap-2 text-center">
        <div className={`p-3 rounded-md ${isPrimary ? 'bg-primary-foreground/20' : 'bg-muted'}`}>
          {icon}
        </div>
        <span className="text-sm font-medium">{title}</span>
      </CardContent>
    </Card>
  );
}
