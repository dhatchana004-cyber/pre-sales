import { useState } from "react";

type Tab = "pre" | "post";

export const SalesTabs = () => {
  const [activeTab, setActiveTab] = useState<Tab>("pre");

  return (
    <div className="border-b border-border px-6">
      <div className="flex gap-8">
        <button
          onClick={() => setActiveTab("pre")}
          className={`py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === "pre"
              ? "border-navy text-navy"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          Pre Sales
        </button>
        <button
          onClick={() => setActiveTab("post")}
          className={`py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === "post"
              ? "border-navy text-navy"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          Post Sales
        </button>
      </div>
    </div>
  );
};
