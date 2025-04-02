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
import {
  useCancelJoinCompany,
  useViewRequest,
} from "@/Hooks/Service/Pending/Use-Pending";
import { ConfirmationModal } from "../Home/Join Requests/confirmation-modal";
import { JoinRequestsSkeleton } from "../Home/Skeleton/join-requests-skeleton";

interface JoinRequestsProps {
  readonly userId: string;
  readonly companies: Company[];
  readonly companyInfoMap: Record<string, CompanyInformation>;
}

export default function JoinRequests({
  userId,
  companies,
  companyInfoMap,
}: JoinRequestsProps) {
  const navigate = useNavigate();
  const { data: requestsData, isLoading } = useViewRequest(userId);
  const [selectedRequest, setSelectedRequest] = useState<JoinRequest | null>(
    null
  );
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  const { mutate: cancelJoinRequest } = useCancelJoinCompany(
    userId,
    selectedRequest?.CompanyId ?? ""
  );

  if (isLoading) {
    return <JoinRequestsSkeleton />;
  }

  const joinRequests = requestsData?.JoinRequests || [];

  const handleCancelRequest = (request: JoinRequest) => {
    setSelectedRequest(request);
    setIsConfirmModalOpen(true);
  };

  const confirmCancelRequest = () => {
    if (selectedRequest) {
      cancelJoinRequest();
      setIsConfirmModalOpen(false);
    }
  };

  if (joinRequests.length === 0) {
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
          const company = companies.find((c) => c._id === request.CompanyId);
          const companyInfo =
            company && company.CompanyInformation
              ? companyInfoMap[company.CompanyInformation.toString()]
              : null;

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
                  onClick={() => navigate(`/companies/${request.CompanyId}`)}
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
