import { Company } from "@/Types/Company/Company";
import StatCard from "./Components/stat-card";
interface StatCardsProps {
  readonly company: Company;
}
function StatCards({ company }: StatCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="Total des employés"
        value={
          company?.Employees?.length
            ? company?.Employees?.length.toString()
            : "0"
        }
        description="Nombre total des employés"
      />
      <StatCard
        title="Demandes d'adhésion"
        value={
          company?.JoinRequest?.length
            ? company?.JoinRequest.length.toString()
            : "0"
        }
        description="En attente de validation"
      />
      <StatCard
        title="Documents de vérification"
        value={
          company?.OrganizationDocument?.VerificationDocuments?.length
            ? company?.OrganizationDocument.VerificationDocuments.length.toString()
            : "0"
        }
        description="Documents soumis pour vérification"
      />
      <StatCard
        title="Dernière Mise à jour"
        value={new Date(company?.updatedAt).toLocaleDateString("fr-FR", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
        description="Modification récente"
      />
    </div>
  );
}
export default StatCards;
