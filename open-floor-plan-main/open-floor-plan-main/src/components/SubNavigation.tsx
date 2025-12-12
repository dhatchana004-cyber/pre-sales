import { useState } from "react";

const navItems = [
  "Dashboard",
  "Leads",
  "Quotation",
  "Inventory",
  "Document",
  "Channel Partner",
  "Profile",
];

export const SubNavigation = () => {
  const [activeItem, setActiveItem] = useState("Inventory");

  return (
    <nav className="border-b border-border bg-background">
      <div className="px-6 py-4">
        <ul className="flex gap-8 text-sm">
          {navItems.map((item) => (
            <li key={item}>
              <button
                onClick={() => setActiveItem(item)}
                className={`font-medium pb-1 border-b-2 transition-colors ${
                  activeItem === item
                    ? "border-navy text-navy"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};
