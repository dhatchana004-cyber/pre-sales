import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface Apartment {
  id: string;
  type: string;
  unit: string;
}

interface Floor {
  id: string;
  number: number;
  apartments: Apartment[];
}

interface Tower {
  id: string;
  name: string;
  available: number;
  block: number;
  soldOut: number;
  floors: Floor[];
}

const inventoryData: Tower[] = [
  {
    id: "tower-a",
    name: "A",
    available: 5,
    block: 0,
    soldOut: 0,
    floors: [
      {
        id: "a-10",
        number: 10,
        apartments: [
          { id: "c-1001", type: "3- BHK Apartment", unit: "C-1001" },
          { id: "c-1002", type: "4- BHK Apartment", unit: "C-1002" },
          { id: "c-1003", type: "5- BHK Apartment", unit: "C-1003" },
        ],
      },
      {
        id: "a-9",
        number: 9,
        apartments: [
          { id: "c-901", type: "3- BHK Apartment", unit: "C-901" },
          { id: "c-902", type: "4- BHK Apartment", unit: "C-902" },
          { id: "c-903", type: "5- BHK Apartment", unit: "C-903" },
        ],
      },
      {
        id: "a-8",
        number: 8,
        apartments: [
          { id: "c-801", type: "3- BHK Apartment", unit: "C-801" },
          { id: "c-802", type: "4- BHK Apartment", unit: "C-802" },
        ],
      },
      {
        id: "a-7",
        number: 7,
        apartments: [
          { id: "c-701", type: "2- BHK Apartment", unit: "C-701" },
          { id: "c-702", type: "3- BHK Apartment", unit: "C-702" },
        ],
      },
      {
        id: "a-6",
        number: 6,
        apartments: [
          { id: "c-601", type: "3- BHK Apartment", unit: "C-601" },
        ],
      },
    ],
  },
  {
    id: "tower-b",
    name: "B",
    available: 4,
    block: 2,
    soldOut: 0,
    floors: [
      {
        id: "b-10",
        number: 10,
        apartments: [
          { id: "b-1001", type: "4- BHK Apartment", unit: "B-1001" },
          { id: "b-1002", type: "5- BHK Apartment", unit: "B-1002" },
        ],
      },
      {
        id: "b-9",
        number: 9,
        apartments: [
          { id: "b-901", type: "3- BHK Apartment", unit: "B-901" },
          { id: "b-902", type: "4- BHK Apartment", unit: "B-902" },
        ],
      },
      {
        id: "b-8",
        number: 8,
        apartments: [
          { id: "b-801", type: "2- BHK Apartment", unit: "B-801" },
          { id: "b-802", type: "3- BHK Apartment", unit: "B-802" },
        ],
      },
    ],
  },
  {
    id: "tower-c",
    name: "C",
    available: 3,
    block: 0,
    soldOut: 0,
    floors: [
      {
        id: "c-10",
        number: 10,
        apartments: [
          { id: "c-1001-c", type: "5- BHK Apartment", unit: "C-1001" },
          { id: "c-1002-c", type: "5- BHK Apartment", unit: "C-1002" },
        ],
      },
      {
        id: "c-9",
        number: 9,
        apartments: [
          { id: "c-901-c", type: "4- BHK Apartment", unit: "C-901" },
        ],
      },
      {
        id: "c-8",
        number: 8,
        apartments: [
          { id: "c-801-c", type: "3- BHK Apartment", unit: "C-801" },
        ],
      },
    ],
  },
];

type ViewState = "towers" | "floors" | "apartments";

