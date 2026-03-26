import { useToast } from "@/Hooks/Ui/use-toast";
import { setCompanyInformation } from "@/Redux/Company/Company Information/Company Information Slice";
import { setCompany } from "@/Redux/Company/Company Slice";
import { setOwner } from "@/Redux/Company/Roles/Owner Slice";
import { CompanyInformation } from "@/Types/Company/Company Information/Company Information";
import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
const URL = `${import.meta.env.VITE_API_URL}/owner/company`;

export const useGetCompaniesDetails = (id: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();
  return useQuery(
    ["getCompaniesDetails", id],
    async () => {
      const response = await axios.get(`${URL}/getCompaniesDetails/${id}`);
      return response.data;
    },
    {
      enabled: !!id,
      onSuccess(data) {
        dispatch(setCompany(data.Company));
        dispatch(setOwner(data.Owner));
        dispatch(setCompanyInformation(data.CompanyInformation));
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

export const useCompanySettings = (companyId: string | null) => {
  const { toast } = useToast();

  return useQuery<CompanyInformation>(
    ["companySettings", companyId],
    async () => {
      const response = await axios.get(`${URL}/${companyId}`);
      return response.data.CompanyInformation;
    },
    {
      enabled: !!companyId,
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de récupérer les paramètres de l'entreprise",
          variant: "destructive",
        });
      },
    }
  );
};

export const useUpdateCompanySettings = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const dispatch = useDispatch();
  return useMutation(
    async ({
      companyId,
      data,
    }: {
      companyId: string;
      data: CompanyInformation;
    }) => {
      const response = await axios.put(`${URL}/${companyId}`, data);
      return response.data;
    },
    {
      onSuccess: (data, variables) => {
        const CompanyInformation = data.CompanyInformation;
        dispatch(setCompanyInformation(CompanyInformation));
        queryClient.invalidateQueries(["companySettings", variables.companyId]);
        toast({
          title: "Succès",
          description: "Paramètres de l'entreprise mis à jour avec succès",
          variant: "default",
        });
      },
      onError: () => {
        toast({
          title: "Erreur",
          description:
            "Impossible de mettre à jour les paramètres de l'entreprise",
          variant: "destructive",
        });
      },
    }
  );
};
export const useCreateCompany = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  return useMutation(
    async (formData: any) => {
      const response = await axios.post(`${URL}/createCompany`, formData);
      return response.data;
    },
    {
      onSuccess: (data) => {
        const Company = data.Company;
        const Owner = data.Owner;
        const CompanyInfo = data.CompanyInformation;
        if (data.AccessToken) {
          localStorage.setItem("token", data.AccessToken);
        }
        if (Company?._id) {
          localStorage.setItem("selectedCompanyId", Company._id);
        }
        dispatch(setCompany(Company));
        dispatch(setOwner(Owner));
        dispatch(setCompanyInformation(CompanyInfo));
        queryClient.removeQueries(["role"]);
        queryClient.invalidateQueries(["getCompanyDetailsById"]);
        queryClient.invalidateQueries(["getCompanyById"]);
        toast({
          title: "Succès",
          description: "Entreprise créée avec succès",
          variant: "default",
        });

        navigate("/owner/aperçu");
      },
      onError: (error: any) => {
        toast({
          title: "Erreur",
          description:
            error.response?.data?.error || "Impossible de créer l'entreprise",
          variant: "destructive",
        });
      },
    }
  );
};
