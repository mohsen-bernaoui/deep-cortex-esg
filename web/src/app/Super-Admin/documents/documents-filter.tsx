"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";
import { Filter } from "lucide-react";

interface DocumentsFilterProps {
  filters: {
    validated?: boolean;
    category: string;
    active?: boolean;
  };
  onFiltersChange: (filters: any) => void;
}

const categories = [
  "Documents Juridiques & Administratifs",
  "Documents Fiscaux & Comptables",
  "Documents Sociaux & RH",
  "Documents Bancaires & Financiers",
  "Certifications & Conformité",
];

export function DocumentsFilter({
  filters,
  onFiltersChange,
}: DocumentsFilterProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" />
          Filtres
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Statut de Validation</DropdownMenuLabel>
        <DropdownMenuCheckboxItem
          checked={filters.validated === true}
          onCheckedChange={(checked) =>
            onFiltersChange({
              ...filters,
              validated: checked ? true : undefined,
            })
          }
        >
          Validés
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={filters.validated === false}
          onCheckedChange={(checked) =>
            onFiltersChange({
              ...filters,
              validated: checked ? false : undefined,
            })
          }
        >
          En attente
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Statut Actif</DropdownMenuLabel>
        <DropdownMenuCheckboxItem
          checked={filters.active === true}
          onCheckedChange={(checked) =>
            onFiltersChange({ ...filters, active: checked ? true : undefined })
          }
        >
          Actifs
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={filters.active === false}
          onCheckedChange={(checked) =>
            onFiltersChange({ ...filters, active: checked ? false : undefined })
          }
        >
          Archivés
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Catégorie</DropdownMenuLabel>
        {categories.map((category) => (
          <DropdownMenuCheckboxItem
            key={category}
            checked={filters.category === category}
            onCheckedChange={(checked) =>
              onFiltersChange({ ...filters, category: checked ? category : "" })
            }
          >
            {category}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
