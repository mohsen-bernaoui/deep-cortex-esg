import api from "@/lib/api";
import { useQuery } from "react-query";
import { useToast } from "@/Hooks/Ui/use-toast";
import { useDispatch } from "react-redux";
import { clearUser } from "@/Redux/User/User Slice";
import { clearUserInformation } from "@/Redux/User/User Information Slice";
import { UserRole } from "@/LocalStorageUtils/Local Storage Utils";
import {
  clearCompanyInformation,
  setCompanyInformation,
} from "@/Redux/Company/Company Information/Company Information Slice";
import { clearJoinRequests } from "@/Redux/Company/Company Request/Join Request Slice";
import { clearLeaveRequests } from "@/Redux/Company/Company Request/Leave Request Slice";
import { clearPromotionRequests } from "@/Redux/Company/Company Request/Promotion Request Slice";
import { clearCompanies, setCompany } from "@/Redux/Company/Company Slice";
import { clearESGDocuments } from "@/Redux/Company/Documents/ESG Document Slice";
import { clearEnvironmentDocuments } from "@/Redux/Company/Documents/ESG/Environment Documents Slice";
import { clearGovernanceDocuments } from "@/Redux/Company/Documents/ESG/Governance Documents Slice";
import { clearSocialDocuments } from "@/Redux/Company/Documents/ESG/Social Documents Slice";
import { clearVerificationDocuments } from "@/Redux/Company/Documents/Verification Document Slice";
import { clearEmployees } from "@/Redux/Company/Roles/Employee Slice";
import { clearOwners } from "@/Redux/Company/Roles/Owner Slice";

const URL = `/commen/validation`;

export const useGetRole = (id: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useQuery(
    ["role", id],
    async () => {
      const response = await api.get(`${URL}/role/${id}`, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      enabled: !!id && !!localStorage.getItem("token"),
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
          dispatch(clearEmployees());
          dispatch(clearOwners());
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
export const useGetCompanyDetailsbyId = (companyid: string) => {
  const { toast } = useToast();
  return useQuery(
    ["getCompanyDetailsById", companyid],
    async () => {
      const response = await api.get(
        `${URL}/getCompanyDetailsById/${companyid}`
      );
      return response.data;
    },
    {
      enabled: !!companyid,

      onError: () => {
        toast({
          title: "Erreur",
          description:
            "Une erreur s'est produite lors de la récupération des données des entreprises. Veuillez réessayer.",
          variant: "destructive",
        });
      },
    }
  );
};
export const useGetCompaniesWithNames = (userId: string) => {
  return useQuery(
    ["getCompaniesWithNames", userId],
    async () => {
      const response = await api.get(`${URL}/getCompaniesWithNames/${userId}`);
      return response.data;
    },
    {
      enabled: !!userId,
    }
  );
};

export const useGetCompanyById = (companyid: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();
  return useQuery(
    ["getCompanyById", companyid],
    async () => {
      const response = await api.get(`${URL}/getCompanyById/${companyid}`);
      return response.data;
    },
    {
      enabled: !!companyid,
      onSuccess: (data) => {
        const Company = data.Company;
        const CompanyInformation = data.CompanyInformation;
        dispatch(setCompany(Company));
        dispatch(setCompanyInformation(CompanyInformation));
      },
      onError: () => {
        toast({
          title: "Erreur",
          description:
            "Une erreur s'est produite lors de la récupération des données des entreprises. Veuillez réessayer.",
          variant: "destructive",
        });
      },
    }
  );
};
