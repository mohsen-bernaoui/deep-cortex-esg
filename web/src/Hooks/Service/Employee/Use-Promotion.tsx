import { useToast } from "@/Hooks/Ui/use-toast";
import {
  clearPromotionRequests,
  setPromotionRequest,
} from "@/Redux/Company/Company Request/Promotion Request Slice";
import { updateCompany } from "@/Redux/Company/Company Slice";
import { updateEmployee } from "@/Redux/Company/Roles/Employee Slice";
import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { useDispatch } from "react-redux";

const BASE_URL = `${import.meta.env.VITE_API_URL}/employee/Promotion`; // Replace with your actual API base URL

export const useRequestPromotion = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const dispatch = useDispatch();

  return useMutation(
    async ({
      companyId,
      employeeId,
      motivation,
    }: {
      companyId: string;
      employeeId: string;
      motivation: string;
    }) => {
      const response = await axios.post(
        `${BASE_URL}/requestPromotion/${employeeId}/${companyId}`,
        { Motivation: motivation }
      );
      return response.data;
    },
    {
      onSuccess: (data) => {
        const Company = data.Company;
        const PromotionRequests = data.PromotionRequest;
        const Employee = data.Employee;
        dispatch(updateEmployee(Employee));
        dispatch(updateCompany(Company));
        dispatch(setPromotionRequest(PromotionRequests));
        toast({
          title: "Succès",
          description: "Demande de promotion envoyée avec succès",
          variant: "default",
        });
        queryClient.invalidateQueries([
          "promotionStatus",
          data.PromotionRequest.CompanyId,
          data.PromotionRequest.EmployeeId,
        ]);
      },
      onError: (error: any) => {
        toast({
          title: "Erreur",
          description:
            error.response?.data?.message || "Échec de la demande de promotion",
          variant: "destructive",
        });
      },
    }
  );
};

export const useViewPromotionStatus = (
  companyId: string,
  employeeId: string
) => {
  const dispatch = useDispatch();
  const { toast } = useToast();

  return useQuery({
    queryKey: ["promotionStatus", companyId, employeeId],
    queryFn: async () => {
      // Vérifier que les deux paramètres sont définis et non vides
      if (!companyId || !employeeId) {
        throw new Error("CompanyId et EmployeeId sont requis");
      }

      const response = await axios.get(
        `${BASE_URL}/status/${employeeId}/${companyId}`
      );
      return response.data;
    },
    onSuccess: (data) => {
      // Vérifier si data.PromotionRequest est un tableau ou un objet
      if (Array.isArray(data.PromotionRequest)) {
        // Si c'est un tableau vide, on nettoie le state
        if (data.PromotionRequest.length === 0) {
          dispatch(clearPromotionRequests());
        } else {
          // Si c'est un tableau avec des éléments, on prend le premier
          dispatch(setPromotionRequest(data.PromotionRequest[0]));
        }
      } else {
        // Si c'est un objet, on l'utilise directement
        dispatch(setPromotionRequest(data.PromotionRequest));
      }
    },
    onError: (error: any) => {
      console.error(
        "Erreur lors de la récupération du statut de promotion:",
        error
      );
      dispatch(clearPromotionRequests());
      toast({
        title: "Erreur",
        description:
          error.response?.data?.message ||
          "Échec de la récupération du statut de promotion",
        variant: "destructive",
      });
    },
    // Ne pas exécuter la requête si les paramètres sont vides
    enabled: Boolean(companyId) && Boolean(employeeId),
    // Retry seulement une fois en cas d'erreur
    retry: 1,
  });
};

export const useCancelPromotionRequest = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const dispatch = useDispatch();

  return useMutation(
    async ({
      companyId,
      employeeId,
    }: {
      companyId: string;
      employeeId: string;
    }) => {
      const response = await axios.delete(
        `${BASE_URL}/cancelPromotionRequest/${employeeId}/${companyId}`
      );
      return response.data;
    },
    {
      onSuccess: (data) => {
        const Company = data.Company;
        const Employee = data.Employee;
        dispatch(updateEmployee(Employee));
        dispatch(updateCompany(Company));
        dispatch(clearPromotionRequests());
        toast({
          title: "Succès",
          description: "Demande de promotion annulée avec succès",
          variant: "default",
        });
        queryClient.invalidateQueries([
          "promotionStatus",
          data.PromotionRequest.CompanyId,
          data.PromotionRequest.EmployeeId,
        ]);
      },
      onError: (error: any) => {
        toast({
          title: "Erreur",
          description:
            error.response?.data?.message ||
            "Échec de l'annulation de la demande de promotion",
          variant: "destructive",
        });
      },
    }
  );
};
