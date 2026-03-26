import { useToast } from "@/Hooks/Ui/use-toast";
import { useQuery, useMutation, useQueryClient } from "react-query";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setUser } from "@/Redux/User/User Slice";
import { setUserInformation } from "@/Redux/User/User Information Slice";

const BASE_URL = `${import.meta.env.VITE_API_URL}/superadmin/profile`;

// Helper function for error handling
const handleError = (error: any, toast: any) => {
  console.error("API Error:", error);
  toast({
    title: "Error",
    description:
      error.response?.data?.message ?? "An unexpected error occurred",
    variant: "destructive",
  });
};

export const useGetProfile = (id: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useQuery(
    ["getProfile", id],
    async () => {
      const response = await axios.get(`${BASE_URL}/${id}`);
      return response.data;
    },
    {
      enabled: !!id,
      onSuccess: (data) => {
        dispatch(setUser(data.User));
        dispatch(setUserInformation(data.UserInformation));
      },
      onError: (error) => handleError(error, toast),
    }
  );
};
export const useUpdateProfile = (id: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  return useMutation(
    async (data: any) => {
      const response = await axios.put(`${BASE_URL}/${id}`, data);
      return response.data;
    },
    {
      onSuccess: (data) => {
        dispatch(setUser(data.User));
        dispatch(setUserInformation(data.UserInformation));
        toast({
          title: "Succès",
          description: "Le profil a été mis à jour avec succès.",
        });
        queryClient.invalidateQueries(["getProfile", id]);
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useDeleteAdmin = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (id: string) => {
      const response = await axios.delete(`${BASE_URL}/admin/${id}`);
      return response.data;
    },
    {
      onSuccess: () => {
        toast({
          title: "Success",
          description: "Admin deleted successfully",
        });
        queryClient.invalidateQueries(["getAllUsers"]);
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useArchiveAdmin = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({ id, archive }: { id: string; archive: boolean }) => {
      const response = await axios.patch(`${BASE_URL}/admin/${id}/archive`, {
        archive,
      });
      return response.data;
    },
    {
      onSuccess: (_, variables) => {
        toast({
          title: "Success",
          description: variables.archive
            ? "Admin archived successfully"
            : "Admin unarchived successfully",
        });
        queryClient.invalidateQueries(["getAllUsers"]);
      },
      onError: (error) => handleError(error, toast),
    }
  );
};
export const useUpdatePermissions = (id: string) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (permissions: any) => {
      const response = await axios.patch(`${BASE_URL}/${id}/permissions`, {
        permissions,
      });
      return response.data;
    },
    {
      onSuccess: () => {
        toast({
          title: "Succès",
          description: "Les permissions ont été mises à jour.",
        });
        queryClient.invalidateQueries(["getProfile", id]);
      },
      onError: (error) => handleError(error, toast),
    }
  );
};
export const useGetAllUsers = (params?: {
  page?: number;
  limit?: number;
  role?: string;
  search?: string;
}) => {
  const { toast } = useToast();
  return useQuery(
    ["getAllUsers", params],
    async () => {
      const query = new URLSearchParams(params as any).toString();
      const response = await axios.get(`${BASE_URL}?${query}`);
      return response.data;
    },
    {
      onError: (error) => handleError(error, toast),
    }
  );
};
