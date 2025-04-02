import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface StatCardProps {
  title: string;
  value: string;
  description: string;
  showProgress?: boolean;
  progressValue?: number;
}

export default function StatCard({
  title,
  value,
  description,
  showProgress = false,
  progressValue = 0,
}: StatCardProps) {
  return (
    <Card>
      <CardHeader className="pb-2 text-green-700">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
        {showProgress && (
          <Progress value={progressValue} className="h-2 mt-2" />
        )}
      </CardContent>
    </Card>
  );
}
