import { useState } from "react";
import { Filter, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

interface DocumentFilterProps {
  categories: readonly string[];
  onFilterChange: (filters: {
    categories: string[];
    status: string[];
    types: string[];
  }) => void;
}

export default function DocumentFilter({
  categories,
  onFilterChange,
}: DocumentFilterProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const handleCategoryChange = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleStatusChange = (status: string) => {
    setSelectedStatus((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status]
    );
  };

  const handleTypeChange = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const applyFilters = () => {
    onFilterChange({
      categories: selectedCategories,
      status: selectedStatus,
      types: selectedTypes,
    });
    setIsOpen(false);
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedStatus([]);
    setSelectedTypes([]);
    onFilterChange({
      categories: [],
      status: [],
      types: [],
    });
    setIsOpen(false);
  };

  const totalFilters =
    selectedCategories.length + selectedStatus.length + selectedTypes.length;

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" className="h-10 px-3 lg:px-4">
          <Filter className="h-4 w-4 mr-2" />
          Filtres
          {totalFilters > 0 && (
            <Badge className="ml-2 bg-primary text-primary-foreground">
              {totalFilters}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-4" align="end">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium">Filtres</h4>
          {totalFilters > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="h-8 px-2 text-xs"
              onClick={clearFilters}
            >
              <X className="h-3 w-3 mr-1" />
              Effacer tout
            </Button>
          )}
        </div>

        <div className="space-y-4">
          <div>
            <h5 className="font-medium mb-2 text-sm">Catégories</h5>
            <div className="grid grid-cols-1 gap-2">
              {categories.map((category) => (
                <div key={category} className="flex items-center space-x-2">
                  <Checkbox
                    id={`category-${category}`}
                    checked={selectedCategories.includes(category)}
                    onCheckedChange={() => handleCategoryChange(category)}
                  />
                  <Label
                    htmlFor={`category-${category}`}
                    className="text-sm font-normal"
                  >
                    {category.split(" & ")[0]}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          <div>
            <h5 className="font-medium mb-2 text-sm">Statut</h5>
            <div className="grid grid-cols-1 gap-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="status-validated"
                  checked={selectedStatus.includes("validated")}
                  onCheckedChange={() => handleStatusChange("validated")}
                />
                <Label
                  htmlFor="status-validated"
                  className="text-sm font-normal"
                >
                  Validé
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="status-pending"
                  checked={selectedStatus.includes("pending")}
                  onCheckedChange={() => handleStatusChange("pending")}
                />
                <Label htmlFor="status-pending" className="text-sm font-normal">
                  En attente
                </Label>
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <h5 className="font-medium mb-2 text-sm">Type de fichier</h5>
            <div className="grid grid-cols-1 gap-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="type-pdf"
                  checked={selectedTypes.includes("PDF")}
                  onCheckedChange={() => handleTypeChange("PDF")}
                />
                <Label htmlFor="type-pdf" className="text-sm font-normal">
                  PDF
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="type-word"
                  checked={selectedTypes.includes("Word")}
                  onCheckedChange={() => handleTypeChange("Word")}
                />
                <Label htmlFor="type-word" className="text-sm font-normal">
                  Word
                </Label>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end mt-4">
          <Button onClick={applyFilters} className="w-full">
            <Check className="h-4 w-4 mr-2" />
            Appliquer les filtres
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
