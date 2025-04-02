import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { JoinRequestsSkeleton } from "./join-requests-skeleton";
import { AvailableCompaniesSkeleton } from "./available-companies-skeleton";

export function CompanySelectionSkeleton() {
  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold">Gestion des Entreprises</h2>
        <Button disabled className="flex items-center gap-2 opacity-70">
          <Plus size={16} />
          <span>Créer une Entreprise</span>
        </Button>
      </div>

      {/* Join Requests Skeleton */}
      <JoinRequestsSkeleton />

      {/* Available Companies Skeleton */}
      <AvailableCompaniesSkeleton />
    </div>
  );
}
