import { ChevronRight } from "lucide-react";
import { Link } from "wouter";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
};

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center gap-2 text-sm" data-testid="breadcrumb">
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          {item.href ? (
            <Link href={item.href}>
              <a className="text-primary hover:text-primary/80 transition-colors font-medium" data-testid={`breadcrumb-${item.label.toLowerCase().replace(/\s+/g, "-")}`}>
                {item.label}
              </a>
            </Link>
          ) : (
            <span className="text-muted-foreground" data-testid={`breadcrumb-${item.label.toLowerCase().replace(/\s+/g, "-")}`}>
              {item.label}
            </span>
          )}
          {index < items.length - 1 && (
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          )}
        </div>
      ))}
    </nav>
  );
}
