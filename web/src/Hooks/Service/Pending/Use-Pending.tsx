import axios from "axios";
import { useMutation, useQuery } from "react-query";
import { useToast } from "@/Hooks/Ui/use-toast";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  addJoinRequest,
  updateJoinRequest,
} from "@/Redux/Company/Company Request/Join Request Slice";
import { setCompanyInformation } from "@/Redux/Company/Company Information/Company Information Slice";

const URL = `${import.meta.env.VITE_API_URL}/pending/pending`;

export const useJoinCompany = (id: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useMutation(
    async (data: {
      companyId: string;
      occupation: string;
      linkedInProfile?: string;
      userDescription: string;
      companyEmail?: string;
    }) => {
      const response = await axios.post(`${URL}/join-company/${id}`, data);
      return response.data;
    },
    {
      onSuccess: (data) => {
        const JoinRequest = data.JoinRequest;
        dispatch(addJoinRequest(JoinRequest));
        toast({
          title: "Succès",
          description: "Vous avez rejoint l'entreprise avec succès.",
        });
      },
      onError: (error) => {
        console.error("Error during role verification:", error);
        toast({
          title: "Erreur",
          description:
            "Une erreur s'est produite lors de la vérification du rôle. Veuillez réessayer.",
          variant: "destructive",
        });
      },
    }
  );
};
export const useCancelJoinCompany = (id: string, companyid: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return useMutation(
    async () => {
      const response = await axios.put(
        `${URL}/cancel-request/${id}/${companyid}`
      );
      return response.data;
    },
    {
      onSuccess: (data) => {
        const JoinRequest = data.JoinRequest;
        dispatch(updateJoinRequest(JoinRequest));
        toast({
          title: "Succès",
          description:
            "Vous avez annulé votre demande de rejoindre l'entreprise.",
        });
        navigate("/pending/select-company");
      },
      onError: (error) => {
        console.error("Error during role verification:", error);
        toast({
          title: "Erreur",
          description:
            "Une erreur s'est produite lors de la vérification du rôle. Veuillez réessayer.",
          variant: "destructive",
        });
      },
    }
  );
};
export const useViewRequest = (id: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useQuery(
    ["view-request", id],
    async () => {
      if (!id) {
        throw new Error("Invalid parameters: id is missing");
      }

      const response = await axios.get(`${URL}/view-request/${id}`);
      return response.data;
    },
    {
      onSuccess: (data) => {
        const JoinRequest = data.JoinRequest;
        const CompanyInformation = data.CompanyInformation;
        dispatch(setCompanyInformation(CompanyInformation));
        dispatch(updateJoinRequest(JoinRequest));
      },
      onError: (error) => {
        console.error("Error during role verification:", error);

        const errorMessage =
          "Une erreur s'est produite lors de la vérification de la requête. Veuillez réessayer.";

        toast({
          title: "Erreur",
          description: errorMessage,
          variant: "destructive",
        });
      },
    }
  );
};
export const useViewRequestFromCompany = (id: string, companyid: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useQuery(
    ["view-request-from-company", id, companyid],
    async () => {
      if (!id) {
        throw new Error("Invalid parameters: id is missing");
      }

      const response = await axios.get(
        `${URL}/get-request-company/${id}/${companyid}`
      );
      return response.data;
    },
    {
      onSuccess: (data) => {
        const JoinRequest = data.JoinRequest;
        const CompanyInformation = data.CompanyInformation;
        dispatch(setCompanyInformation(CompanyInformation));
        dispatch(updateJoinRequest(JoinRequest));
      },
      onError: (error) => {
        console.error("Error during role verification:", error);

        const errorMessage =
          "Une erreur s'est produite lors de la vérification de la requête. Veuillez réessayer.";

        toast({
          title: "Erreur",
          description: errorMessage,
          variant: "destructive",
        });
      },
    }
  );
};
