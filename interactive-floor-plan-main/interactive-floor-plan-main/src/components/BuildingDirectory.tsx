import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Building2, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Floor {
  id: string;
  number: number;
  name: string;
  departments?: string[];
}

interface Tower {
  id: string;
  name: string;
  color: string;
  floors: Floor[];
}

const buildingData: Tower[] = [
  {
    id: "tower-a",
    name: "Tower A - North Wing",
    color: "from-blue-500 to-cyan-500",
    floors: [
      { id: "a-5", number: 5, name: "Floor 5", departments: ["Executive Offices", "Board Room"] },
      { id: "a-4", number: 4, name: "Floor 4", departments: ["Finance", "Accounting"] },
      { id: "a-3", number: 3, name: "Floor 3", departments: ["Human Resources", "Legal"] },
      { id: "a-2", number: 2, name: "Floor 2", departments: ["IT Department", "Data Center"] },
      { id: "a-1", number: 1, name: "Floor 1", departments: ["Reception", "Conference Rooms"] },
    ],
  },
  {
    id: "tower-b",
    name: "Tower B - South Wing",
    color: "from-emerald-500 to-teal-500",
    floors: [
      { id: "b-5", number: 5, name: "Floor 5", departments: ["Research Lab", "Innovation Hub"] },
      { id: "b-4", number: 4, name: "Floor 4", departments: ["Marketing", "Sales"] },
      { id: "b-3", number: 3, name: "Floor 3", departments: ["Operations", "Logistics"] },
      { id: "b-2", number: 2, name: "Floor 2", departments: ["Customer Support", "Training"] },
      { id: "b-1", number: 1, name: "Floor 1", departments: ["Cafeteria", "Gym"] },
    ],
  },
  {
    id: "tower-c",
    name: "Tower C - East Wing",
    color: "from-violet-500 to-purple-500",
    floors: [
      { id: "c-5", number: 5, name: "Floor 5", departments: ["Design Studio", "Creative Team"] },
      { id: "c-4", number: 4, name: "Floor 4", departments: ["Engineering", "Product Dev"] },
      { id: "c-3", number: 3, name: "Floor 3", departments: ["Quality Assurance", "Testing"] },
      { id: "c-2", number: 2, name: "Floor 2", departments: ["Documentation", "Archives"] },
      { id: "c-1", number: 1, name: "Floor 1", departments: ["Security", "Maintenance"] },
    ],
  },
];

export const BuildingDirectory = () => {
  const [selectedTower, setSelectedTower] = useState<Tower | null>(null);
  const [selectedFloor, setSelectedFloor] = useState<Floor | null>(null);

  const handleBackToTowers = () => {
    setSelectedTower(null);
    setSelectedFloor(null);
  };

  if (selectedTower) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <button
            onClick={handleBackToTowers}
            className="mb-6 text-primary hover:text-primary/80 flex items-center gap-2 transition-colors"
          >
            <ChevronRight className="rotate-180" size={20} />
            Back to Towers
          </button>

          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">{selectedTower.name}</h1>
            <p className="text-muted-foreground">Select a floor to view details</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {selectedTower.floors.map((floor) => (
              <Card
                key={floor.id}
                className={cn(
                  "p-6 cursor-pointer transition-all duration-300 hover:shadow-lg border-2",
                  selectedFloor?.id === floor.id
                    ? "border-primary bg-primary/5 shadow-lg scale-105"
                    : "border-border hover:border-primary/50"
                )}
                onClick={() => setSelectedFloor(floor)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={cn(
                      "w-16 h-16 rounded-xl bg-gradient-to-br flex items-center justify-center text-white font-bold text-xl shadow-md",
                      selectedTower.color
                    )}
                  >
                    {floor.number}
                  </div>
                  <ChevronRight
                    className={cn(
                      "transition-transform",
                      selectedFloor?.id === floor.id && "rotate-90"
                    )}
                  />
                </div>

                <h3 className="text-xl font-semibold mb-2">{floor.name}</h3>
                {floor.departments && (
                  <div className="space-y-1">
                    {floor.departments.map((dept, idx) => (
                      <p key={idx} className="text-sm text-muted-foreground">
                        • {dept}
                      </p>
                    ))}
                  </div>
                )}
              </Card>
            ))}
          </div>

          {selectedFloor && (
            <Card className="mt-8 p-8 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
              <h2 className="text-2xl font-bold mb-4">
                {selectedTower.name} - {selectedFloor.name}
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-2 text-lg">Floor Information</h3>
                  <p className="text-muted-foreground">Floor Number: {selectedFloor.number}</p>
                  <p className="text-muted-foreground">Total Departments: {selectedFloor.departments?.length || 0}</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2 text-lg">Departments</h3>
                  <ul className="space-y-2">
                    {selectedFloor.departments?.map((dept, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        <span>{dept}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent mb-4 shadow-lg">
            <Building2 size={40} className="text-white" />
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Building Directory
          </h1>
          <p className="text-xl text-muted-foreground">Select a tower/wing to view floors</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {buildingData.map((tower) => (
            <Card
              key={tower.id}
              className="group cursor-pointer overflow-hidden border-2 border-border hover:border-primary transition-all duration-300 hover:shadow-xl hover:scale-105"
              onClick={() => setSelectedTower(tower)}
            >
              <div className={cn("h-48 bg-gradient-to-br flex items-center justify-center relative overflow-hidden", tower.color)}>
                <Building2 size={80} className="text-white/90 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors" />
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {tower.name}
                </h2>
                <p className="text-muted-foreground mb-4">{tower.floors.length} Floors Available</p>
                <div className="flex items-center text-primary font-medium group-hover:gap-3 gap-2 transition-all">
                  View Floors
                  <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
