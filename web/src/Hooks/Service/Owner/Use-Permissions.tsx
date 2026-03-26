import { useToast } from "@/Hooks/Ui/use-toast";
import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { useDispatch } from "react-redux";
import {
  setPermissions,
  setUserPermissions,
} from "@/Redux/Company/Permission/Permissions Slice";

const BASE_URL = `${import.meta.env.VITE_API_URL}/owner/permissions`;

export const useGetPermissions = (companyId: string | null) => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useQuery(
    ["permissions", companyId],
    async () => {
      if (!companyId) return [];
      const response = await axios.get(`${BASE_URL}/${companyId}`);
      return response.data.permissions;
    },
    {
      enabled: !!companyId,
      onSuccess: (data) => {
        dispatch(setPermissions(data));
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de récupérer les permissions",
          variant: "destructive",
        });
      },
    }
  );
};

export const useGetUserPermissions = (companyId: string | null) => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useQuery(
    ["userPermissions", companyId],
    async () => {
      if (!companyId) return [];
      const response = await axios.get(`${BASE_URL}/${companyId}/users`);
      return response.data.userPermissions;
    },
    {
      enabled: !!companyId,
      onSuccess: (data: any[]) => {
        // Map backend UserId → userId for Redux slice
        const mapped = data.map((up) => ({
          userId: up.UserId?._id || up.UserId,
          permissions: up.permissions,
        }));
        dispatch(setUserPermissions(mapped));
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de récupérer les permissions des utilisateurs",
          variant: "destructive",
        });
      },
    }
  );
};

export const useUpdateUserPermission = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(
    async ({
      userId,
      companyId,
      permissions,
    }: {
      userId: string;
      companyId: string;
      permissions: string[];
    }) => {
      const response = await axios.put(`${BASE_URL}/${companyId}/users/${userId}`, {
        permissions,
      });
      return response.data;
    },
    {
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries(["userPermissions", variables.companyId]);
        toast({
          title: "Succès",
          description: "Permissions mises à jour avec succès",
          variant: "default",
        });
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de mettre à jour les permissions",
          variant: "destructive",
        });
      },
    }
  );
};

export const useToggleUserPermission = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(
    async ({
      userId,
      companyId,
      permissionId,
      granted,
    }: {
      userId: string;
      companyId: string;
      permissionId: string;
      granted: boolean;
    }) => {
      const response = await axios.patch(
        `${BASE_URL}/${companyId}/users/${userId}/toggle`,
        { permissionId, granted }
      );
      return response.data;
    },
    {
      onSuccess: (_, variables) => {
        queryClient.invalidateQueries(["userPermissions", variables.companyId]);
        toast({
          title: "Succès",
          description: "Permission modifiée avec succès",
          variant: "default",
        });
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de modifier la permission",
          variant: "destructive",
        });
      },
    }
  );
};
