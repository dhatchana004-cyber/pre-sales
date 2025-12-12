import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Bell, Settings, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  
  const tabs = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Leads", path: "/leads" },
    { name: "Quotation", path: "/quotation" },
    { name: "Inventory", path: "/" },
    { name: "Document", path: "/document" },
    { name: "Channel Partner", path: "/channel-partner" },
    { name: "Profile", path: "/profile" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-[hsl(var(--header-bg))] text-white px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-white/40" />
            </div>
            <h1 className="text-2xl font-semibold">Vibe Connect</h1>
          </div>
          <div className="flex items-center gap-4">
            <Bell className="w-6 h-6 cursor-pointer hover:opacity-80" />
            <Settings className="w-6 h-6 cursor-pointer hover:opacity-80" />
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-white border-b px-6 py-3 flex items-center gap-2 text-sm text-muted-foreground">
        <ChevronLeft className="w-4 h-4" />
        <Link to="/dashboard" className="hover:text-foreground cursor-pointer">
          Dashboard
        </Link>
        <ChevronLeft className="w-4 h-4" />
        <span className="text-foreground font-medium">Pre/Post Sales</span>
      </div>

      {/* Tabs - Pre Sales / Post Sales */}
      <div className="bg-white border-b px-6">
        <div className="flex gap-8">
          <button className="py-3 px-1 border-b-2 border-primary text-primary font-medium">
            Pre Sales
          </button>
          <button className="py-3 px-1 text-muted-foreground hover:text-foreground">
            Post Sales
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white border-b px-6">
        <div className="flex gap-6 text-sm">
          {tabs.map((tab) => (
            <Link
              key={tab.path}
              to={tab.path}
              className={cn(
                "py-3 px-1 border-b-2 transition-colors",
                location.pathname === tab.path
                  ? "border-primary text-primary font-medium"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {tab.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">{children}</div>
    </div>
  );
};
