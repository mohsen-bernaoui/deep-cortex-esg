import { useState, useCallback, useEffect } from "react";
import { Search, Filter, X, Check } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import type { EmployeeFilters } from "./employees";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

interface EmployeeFiltersProps {
  filters: EmployeeFilters;
  onFilterChange: (filters: Partial<EmployeeFilters>) => void;
}

const departments = [
  { value: "IT", label: "Informatique" },
  { value: "HR", label: "Ressources Humaines" },
  { value: "Finance", label: "Finance" },
  { value: "Marketing", label: "Marketing" },
  { value: "Sales", label: "Ventes" },
];

const sortOptions = [
  { value: "name_asc", label: "Nom (A-Z)" },
  { value: "name_desc", label: "Nom (Z-A)" },
  { value: "date_asc", label: "Date d'embauche (Ancien-Récent)" },
  { value: "date_desc", label: "Date d'embauche (Récent-Ancien)" },
];

export default function EmployeeFilters({
  filters,
  onFilterChange,
}: EmployeeFiltersProps) {
  const [searchTimeout, setSearchTimeout] = useState<NodeJS.Timeout | null>(
    null
  );
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [localSearchValue, setLocalSearchValue] = useState(filters.search || "");

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setLocalSearchValue(value); // Update local state immediately
      
      if (searchTimeout) clearTimeout(searchTimeout);
      
      setSearchTimeout(
        setTimeout(() => {
          onFilterChange({ search: value }); // Update filters after delay
        }, 300)
      );
    },
    [onFilterChange, searchTimeout]
  );

  // Sync local search value with filters when they change externally
  useEffect(() => {
    setLocalSearchValue(filters.search || "");
  }, [filters.search]);

  const handleClearFilters = useCallback(() => {
    onFilterChange({
      activeOnly: false,
      verifiedOnly: false,
      gender: "",
      department: "",
      dateJoined: null,
      sortBy: "",
      search: "",
    });
  }, [onFilterChange]);

  // Count active filters (excluding search)
  const activeFilterCount = [
    filters.activeOnly,
    filters.verifiedOnly,
    filters.gender,
    filters.department,
    filters.dateJoined,
    filters.sortBy,
  ].filter(Boolean).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            value={localSearchValue}
            onChange={handleSearchChange}
            placeholder="Rechercher un employé..."
            className="pl-8 w-full"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="relative">
                <Filter className="mr-2 h-4 w-4" />
                Filtrer
                {activeFilterCount > 0 && (
                  <Badge className="ml-1 h-5 w-5 p-0 flex items-center justify-center rounded-full">
                    {activeFilterCount}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[280px]">
              <DropdownMenuLabel>Filtres avancés</DropdownMenuLabel>
              <DropdownMenuSeparator />

              <DropdownMenuItem className="p-3">
                <div className="flex items-center justify-between w-full">
                  <span>Actifs uniquement</span>
                  <Switch
                    checked={filters.activeOnly}
                    onCheckedChange={(checked) =>
                      onFilterChange({ activeOnly: checked })
                    }
                  />
                </div>
              </DropdownMenuItem>

              <DropdownMenuItem className="p-3">
                <div className="flex items-center justify-between w-full">
                  <span>Vérifiés uniquement</span>
                  <Switch
                    checked={filters.verifiedOnly}
                    onCheckedChange={(checked) =>
                      onFilterChange({ verifiedOnly: checked })
                    }
                  />
                </div>
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <span className="flex items-center">
                    Genre
                    {filters.gender && <Check className="ml-2 h-4 w-4" />}
                  </span>
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuRadioGroup
                    value={filters.gender}
                    onValueChange={(value) =>
                      onFilterChange({ gender: value as any })
                    }
                  >
                    <DropdownMenuRadioItem value="Male">
                      Homme
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="Female">
                      Femme
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="Other">
                      Autre
                    </DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>

              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <span className="flex items-center">
                    Département
                    {filters.department && <Check className="ml-2 h-4 w-4" />}
                  </span>
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuRadioGroup
                    value={filters.department}
                    onValueChange={(value) =>
                      onFilterChange({ department: value })
                    }
                  >
                    {departments.map((dept) => (
                      <DropdownMenuRadioItem
                        key={dept.value}
                        value={dept.value}
                      >
                        {dept.label}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>

              <DropdownMenuItem asChild>
                <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                  <PopoverTrigger asChild>
                    <div className="flex items-center justify-between w-full px-2 py-1.5 cursor-pointer">
                      <span className="flex items-center">
                        Date d'embauche
                        {filters.dateJoined && (
                          <Check className="ml-2 h-4 w-4" />
                        )}
                      </span>
                      {filters.dateJoined && (
                        <span className="text-xs text-muted-foreground">
                          {format(new Date(filters.dateJoined), "dd/MM/yyyy", {
                            locale: fr,
                          })}
                        </span>
                      )}
                    </div>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={
                        filters.dateJoined
                          ? new Date(filters.dateJoined)
                          : undefined
                      }
                      onSelect={(date) => {
                        onFilterChange({ dateJoined: date || null });
                        setCalendarOpen(false);
                      }}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <span className="flex items-center">
                    Trier par
                    {filters.sortBy && <Check className="ml-2 h-4 w-4" />}
                  </span>
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuRadioGroup
                    value={filters.sortBy}
                    onValueChange={(value) => onFilterChange({ sortBy: value })}
                  >
                    {sortOptions.map((option) => (
                      <DropdownMenuRadioItem
                        key={option.value}
                        value={option.value}
                      >
                        {option.label}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuContent>
          </DropdownMenu>

          {(activeFilterCount > 0 || filters.search) && (
            <Button
              variant="outline"
              onClick={handleClearFilters}
              className="gap-1"
            >
              <X className="h-4 w-4" />
              Réinitialiser
            </Button>
          )}
        </div>
      </div>

      {/* Active filters display */}
      {(activeFilterCount > 0 || filters.sortBy) && (
        <div className="flex flex-wrap gap-2">
          {filters.activeOnly && (
            <Badge variant="secondary" className="gap-1">
              Actifs uniquement
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => onFilterChange({ activeOnly: false })}
              />
            </Badge>
          )}
          {filters.verifiedOnly && (
            <Badge variant="secondary" className="gap-1">
              Vérifiés uniquement
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => onFilterChange({ verifiedOnly: false })}
              />
            </Badge>
          )}
          {filters.gender && (
            <Badge variant="secondary" className="gap-1">
              {filters.gender === "Male"
                ? "Homme"
                : filters.gender === "Female"
                ? "Femme"
                : "Autre"}
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => onFilterChange({ gender: "" })}
              />
            </Badge>
          )}
          {filters.department && (
            <Badge variant="secondary" className="gap-1">
              {departments.find((d) => d.value === filters.department)?.label}
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => onFilterChange({ department: "" })}
              />
            </Badge>
          )}
          {filters.dateJoined && (
            <Badge variant="secondary" className="gap-1">
              Embauché après{" "}
              {format(new Date(filters.dateJoined), "dd/MM/yyyy", {
                locale: fr,
              })}
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => onFilterChange({ dateJoined: null })}
              />
            </Badge>
          )}
          {filters.sortBy && (
            <Badge variant="secondary" className="gap-1">
              Trié par:{" "}
              {sortOptions.find((s) => s.value === filters.sortBy)?.label}
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => onFilterChange({ sortBy: "" })}
              />
            </Badge>
          )}
        </div>
      )}
    </div>
  );
}
