import React, { useState } from "react"; // ✅ Make sure to import useState

// Apartment interface
interface Apartment {
  type: string;
  unit: string;
}

// Floor interface
interface Floor {
  number: number;
  apartments: Apartment[];
}

// Props for FloorPlan
interface FloorPlanProps {
  floors: Floor[];
}

// FloorPlan Component
export const FloorPlan = ({ floors }: FloorPlanProps) => {
  return (
    <div className="w-full rounded-lg border border-border overflow-hidden bg-card p-4">
      <div className="space-y-4">
        {floors.map((floor) => (
          <div
            key={floor.number}
            className="border border-border rounded-lg hover:bg-secondary/30 transition-colors"
          >
            <div className="grid grid-cols-[200px_1fr] items-center">
              {/* Floor Number */}
              <div className="bg-slate-blue text-primary-foreground py-6 px-6 font-medium text-center">
                Floor {floor.number}
              </div>

              {/* Apartments Grid */}
              <div className="grid grid-cols-3 gap-4 py-4 px-6 w-full">
                {floor.apartments.map((apt, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col justify-center items-center bg-gray-100 rounded p-2"
                  >
                    <div className="font-medium">{apt.type}</div>
                    <div className="text-gray-500">{apt.unit}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Towers Data
const towersData = [
  {
    name: "A",
    floors: [
      {
        number: 1,
        apartments: [
          { type: "2BHK", unit: "101" },
          { type: "3BHK", unit: "102" },
          { type: "2BHK", unit: "103" },
        ],
      },
      {
        number: 2,
        apartments: [
          { type: "2BHK", unit: "201" },
          { type: "3BHK", unit: "202" },
          { type: "2BHK", unit: "203" },
        ],
      },
    ],
  },
  {
    name: "B",
    floors: [
      {
        number: 1,
        apartments: [
          { type: "1BHK", unit: "101" },
          { type: "2BHK", unit: "102" },
          { type: "3BHK", unit: "103" },
        ],
      },
      {
        number: 2,
        apartments: [
          { type: "2BHK", unit: "201" },
          { type: "3BHK", unit: "202" },
          { type: "1BHK", unit: "203" },
        ],
      },
    ],
  },
];

const App = () => {
  const [selectedTower, setSelectedTower] = useState<any>(null); // ✅ imported useState

  return (
    <div className="flex w-full h-screen bg-gray-100">
      {/* Left: Towers Table */}
      <div className="w-1/3 p-4">
        {towersData.map((tower) => (
          <button
            key={tower.name}
            onClick={() => setSelectedTower(tower)}
            className="w-full py-4 mb-2 bg-blue-500 text-white font-bold rounded"
          >
            Tower {tower.name}
          </button>
        ))}
      </div>

      {/* Right: Floor Plan */}
      <div className="w-2/3 p-4 overflow-auto">
        {selectedTower ? (
          <FloorPlan floors={selectedTower.floors} />
        ) : (
          <div className="text-center text-gray-500 mt-10">
            Select a Tower to view Floor Plan
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
