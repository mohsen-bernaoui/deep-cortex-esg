import { useToast } from "@/Hooks/Ui/use-toast";
import { useQuery, useMutation, useQueryClient } from "react-query";
import axios from "axios";
import { useDispatch } from "react-redux";

const BASE_URL = `${import.meta.env.VITE_API_URL}/superadmin/user/users`;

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

// User Queries
export const useGetUserDetails = (userId: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useQuery(
    ["user", userId],
    async () => {
      const response = await axios.get(`${BASE_URL}/${userId}`);
      return response.data;
    },
    {
      enabled: !!userId,
      onSuccess: (data) => {
        // You can dispatch data to Redux store here if needed
        // dispatch(setUser(data.User));
        // dispatch(setUserInformation(data.UserInformation));
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useListAllUsers = (params: {
  role?: string;
  active?: boolean;
  page?: number;
  limit?: number;
}) => {
  const { toast } = useToast();

  return useQuery(
    ["users", params],
    async () => {
      const response = await axios.get(BASE_URL, { params });
      return response.data;
    },
    {
      onError: (error) => handleError(error, toast),
    }
  );
};

// User Mutations
export const useArchiveUser = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (userId: string) => {
      const response = await axios.patch(`${BASE_URL}/${userId}/archive`, {});
      return response.data;
    },
    {
      onSuccess: (data, userId) => {
        queryClient.invalidateQueries(["users"]);
        queryClient.invalidateQueries(["user", userId]);
        toast({
          title: "Success",
          description: "User archived successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useRestoreUser = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (userId: string) => {
      const response = await axios.patch(`${BASE_URL}/${userId}/restore`, {});
      return response.data;
    },
    {
      onSuccess: (data, userId) => {
        queryClient.invalidateQueries(["users"]);
        queryClient.invalidateQueries(["user", userId]);
        toast({
          title: "Success",
          description: "User restored successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useDeleteUser = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (userId: string) => {
      const response = await axios.delete(`${BASE_URL}/${userId}`);
      return response.data;
    },
    {
      onSuccess: (data, userId) => {
        queryClient.invalidateQueries(["users"]);
        queryClient.removeQueries(["user", userId]);
        toast({
          title: "Success",
          description: "User permanently deleted",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useUpdateUserRole = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({ userId, role }: { userId: string; role: string }) => {
      const response = await axios.patch(`${BASE_URL}/${userId}/role`, {
        role,
      });
      return response.data;
    },
    {
      onSuccess: (data, { userId }) => {
        queryClient.invalidateQueries(["users"]);
        queryClient.invalidateQueries(["user", userId]);
        toast({
          title: "Success",
          description: "User role updated successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};
