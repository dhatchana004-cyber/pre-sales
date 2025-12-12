
interface TowerData {
  name: string;
  available: number;
  block: number;
  soldOut: number;
}

interface InventoryTableProps {
  towers: TowerData[];
  selectedTower: string | null;
  onTowerSelect: (tower: string) => void;
}

export const InventoryTable = ({ towers, selectedTower, onTowerSelect }: InventoryTableProps) => {
  return (
    <div className="rounded-lg border border-border overflow-hidden bg-card">
      <table className="w-full  min-w-[800px] ">
        <thead>
          <tr className="bg-table-header">
            <th className="text-left py-3 px-4 font-medium text-foreground">Tower-Wing</th>
            <th className="text-left py-3 px-4 font-medium text-foreground">Available</th>
            <th className="text-left py-3 px-4 font-medium text-foreground">Block</th>
            <th className="text-left py-3 px-4 font-medium text-foreground">Sold Out</th>
          </tr>
        </thead>
        <tbody>
          {towers.map((tower) => (
            <tr
              key={tower.name}
              onClick={() => onTowerSelect(tower.name)}
              className={`border-t border-border cursor-pointer transition-colors ${
                selectedTower === tower.name ? "bg-secondary" : "hover:bg-secondary/50"
              }`}
            >
              <td className="py-4 px-4">
                <div className="bg-slate-blue text-primary-foreground py-2 px-4 rounded text-center font-medium w-64">
                  {tower.name}
                </div>
              </td>
              <td className="py-4 px-4 text-center font-medium">{tower.available}</td>
              <td className="py-4 px-4 text-center font-medium">{tower.block}</td>
              <td className="py-4 px-4 text-center font-medium">{tower.soldOut}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
