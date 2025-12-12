import { ChevronLeft } from "lucide-react";

export const BreadcrumbNav = () => {
  return (
    <div className="bg-background border-b border-border py-3 px-6">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <ChevronLeft className="h-4 w-4" />
        <span className="font-medium">Dashboard</span>
        <ChevronLeft className="h-4 w-4" />
        <span className="font-medium">Pre/Post Sales</span>
      </div>
    </div>
  );
};


