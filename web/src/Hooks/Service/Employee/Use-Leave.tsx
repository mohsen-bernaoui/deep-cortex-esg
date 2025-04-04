import axios from "axios";
import { useToast } from "@/Hooks/Ui/use-toast";
import { useMutation, useQuery, useQueryClient } from "react-query";

const BASE_URL = "http://localhost:3000/employee/Leave";

export const useApplyLeave = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      companyId,
      employeeId,
      data,
    }: {
      companyId: string;
      employeeId: string;
      data: any;
    }) => {
      const response = await axios.post(
        `${BASE_URL}/apply/${companyId}/${employeeId}`,
        data
      );
      return response.data;
    },
    {
      onSuccess: (data) => {
        toast({
          title: "Success",
          description: "Leave applied successfully",
          variant: "default",
        });
        queryClient.invalidateQueries(["leaveStatus", data.LeaveRequest._id]);
      },
      onError: (error: any) => {
        toast({
          title: "Error",
          description:
            error.response?.data?.message || "Failed to apply for leave",
          variant: "destructive",
        });
      },
    }
  );
};

export const useLeaveCompany = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      companyId,
      employeeId,
      data,
    }: {
      companyId: string;
      employeeId: string;
      data: any;
    }) => {
      const response = await axios.post(
        `${BASE_URL}/leaveCompany/${companyId}/${employeeId}`,
        data
      );
      return response.data;
    },
    {
      onSuccess: () => {
        toast({
          title: "Success",
          description: "Leave request sent successfully",
          variant: "default",
        });
        queryClient.invalidateQueries(["user"]);
      },
      onError: (error: any) => {
        toast({
          title: "Error",
          description:
            error.response?.data?.message || "Failed to leave company",
          variant: "destructive",
        });
      },
    }
  );
};

export const useViewLeaveStatus = (leaveRequestId: string) => {
  return useQuery(["leaveStatus", leaveRequestId], async () => {
    const response = await axios.get(`${BASE_URL}/status/${leaveRequestId}`);
    return response.data.LeaveRequest;
  });
};

export const useCancelLeave = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (leaveRequestId: string) => {
      const response = await axios.delete(`${BASE_URL}/cancel/${leaveRequestId}`);
      return response.data;
    },
    {
      onSuccess: (data) => {
        toast({
          title: "Success",
          description: "Leave request cancelled successfully",
          variant: "default",
        });
        queryClient.invalidateQueries(["leaveStatus", data.LeaveRequest._id]);
      },
      onError: (error: any) => {
        toast({
          title: "Error",
          description:
            error.response?.data?.message || "Failed to cancel leave",
          variant: "destructive",
        });
      },
    }
  );
};
