import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { useToast } from "@/Hooks/Ui/use-toast";
import { CompanyInformation } from "@/Types/Company/Company Information/Company Information";
import { Owner } from "@/Types/Company/Roles/Owner";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setOwner } from "@/Redux/Company/Roles/Owner Slice";
import { setCompanyInformation } from "@/Redux/Company/Company Information/Company Information Slice";
import { setCompany } from "@/Redux/Company/Company Slice";
import { updateUser } from "@/Redux/User/User Slice";

const URL = `${import.meta.env.VITE_API_URL}/pending/company`;

export const useGetCompanyInformation = (companyid: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useQuery(
    ["getCompanyInfo", companyid], // Query key (company info + company ID)
    async () => {
      const response = await axios.get(`${URL}/getCompanyInfo/${companyid}`);
      return response.data; // Assuming the response contains company data
    },
    {
      enabled: !!companyid, // Only execute the query when companyid is available
      onSuccess: (data) => {
        const CompanyInformation = data.CompanyInformation;
        const Company = data.Company;
        dispatch(setCompanyInformation(CompanyInformation));
        dispatch(setCompany(Company));
      },
      onError: (error) => {
        console.error("Error fetching company information:", error);
        toast({
          title: "Erreur",
          description:
            "Une erreur s'est produite lors de la récupération des informations de l'entreprise. Veuillez réessayer.",
          variant: "destructive",
        });
      },
    }
  );
};
export const useGetAvailableCompanies = () => {
  const { toast } = useToast();

  return useQuery(
    "getAvailableCompanies", // Query key to uniquely identify this query
    async () => {
      const response = await axios.get(`${URL}/getAvailableCompanies`);
      return response.data; // Return the response data for use in the component
    },
    {
      onError: (error) => {
        console.error("Error fetching available companies:", error);
        toast({
          title: "Erreur",
          description:
            "Une erreur s'est produite lors de la récupération des entreprises. Veuillez réessayer.",
          variant: "destructive",
        });
      },
    }
  );
};

export const useCreateCompany = (id: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  return useMutation(
    async ({
      companyData,
      ownerAttributes,
    }: {
      companyData: Partial<CompanyInformation>;
      ownerAttributes: Partial<Owner>;
    }) => {
      const response = await axios.post(`${URL}/createCompany/${id}`, {
        companyData,
        ownerAttributes,
      });
      return response.data;
    },
    {
      onSuccess(data) {
        const CompanyInfo = data.CompanyInformation;
        const Owner = data.Owner;
        const Company = data.Company;
        localStorage.removeItem("token");
        localStorage.setItem("token", data.AccessToken);
        if (Company?._id) {
          localStorage.setItem("selectedCompanyId", Company._id);
        }
        dispatch(setOwner(Owner));
        dispatch(setCompanyInformation(CompanyInfo));
        dispatch(setCompany(Company));
        dispatch(updateUser({ Role: "owner" }));
        queryClient.removeQueries(["role"]);
        queryClient.invalidateQueries(["getCompanyDetailsById"]);
        queryClient.invalidateQueries(["getCompanyById"]);
        toast({
          title: "Succès",
          description: "Vous avez créé l'entreprise avec succès.",
        });
        navigate("/owner/aperçu", {
          replace: true,
        });
      },
      onError: (error) => {
        console.error("Error during company creation:", error);
        toast({
          title: "Erreur",
          description:
            "Une erreur s'est produite lors de la création de l'entreprise. Veuillez réessayer.",
          variant: "destructive",
        });
      },
    }
  );
};
