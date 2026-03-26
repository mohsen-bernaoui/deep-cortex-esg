import { useToast } from "@/Hooks/Ui/use-toast";
import { useQuery, useMutation, useQueryClient } from "react-query";
import axios from "axios";
import { useDispatch } from "react-redux";

const BASE_URL = `${import.meta.env.VITE_API_URL}/superadmin/employee/employees`;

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

// Employee Queries
export const useGetEmployeeDetails = (employeeId: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useQuery(
    ["employee", employeeId],
    async () => {
      const response = await axios.get(`${BASE_URL}/${employeeId}`);
      return response.data;
    },
    {
      enabled: !!employeeId,
      onSuccess: (data) => {
        // You can dispatch data to Redux store here if needed
        // dispatch(setEmployee(data.Employee));
        // dispatch(setUser(data.User));
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useGetAllEmployees = (params: {
  companyId?: string;
  active?: boolean;
  page?: number;
  limit?: number;
}) => {
  const { toast } = useToast();

  return useQuery(
    ["employees", params],
    async () => {
      const response = await axios.get(BASE_URL, { params });
      return response.data;
    },
    {
      onError: (error) => handleError(error, toast),
    }
  );
};

// Employee Mutations
export const useAddEmployee = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (joinRequestId: string) => {
      const response = await axios.post(
        `${BASE_URL}/join-requests/${joinRequestId}/approve`,
        {}
      );
      return response.data;
    },
    {
      onSuccess: (data, joinRequestId) => {
        queryClient.invalidateQueries(["employees"]);
        queryClient.invalidateQueries(["joinRequests"]);
        toast({
          title: "Success",
          description: "Employee added successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useRemoveEmployee = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      employeeId,
      leaveReason,
    }: {
      employeeId: string;
      leaveReason?: string;
    }) => {
      const response = await axios.patch(`${BASE_URL}/${employeeId}/remove`, {
        leaveReason,
      });
      return response.data;
    },
    {
      onSuccess: (data, { employeeId }) => {
        queryClient.invalidateQueries(["employees"]);
        queryClient.invalidateQueries(["employee", employeeId]);
        toast({
          title: "Success",
          description: "Employee removed successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useArchiveEmployee = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (employeeId: string) => {
      const response = await axios.patch(
        `${BASE_URL}/${employeeId}/archive`,
        {}
      );
      return response.data;
    },
    {
      onSuccess: (data, employeeId) => {
        queryClient.invalidateQueries(["employees"]);
        queryClient.invalidateQueries(["employee", employeeId]);
        toast({
          title: "Success",
          description: "Employee archived successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useRestoreEmployee = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (employeeId: string) => {
      const response = await axios.patch(
        `${BASE_URL}/${employeeId}/restore`,
        {}
      );
      return response.data;
    },
    {
      onSuccess: (data, employeeId) => {
        queryClient.invalidateQueries(["employees"]);
        queryClient.invalidateQueries(["employee", employeeId]);
        toast({
          title: "Success",
          description: "Employee restored successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useDeleteEmployee = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (employeeId: string) => {
      const response = await axios.delete(`${BASE_URL}/${employeeId}`);
      return response.data;
    },
    {
      onSuccess: (data, employeeId) => {
        queryClient.invalidateQueries(["employees"]);
        queryClient.removeQueries(["employee", employeeId]);
        toast({
          title: "Success",
          description: "Employee permanently deleted",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useUpdateEmployeeDetails = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      employeeId,
      updateData,
    }: {
      employeeId: string;
      updateData: any;
    }) => {
      const response = await axios.put(`${BASE_URL}/${employeeId}`, updateData);
      return response.data;
    },
    {
      onSuccess: (data, { employeeId }) => {
        queryClient.invalidateQueries(["employees"]);
        queryClient.invalidateQueries(["employee", employeeId]);
        toast({
          title: "Success",
          description: "Employee details updated successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const usePromoteEmployee = () => {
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
        `${BASE_URL}/${employeeId}/promote`,
        promotionData
      );
      return response.data;
    },
    {
      onSuccess: (data, { employeeId }) => {
        queryClient.invalidateQueries(["employees"]);
        queryClient.invalidateQueries(["employee", employeeId]);
        queryClient.invalidateQueries(["owners"]);
        toast({
          title: "Success",
          description: "Employee promoted to owner successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};
