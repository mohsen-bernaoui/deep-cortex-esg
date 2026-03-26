import { useToast } from "@/Hooks/Ui/use-toast";
import { removeOwner, setOwners } from "@/Redux/Company/Roles/Owner Slice";

import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { useDispatch } from "react-redux";

const BASE_URL = `${import.meta.env.VITE_API_URL}/owner/ownership`;

export const useGetOwners = (companyId: string | null) => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useQuery(
    ["owners", companyId],
    async () => {
      const response = await axios.get(`${BASE_URL}/getOwnerList/${companyId}`);
      return response.data;
    },
    {
      enabled: !!companyId,
      onSuccess: (data) => {
        dispatch(setOwners(data.Owners));
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de récupérer la liste des propriétaires",
          variant: "destructive",
        });
      },
    }
  );
};

export const useTransferOwnership = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useMutation(
    async ({
      oldOwnerId,
      newOwnerId,
      companyId,
    }: {
      oldOwnerId: string;
      newOwnerId: string;
      companyId: string;
    }) => {
      const response = await axios.post(`${BASE_URL}/transferOwnership`, {
        oldOwnerId,
        newOwnerId,
        companyId,
      });
      return response.data;
    },
    {
      onSuccess: (data, variables) => {
        dispatch(setOwners(data.Owners));
        queryClient.invalidateQueries(["owners", variables.companyId]);
        toast({
          title: "Succès",
          description: "Propriété transférée avec succès",
          variant: "default",
        });
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de transférer la propriété",
          variant: "destructive",
        });
      },
    }
  );
};

export const useRemoveOwner = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useMutation(
    async ({
      ownerIdToRemove,
      companyId,
      majorityVoteIds,
    }: {
      ownerIdToRemove: string;
      companyId: string;
      majorityVoteIds: string[];
    }) => {
      const response = await axios.post(`${BASE_URL}/removeOwner`, {
        ownerIdToRemove,
        companyId,
        majorityVoteIds,
      });
      return response.data;
    },
    {
      onSuccess: (variables) => {
        dispatch(removeOwner(variables.ownerIdToRemove));
        queryClient.invalidateQueries(["owners", variables.companyId]);
        toast({
          title: "Succès",
          description: "Propriétaire retiré avec succès",
          variant: "default",
        });
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de retirer le propriétaire",
          variant: "destructive",
        });
      },
    }
  );
};

export const useRequestOwnershipTransfer = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(
    async ({
      leavingOwnerId,
      companyId,
    }: {
      leavingOwnerId: string;
      companyId: string;
    }) => {
      const response = await axios.post(
        `${BASE_URL}/requestOwnershipTransfer`,
        {
          leavingOwnerId,
          companyId,
        }
      );
      return response.data;
    },
    {
      onSuccess: (variables) => {
        queryClient.invalidateQueries(["owners", variables.companyId]);
        toast({
          title: "Succès",
          description: "Demande de transfert de propriété envoyée avec succès",
          variant: "default",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Erreur",
          description:
            error.response?.data?.error ||
            "Impossible de demander le transfert de propriété",
          variant: "destructive",
        });
      },
    }
  );
};
