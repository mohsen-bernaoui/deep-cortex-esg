import type React from "react";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setCategoryFilter,
  setSubCategoryFilter,
  setStatusFilter,
  setQuarterFilter,
  setYearFilter,
  setSearchTerm,
  resetFilters,
} from "@/Redux/Company/Documents/ESG Document Slice";

import { getSubCategories } from "@/lib/esg-categories";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, X } from "lucide-react";
import { RootState } from "@/Redux/Store";

const esgCategories = ["Environnement", "Social", "Gouvernance"] as const;
const statusOptions = ["pending", "approved", "rejected"] as const;
const quarters = ["Q1", "Q2", "Q3", "Q4"] as const;
const currentYear = new Date().getFullYear();
const years = Array.from({ length: 10 }, (_, i) => currentYear - i);

export default function EsgDocumentFilters() {
  const dispatch = useDispatch();
  const filters = useSelector((state: RootState) => state.ESGDocument.filters);
  const [searchValue, setSearchValue] = useState(filters.searchTerm || "");

  // Update local search value when redux state changes
  useEffect(() => {
    setSearchValue(filters.searchTerm || "");
  }, [filters.searchTerm]);

  const handleCategoryChange = (value: string | null) => {
    dispatch(setCategoryFilter(value));
  };

  const handleSubCategoryChange = (value: string | null) => {
    dispatch(setSubCategoryFilter(value));
  };

  const handleStatusChange = (value: string | null) => {
    dispatch(setStatusFilter(value));
  };

  const handleQuarterChange = (value: string | null) => {
    dispatch(setQuarterFilter(value));
  };

  const handleYearChange = (value: string | null) => {
    dispatch(setYearFilter(value ? Number.parseInt(value) : null));
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setSearchTerm(searchValue));
  };

  const handleResetFilters = () => {
    dispatch(resetFilters());
    setSearchValue("");
  };

  const hasActiveFilters =
    !!filters.category ||
    !!filters.subCategory ||
    !!filters.status ||
    !!filters.quarter ||
    !!filters.year ||
    !!filters.searchTerm;

  return (
    <div className="bg-card rounded-lg p-4 mb-6 border">
      <div className="flex flex-col space-y-4">
        <form
          onSubmit={handleSearchSubmit}
          className="flex w-full max-w-sm items-center space-x-2"
        >
          <Input
            type="search"
            placeholder="Rechercher un document..."
            value={searchValue}
            onChange={handleSearchChange}
            className="flex-1"
          />
          <Button type="submit" size="icon" variant="secondary">
            <Search className="h-4 w-4" />
          </Button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <div>
            <Select
              value={filters.category || ""}
              onValueChange={(value) => handleCategoryChange(value || null)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Catégorie" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les catégories</SelectItem>
                {esgCategories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Select
              value={filters.subCategory || ""}
              onValueChange={(value) => handleSubCategoryChange(value || null)}
              disabled={!filters.category}
            >
              <SelectTrigger>
                <SelectValue placeholder="Sous-catégorie" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les sous-catégories</SelectItem>
                {filters.category &&
                  getSubCategories(filters.category).map((subCategory) => (
                    <SelectItem key={subCategory} value={subCategory}>
                      {subCategory}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Select
              value={filters.status || ""}
              onValueChange={(value) => handleStatusChange(value || null)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                {statusOptions.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status === "approved"
                      ? "Approuvé"
                      : status === "rejected"
                      ? "Rejeté"
                      : "En attente"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Select
              value={filters.quarter || ""}
              onValueChange={(value) => handleQuarterChange(value || null)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Trimestre" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les trimestres</SelectItem>
                {quarters.map((quarter) => (
                  <SelectItem key={quarter} value={quarter}>
                    {quarter}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Select
              value={filters.year?.toString() || ""}
              onValueChange={(value) => handleYearChange(value || null)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Année" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les années</SelectItem>
                {years.map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="flex justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={handleResetFilters}
              className="flex items-center"
            >
              <X className="h-4 w-4 mr-2" />
              Réinitialiser les filtres
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
