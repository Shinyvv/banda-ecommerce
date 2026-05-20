import { Card, CardContent } from "@/components/ui/card";

interface AdminStatCardProps {
  label: string;
  value: number;
}

export function AdminStatCard({ label, value }: AdminStatCardProps) {
  return (
    <Card>
      <CardContent className="space-y-2 pt-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {label}
        </p>
        <p className="text-3xl font-semibold text-foreground">{value}</p>
      </CardContent>
    </Card>
  );
}