export const VibeConnect = () => {
  const [selectedProject, setSelectedProject] = useState("the-element");
  const [currentView, setCurrentView] = useState<ViewState>("towers");
  const [selectedTower, setSelectedTower] = useState<Tower | null>(null);

  const handleTowerClick = (tower: Tower) => {
    setSelectedTower(tower);
    setCurrentView("floors");
  };

  const handleReset = () => {
    setCurrentView("towers");
    setSelectedTower(null);
  };

  return (
    <div>
        {/* Project Selector and Actions */}
        <div className="flex items-center gap-4 mb-6">
          <Select value={selectedProject} onValueChange={setSelectedProject}>
            <SelectTrigger className="w-64">
              <SelectValue placeholder="Select Project" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="the-element">The Element</SelectItem>
              <SelectItem value="project-2">Project 2</SelectItem>
            </SelectContent>
          </Select>
          <Button className="bg-primary hover:bg-primary/90">Submit</Button>
          <Button variant="outline" onClick={handleReset}>
            Reset
          </Button>
        </div>

        {/* Towers View */}
        {currentView === "towers" && (
          <Card className="overflow-hidden">
            <table className="w-full">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left py-4 px-6 font-semibold">Tower-Wing</th>
                  <th className="text-left py-4 px-6 font-semibold">Available</th>
                  <th className="text-left py-4 px-6 font-semibold">Block</th>
                  <th className="text-left py-4 px-6 font-semibold">Sold Out</th>
                </tr>
              </thead>
              <tbody>
                {inventoryData.map((tower) => (
                  <tr
                    key={tower.id}
                    className="border-t hover:bg-muted/50 cursor-pointer transition-colors"
                    onClick={() => handleTowerClick(tower)}
                  >
                    <td className="py-4 px-6">
                      <div className="bg-[hsl(var(--tower-card))] text-white py-3 px-8 rounded font-medium text-center">
                        {tower.name}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center text-lg">{tower.available}</td>
                    <td className="py-4 px-6 text-center text-lg">{tower.block}</td>
                    <td className="py-4 px-6 text-center text-lg">{tower.soldOut}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}

        {/* Floors View - Shows table and floors side by side */}
        {currentView === "floors" && selectedTower && (
          <div className="grid lg:grid-cols-[1fr,1.5fr] gap-6">
            {/* Left side - Tower Table */}
            <Card className="overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="text-left py-4 px-6 font-semibold">Tower-Wing</th>
                    <th className="text-left py-4 px-6 font-semibold">Available</th>
                    <th className="text-left py-4 px-6 font-semibold">Block</th>
                    <th className="text-left py-4 px-6 font-semibold">Sold Out</th>
                  </tr>
                </thead>
                <tbody>
                  {inventoryData.map((tower) => (
                    <tr
                      key={tower.id}
                      className={cn(
                        "border-t hover:bg-muted/50 cursor-pointer transition-colors",
                        selectedTower.id === tower.id && "bg-muted"
                      )}
                      onClick={() => handleTowerClick(tower)}
                    >
                      <td className="py-4 px-6">
                        <div className="bg-[hsl(var(--tower-card))] text-white py-3 px-8 rounded font-medium text-center">
                          {tower.name}
                        </div>
                      </td>
                      <td className="py-4 px-6 text-center text-lg">{tower.available}</td>
                      <td className="py-4 px-6 text-center text-lg">{tower.block}</td>
                      <td className="py-4 px-6 text-center text-lg">{tower.soldOut}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>

            {/* Right side - Floors with apartments */}
            <div className="space-y-4">
              {selectedTower.floors.map((floor) => (
                <Card key={floor.id} className="p-4">
                  <div className="flex gap-4">
                    <div className="bg-[hsl(var(--floor-card))] text-white rounded-lg px-8 py-6 flex items-center justify-center min-w-[120px]">
                      <div className="text-center">
                        <div className="text-2xl font-bold">Floor: {floor.number}</div>
                      </div>
                    </div>
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {floor.apartments.map((apartment) => (
                        <div key={apartment.id} className="bg-muted/50 rounded p-3">
                          <div className="text-sm font-medium">{apartment.type}</div>
                          <div className="text-xs text-muted-foreground">{apartment.unit}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
    </div>
  );
};
