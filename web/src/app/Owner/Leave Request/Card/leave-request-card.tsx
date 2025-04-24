import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface LeaveRequestCardProps {
  title: string;
  count: number;
  description: string;
}

export function LeaveRequestCard({
  title,
  count,
  description,
}: LeaveRequestCardProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{count}</div>
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
      </CardContent>
    </Card>
  );
}
