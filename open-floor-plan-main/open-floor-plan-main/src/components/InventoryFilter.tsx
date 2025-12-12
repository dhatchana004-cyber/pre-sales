import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Button } from "./ui/button";

interface InventoryFilterProps {
  selectedProject: string;
  onProjectChange: (value: string) => void;
  onSubmit: () => void;
  onReset: () => void;
}

export const InventoryFilter = ({
  selectedProject,
  onProjectChange,
  onSubmit,
  onReset,
}: InventoryFilterProps) => {
  return (
    <div className="px-6 py-6 bg-background">
      <div className="flex items-center gap-4">
        <Select value={selectedProject} onValueChange={onProjectChange}>
          <SelectTrigger className="w-96">
            <SelectValue placeholder="Select Project" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="the-element">The Element</SelectItem>
            <SelectItem value="skyline-towers">Skyline Towers</SelectItem>
            <SelectItem value="ocean-view">Ocean View</SelectItem>
          </SelectContent>
        </Select>
        <Button onClick={onSubmit} className="bg-navy hover:bg-navy-dark">
          Submit
        </Button>
        <Button onClick={onReset} variant="outline">
          Reset
        </Button>
      </div>
    </div>
  );
};
