import axios from "axios";
import { useQuery } from "react-query";
import { useToast } from "@/Hooks/Ui/use-toast";
import { useDispatch } from "react-redux";
import { clearUser } from "@/Redux/User/User Slice";
import { clearUserInformation } from "@/Redux/User/User Information Slice";
import { UserRole } from "@/LocalStorageUtils/Local Storage Utils";
import { clearCompanyInformation } from "@/Redux/Company/Company Information/Company Information Slice";
import { clearJoinRequests } from "@/Redux/Company/Company Request/Join Request Slice";
import { clearLeaveRequests } from "@/Redux/Company/Company Request/Leave Request Slice";
import { clearPromotionRequests } from "@/Redux/Company/Company Request/Promotion Request Slice";
import { clearCompanies } from "@/Redux/Company/Company Slice";
import { clearESGDocuments } from "@/Redux/Company/Documents/ESG Document Slice";
import { clearEnvironmentDocuments } from "@/Redux/Company/Documents/ESG/Environment Documents Slice";
import { clearGovernanceDocuments } from "@/Redux/Company/Documents/ESG/Governance Documents Slice";
import { clearSocialDocuments } from "@/Redux/Company/Documents/ESG/Social Documents Slice";
import { clearVerificationDocuments } from "@/Redux/Company/Documents/Verification Document Slice";
import { clearEmployee } from "@/Redux/Company/Roles/Employee Slice";
import { clearOwner } from "@/Redux/Company/Roles/Owner Slice";

const URL = "http://localhost:3000/commen/validation";

export const useGetRole = (id: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useQuery(
    ["role", id],
    async () => {
      const response = await axios.get(`${URL}/role/${id}`, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onSuccess: (data) => {
        const role = data?.Role;
        const token = data?.AccessToken;

        if (role && role !== UserRole()) {
          localStorage.clear();
          localStorage.setItem("token", token);
          dispatch(clearUser());
          dispatch(clearUserInformation());
          dispatch(clearCompanies());
          dispatch(clearCompanyInformation());
          dispatch(clearEmployee());
          dispatch(clearOwner());
          dispatch(clearPromotionRequests());
          dispatch(clearLeaveRequests());
          dispatch(clearJoinRequests());
          dispatch(clearVerificationDocuments());
          dispatch(clearESGDocuments());
          dispatch(clearSocialDocuments());
          dispatch(clearEnvironmentDocuments());
          dispatch(clearGovernanceDocuments());
        }
      },
      onError: () => {
        const errorMessage =
          "Une erreur s'est produite lors de la vérification du rôle.";
        toast({
          title: "Erreur",
          description: errorMessage,
          variant: "destructive",
        });
      },
    }
  );
};
