import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type GraphContainerProps = {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
};

export default function GraphContainer({
  title,
  subtitle,
  children,
}: GraphContainerProps) {
  return (
    <Card className="border-card-border shadow-lg" data-testid="card-graph-container">
      <CardHeader className="pb-4">
        <CardTitle className="text-center text-base font-semibold text-foreground md:text-lg bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-3 rounded-lg text-white" data-testid="heading-graph-title">
          {title}
        </CardTitle>
        {subtitle && (
          <p className="text-center text-sm text-muted-foreground" data-testid="text-graph-subtitle">
            {subtitle}
          </p>
        )}
      </CardHeader>
      <CardContent className="p-6">
        {children || (
          <div className="flex aspect-video w-full items-center justify-center rounded-lg border-2 border-dashed border-muted bg-muted/20" data-testid="container-graph-placeholder">
            <p className="text-sm text-muted-foreground" data-testid="text-graph-placeholder">
              Graph Visualization
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
