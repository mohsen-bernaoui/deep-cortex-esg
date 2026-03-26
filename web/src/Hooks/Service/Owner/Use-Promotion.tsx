import { useQuery, useMutation, useQueryClient } from "react-query";
import axios from "axios";
import type { PromotionRequest } from "@/Types/Company/Company Request/Promotion Request";
import { useToast } from "@/Hooks/Ui/use-toast";
import { useDispatch } from "react-redux";
import { setPromotionRequests } from "@/Redux/Company/Company Request/Promotion Request Slice";

const URL = `${import.meta.env.VITE_API_URL}/owner/promotion-requests`;

export const usePromotionRequests = (companyId: string | null) => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useQuery<PromotionRequest[]>(
    ["promotionRequests", companyId],
    async () => {
      const response = await axios.get(`${URL}/${companyId}`);
      return response.data;
    },
    {
      enabled: !!companyId,
      onSuccess: (data) => {
        dispatch(setPromotionRequests(data));
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de récupérer les demandes de promotion",
          variant: "destructive",
        });
      },
    }
  );
};

export const usePromotionRequest = (requestId: string | null) => {
  const { toast } = useToast();

  return useQuery<PromotionRequest>(
    ["promotionRequest", requestId],
    async () => {
      const response = await axios.get(`${URL}/request/${requestId}`);
      return response.data;
    },
    {
      enabled: !!requestId,
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de récupérer les détails de la demande",
          variant: "destructive",
        });
      },
    }
  );
};

export const useApprovePromotionRequest = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(
    async ({
      requestId,
      companyId,
      ownerId,
      setDialogOpen,
    }: {
      requestId: string;
      companyId: string;
      ownerId: string;
      setDialogOpen?: (open: boolean) => void;
    }) => {
      const response = await axios.post(`${URL}/${requestId}/approve`, {
        companyId,
        ownerId,
      });

      if (response.status === 200) {
        toast({
          title: "Succès",
          description: "Demande de promotion approuvée avec succès",
          variant: "default",
        });

        if (setDialogOpen) {
          setDialogOpen(false);
        }
      }

      return response.data;
    },
    {
      onSuccess: (data, variables) => {
        queryClient.invalidateQueries([
          "promotionRequests",
          variables.companyId,
        ]);
        queryClient.invalidateQueries([
          "promotionRequest",
          variables.requestId,
        ]);
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible d'approuver la demande de promotion",
          variant: "destructive",
        });
      },
    }
  );
};

export const useRejectPromotionRequest = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(
    async ({
      requestId,
      companyId,
      ownerId,
      reason,
      setDialogOpen,
    }: {
      requestId: string;
      companyId: string;
      ownerId: string;
      reason?: string;
      setDialogOpen?: (open: boolean) => void;
    }) => {
      const response = await axios.post(`${URL}/${requestId}/reject`, {
        companyId,
        ownerId,
        reason,
      });

      if (response.status === 200) {
        toast({
          title: "Succès",
          description: "Demande de promotion refusée",
          variant: "default",
        });

        if (setDialogOpen) {
          setDialogOpen(false);
        }
      }

      return response.data;
    },
    {
      onSuccess: (data, variables) => {
        queryClient.invalidateQueries([
          "promotionRequests",
          variables.companyId,
        ]);
        queryClient.invalidateQueries([
          "promotionRequest",
          variables.requestId,
        ]);
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de refuser la demande de promotion",
          variant: "destructive",
        });
      },
    }
  );
};
