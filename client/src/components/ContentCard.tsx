import { Card, CardContent } from "@/components/ui/card";

type ContentCardProps = {
  children: React.ReactNode;
  className?: string;
};

export default function ContentCard({ children, className = "" }: ContentCardProps) {
  return (
    <Card className={`border-card-border bg-card shadow-lg ${className}`} data-testid="card-content">
      <CardContent className="p-4 sm:p-6 md:p-8">{children}</CardContent>
    </Card>
  );
}
