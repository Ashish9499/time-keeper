import { Badge } from "@/components/ui/badge";

interface StatusBadgeProps {
  status: "completed" | "incomplete" | "missing";
}

const statusConfig = {
  completed: { label: "COMPLETED", className: "bg-success text-success-foreground hover:bg-success/90" },
  incomplete: { label: "INCOMPLETE", className: "bg-warning text-warning-foreground hover:bg-warning/90" },
  missing: { label: "MISSING", className: "bg-destructive text-destructive-foreground hover:bg-destructive/90" },
};

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const config = statusConfig[status];
  return (
    <Badge className={config.className}>
      {config.label}
    </Badge>
  );
};

export default StatusBadge;
