import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle, XCircle } from "lucide-react";
import type { JoinRequest } from "@/Types/Company/Company Request/Join Request";
import type { Company } from "@/Types/Company/Company";
import type { CompanyInformation } from "@/Types/Company/Company Information/Company Information";
import { useNavigate } from "react-router-dom";
import { useCancelJoinCompany } from "@/Hooks/Service/Pending/Use-Pending";
import { ConfirmationModal } from "./confirmation-modal";
import { JoinRequestsSkeleton } from "../Skeleton/join-requests-skeleton";

interface JoinRequestsProps {
  readonly userId: string;
  readonly companies: Company[];
  readonly companyInfoMap: Record<string, CompanyInformation>;
  readonly companyInfoByCompanyIdMap: Record<string, CompanyInformation>;
  readonly joinRequests: JoinRequest[];
  readonly refetchJoinRequests: () => void;
}

export default function JoinRequests({
  userId,
  companies,
  companyInfoMap,
  companyInfoByCompanyIdMap,
  joinRequests,
  refetchJoinRequests,
}: JoinRequestsProps) {
  const navigate = useNavigate();
  const [selectedRequest, setSelectedRequest] = useState<JoinRequest | null>(
    null
  );
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  const { mutate: cancelJoinRequest, isLoading: isCancelling } =
    useCancelJoinCompany(userId, selectedRequest?.CompanyId ?? "");

  if (isCancelling) {
    return <JoinRequestsSkeleton />;
  }

  const handleCancelRequest = (request: JoinRequest) => {
    setSelectedRequest(request);
    setIsConfirmModalOpen(true);
  };

  const confirmCancelRequest = () => {
    if (selectedRequest) {
      cancelJoinRequest();
      setIsConfirmModalOpen(false);
      refetchJoinRequests();
    }
  };

  if (!joinRequests.length) {
    return (
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-4">
          Vos Demandes d&apos;Adhésion
        </h3>
        <Card className="bg-muted">
          <CardContent className="py-8 text-center">
            <p>Vous n&apos;avez pas encore de demandes d&apos;adhésion.</p>
            <p className="text-muted-foreground mt-2">
              Rejoignez une entreprise dans la liste ci-dessous pour commencer.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mb-8">
      <h3 className="text-xl font-semibold mb-4">
        Vos Demandes d&apos;Adhésion
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {joinRequests.map((request) => {
          // Find company info either from the company object or directly from the companyId
          const company = companies.find((c) => c._id === request.CompanyId);
          let companyInfo = null;

          if (company && company.CompanyInformation) {
            companyInfo = companyInfoMap[company.CompanyInformation.toString()];
          }

          if (!companyInfo && request.CompanyId) {
            companyInfo = companyInfoByCompanyIdMap[request.CompanyId];
          }

          return (
            <Card key={request._id} className="border-l-4 border-l-primary">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">
                    {companyInfo?.CompanyName ?? "Entreprise"}
                  </CardTitle>
                  {request.Status === "pending" && (
                    <Badge
                      variant="outline"
                      className="flex items-center gap-1 bg-amber-100 text-amber-800"
                    >
                      <Clock size={12} />
                      En attente
                    </Badge>
                  )}
                  {request.Status === "approved" && (
                    <Badge
                      variant="outline"
                      className="flex items-center gap-1 bg-green-100 text-green-800"
                    >
                      <CheckCircle size={12} />
                      Approuvée
                    </Badge>
                  )}
                  {request.Status === "rejected" && (
                    <Badge
                      variant="outline"
                      className="flex items-center gap-1 bg-red-100 text-red-800"
                    >
                      <XCircle size={12} />
                      Rejetée
                    </Badge>
                  )}
                </div>
                <CardDescription>
                  Demande soumise le{" "}
                  {new Date(request.createdAt).toLocaleDateString("fr-FR")}
                </CardDescription>
              </CardHeader>
              <CardContent className="pb-2">
                <p className="text-sm">Poste: {request.Occupation}</p>
                {companyInfo && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {companyInfo.CompanySectorOfActivity.join(", ")}
                  </p>
                )}
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate(`/pending/companies/${request.CompanyId}`)}
                >
                  Voir Détails
                </Button>
                {request.Status === "pending" && (
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleCancelRequest(request)}
                  >
                    Annuler
                  </Button>
                )}
              </CardFooter>
            </Card>
          );
        })}
      </div>

      <ConfirmationModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirm={confirmCancelRequest}
        title="Annuler la demande"
        description="Êtes-vous sûr de vouloir annuler cette demande d'adhésion ? Cette action ne peut pas être annulée."
        confirmText="Oui, annuler"
        cancelText="Non, conserver"
      />
    </div>
  );
}
