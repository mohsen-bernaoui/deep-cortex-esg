import { useToast } from "@/Hooks/Ui/use-toast";
import { useQuery, useMutation, useQueryClient } from "react-query";
import axios from "axios";
import { useDispatch } from "react-redux";

const BASE_URL = `${import.meta.env.VITE_API_URL}/superadmin/verification`;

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

// Verification Queries
export const useGetVerificationStatus = (companyId: string) => {
  const { toast } = useToast();

  return useQuery(
    ["verificationStatus", companyId],
    async () => {
      const response = await axios.get(
        `${BASE_URL}/companies/${companyId}/verification-status`
      );
      return response.data;
    },
    {
      enabled: !!companyId,
      onError: (error) => handleError(error, toast),
    }
  );
};

// Verification Mutations
export const useVerifyCompanyAndDocuments = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      companyId,
      comments,
    }: {
      companyId: string;
      comments?: string;
    }) => {
      const response = await axios.patch(
        `${BASE_URL}/companies/${companyId}/verify`,
        { comments }
      );
      return response.data;
    },
    {
      onSuccess: (data, { companyId }) => {
        queryClient.invalidateQueries(["verificationStatus", companyId]);
        queryClient.invalidateQueries(["company", companyId]);
        queryClient.invalidateQueries(["companyDocuments", companyId]);
        toast({
          title: "Success",
          description: "Company and documents verified successfully",
          variant: "default",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useRejectVerification = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({ companyId, reason }: { companyId: string; reason: string }) => {
      const response = await axios.patch(
        `${BASE_URL}/companies/${companyId}/reject-verification`,
        { reason }
      );
      return response.data;
    },
    {
      onSuccess: (data, { companyId }) => {
        queryClient.invalidateQueries(["verificationStatus", companyId]);
        queryClient.invalidateQueries(["company", companyId]);
        toast({
          title: "Success",
          description: "Verification rejected successfully",
          variant: "default",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};
