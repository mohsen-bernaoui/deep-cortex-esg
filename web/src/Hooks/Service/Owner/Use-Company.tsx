import { useToast } from "@/Hooks/Ui/use-toast";
import { setCompanyInformation } from "@/Redux/Company/Company Information/Company Information Slice";
import { setCompanies } from "@/Redux/Company/Company Slice";
import { CompanyInformation } from "@/Types/Company/Company Information/Company Information";
import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { useDispatch } from "react-redux";

const URL = "http://localhost:3000/owner/company";

export const useGetCompaniesDetails = (id: string) => {
  const { toast } = useToast();

  return useQuery(
    ["getCompaniesDetails", id],
    async () => {
      const response = await axios.get(`${URL}/getCompaniesDetails/${id}`);
      return response.data;
    },
    {
      enabled: !!id,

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
export const useGetCompanyIds = (id: string) => {
  const { toast } = useToast();

  return useQuery(
    ["getCompanyIds", id],
    async () => {
      const response = await axios.get(`${URL}/getCompanyIds/${id}`);
      return response.data;
    },
    {
      enabled: !!id,

      onError: () => {
        toast({
          title: "Erreur",
          description:
            "Une erreur s'est produite lors de la récupération des IDs des entreprises. Veuillez réessayer.",
          variant: "destructive",
        });
      },
    }
  );
};
export const useGetCompanyDetailsbyId = (companyid: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();
  return useQuery(
    ["getCompanyDetailsById", companyid],
    async () => {
      const response = await axios.get(
        `${URL}/getCompanyDetailsById/${companyid}`
      );
      return response.data;
    },
    {
      enabled: !!companyid,
      onSuccess: (data) => {
        const CompanyInforamtion = data.CompanyInformation;
        const Company = data.Company;
        dispatch(setCompanies(Company));
        dispatch(setCompanyInformation(CompanyInforamtion));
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
      return response.data;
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
