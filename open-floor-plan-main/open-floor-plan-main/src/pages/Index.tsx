import { useState } from "react";
import { Header } from "@/components/Header";
import { BreadcrumbNav } from "@/components/Breadcrumb";
import { SalesTabs } from "@/components/SalesTabs";
import { SubNavigation } from "@/components/SubNavigation";
import { InventoryFilter } from "@/components/InventoryFilter";
import { InventoryTable } from "@/components/InventoryTable";
import { FloorPlan } from "@/components/FloorPlan";

const towerData = [
  { name: "A", available: 5, block: 0, soldOut: 0 },
  { name: "B", available: 4, block: 2, soldOut: 0 },
  { name: "C", available: 3, block: 0, soldOut: 0 },
];

const floorData = {
  A: [
    {
      number: 10,
      apartments: [
        { type: "3- BHK Apartment", unit: "A-1001" },
        { type: "4- BHK Apartment", unit: "A-1001" },
      ],
    },
    {
      number: 11,
      apartments: [
        { type: "3- BHK Apartment", unit: "A-1001" },
        { type: "4- BHK Apartment", unit: "A-1002" },
        { type: "3- BHK Apartment", unit: "A-1006" },
      ],
    },
  ],
  B: [
    {
      number: 10,
      apartments: [
        { type: "3- BHK Apartment", unit: "B-1001" },
        { type: "4- BHK Apartment", unit: "B-1002" },
      ],
    },
    {
      number: 11,
      apartments: [
        { type: "3- BHK Apartment", unit: "B-1001" },
        { type: "4- BHK Apartment", unit: "B-1002" },
      ],
    },
  ],
  C: [
    {
      number: 10,
      apartments: [
        { type: "3- BHK Apartment", unit: "C-1001" },
        { type: "4- BHK Apartment", unit: "C-1002" },
        { type: "5- BHK Apartment", unit: "C-1003" },
      ],
    },
  ],
};

const Index = () => {
  const [selectedProject, setSelectedProject] = useState("the-element");
  const [selectedTower, setSelectedTower] = useState<string | null>("A");

  const handleSubmit = () => {
    console.log("Submitting with project:", selectedProject);
  };

  const handleReset = () => {
    setSelectedProject("");
    setSelectedTower(null);
  };

  const handleTowerSelect = (tower: string) => {
    setSelectedTower(tower);
  };

  const floors = selectedTower ? floorData[selectedTower as keyof typeof floorData] || [] : [];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <BreadcrumbNav />
      <SalesTabs />
      <SubNavigation />
      <InventoryFilter
        selectedProject={selectedProject}
        onProjectChange={setSelectedProject}
        onSubmit={handleSubmit}
        onReset={handleReset}
      />
      <div className="px-6 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-6">
          <InventoryTable
            towers={towerData}
            selectedTower={selectedTower}
            onTowerSelect={handleTowerSelect}
          />
          <FloorPlan floors={floors} />
        </div>
      </div>
    </div>
  );
};

export default Index;
