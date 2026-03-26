import { useToast } from "@/Hooks/Ui/use-toast";
import { useQuery, useMutation, useQueryClient } from "react-query";
import axios from "axios";
import { useDispatch } from "react-redux";

const BASE_URL = `${import.meta.env.VITE_API_URL}/superadmin/ownership`;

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

// Ownership Queries
export const useGetOwnershipDetails = (ownerId: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useQuery(
    ["owner", ownerId],
    async () => {
      const response = await axios.get(`${BASE_URL}/owners/${ownerId}`);
      return response.data;
    },
    {
      enabled: !!ownerId,
      onSuccess: (data) => {
        // You can dispatch data to Redux store here if needed
        // dispatch(setOwner(data.Owner));
        // dispatch(setUser(data.User));
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useGetAllOwners = (params: {
  companyId?: string;
  active?: boolean;
  ownership?: boolean;
  page?: number;
  limit?: number;
}) => {
  const { toast } = useToast();

  return useQuery(
    ["owners", params],
    async () => {
      const response = await axios.get(`${BASE_URL}/owners`, { params });
      return response.data;
    },
    {
      onError: (error) => handleError(error, toast),
    }
  );
};

// Ownership Mutations
export const useOverrideOwnershipRemoval = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (ownerId: string) => {
      const response = await axios.patch(
        `${BASE_URL}/owners/${ownerId}/override-removal`,
        {}
      );
      return response.data;
    },
    {
      onSuccess: (data, ownerId) => {
        queryClient.invalidateQueries(["owners"]);
        queryClient.invalidateQueries(["owner", ownerId]);
        toast({
          title: "Success",
          description: "Ownership removed by admin override",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const usePromoteEmployeeToOwner = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      employeeId,
      promotionData,
    }: {
      employeeId: string;
      promotionData: {
        occupation?: string;
        linkedInProfile?: string;
        userDescription?: string;
      };
    }) => {
      const response = await axios.post(
        `${BASE_URL}/employees/${employeeId}/promote-to-owner`,
        promotionData
      );
      return response.data;
    },
    {
      onSuccess: (data, { employeeId }) => {
        queryClient.invalidateQueries(["owners"]);
        queryClient.invalidateQueries(["employees"]);
        queryClient.invalidateQueries(["employee", employeeId]);
        toast({
          title: "Success",
          description: "Employee promoted to owner successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useTransferOwnership = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      fromOwnerId,
      toOwnerId,
    }: {
      fromOwnerId: string;
      toOwnerId: string;
    }) => {
      const response = await axios.patch(
        `${BASE_URL}/owners/${fromOwnerId}/transfer-to/${toOwnerId}`,
        {}
      );
      return response.data;
    },
    {
      onSuccess: (data, { fromOwnerId, toOwnerId }) => {
        queryClient.invalidateQueries(["owners"]);
        queryClient.invalidateQueries(["owner", fromOwnerId]);
        queryClient.invalidateQueries(["owner", toOwnerId]);
        toast({
          title: "Success",
          description: "Ownership transferred successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useRemoveOwner = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({ ownerId, reason }: { ownerId: string; reason: string }) => {
      const response = await axios.patch(
        `${BASE_URL}/owners/${ownerId}/remove`,
        { reason }
      );
      return response.data;
    },
    {
      onSuccess: (data, { ownerId }) => {
        queryClient.invalidateQueries(["owners"]);
        queryClient.invalidateQueries(["owner", ownerId]);
        toast({
          title: "Success",
          description: "Owner removed successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useDemoteOwner = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      ownerId,
      demotionData,
    }: {
      ownerId: string;
      demotionData: {
        occupation?: string;
        companyEmail?: string;
      };
    }) => {
      const response = await axios.post(
        `${BASE_URL}/owners/${ownerId}/demote-to-employee`,
        demotionData
      );
      return response.data;
    },
    {
      onSuccess: (data, { ownerId }) => {
        queryClient.invalidateQueries(["owners"]);
        queryClient.invalidateQueries(["employees"]);
        queryClient.invalidateQueries(["owner", ownerId]);
        toast({
          title: "Success",
          description: "Owner demoted to employee successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};
