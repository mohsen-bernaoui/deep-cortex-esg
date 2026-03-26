import { useToast } from "@/Hooks/Ui/use-toast";
import { Company } from "@/Types/Company/Company";
import { CompanyInformation } from "@/Types/Company/Company Information/Company Information";
import { useQuery, useMutation, useQueryClient } from "react-query";
import axios from "axios";
import { useDispatch } from "react-redux";

const BASE_URL = `${import.meta.env.VITE_API_URL}/superadmin/company/companies`;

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

// Company Queries
export const useGetCompanyDetails = (companyId: string) => {
  const { toast } = useToast();

  return useQuery(
    ["company", companyId],
    async () => {
      const response = await axios.get(`${BASE_URL}/${companyId}`);
      return response.data;
    },
    {
      enabled: !!companyId,
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useGetAllCompanies = (params: {
  verified?: boolean;
  active?: boolean;
  page?: number;
  limit?: number;
}) => {
  const { toast } = useToast();

  return useQuery(
    ["companies", params],
    async () => {
      const response = await axios.get(BASE_URL, { params });
      return response.data;
    },
    {
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useGetAllCompanyEmployees = (
  companyId: string,
  params: { active?: boolean; page?: number; limit?: number }
) => {
  const { toast } = useToast();

  return useQuery(
    ["companyEmployees", companyId, params],
    async () => {
      const response = await axios.get(`${BASE_URL}/${companyId}/employees`, {
        params,
      });
      return response.data;
    },
    {
      enabled: !!companyId,
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useGetAllCompanyOwners = (
  companyId: string,
  params: { active?: boolean; page?: number; limit?: number }
) => {
  const { toast } = useToast();

  return useQuery(
    ["companyOwners", companyId, params],
    async () => {
      const response = await axios.get(`${BASE_URL}/${companyId}/owners`, {
        params,
      });
      return response.data;
    },
    {
      enabled: !!companyId,
      onError: (error) => handleError(error, toast),
    }
  );
};

// Company Mutations
export const useCreateCompany = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (data: {
      companyData: Company;
      companyInfoData: CompanyInformation;
      ownerId: string;
    }) => {
      const response = await axios.post(BASE_URL, data);
      return response.data;
    },
    {
      onSuccess: (data) => {
        queryClient.invalidateQueries(["companies"]);
        toast({
          title: "Success",
          description: "Company created successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useVerifyCompany = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (companyId: string) => {
      const response = await axios.patch(`${BASE_URL}/${companyId}/verify`, {});
      return response.data;
    },
    {
      onSuccess: (data, companyId) => {
        queryClient.invalidateQueries(["companies"]);
        queryClient.invalidateQueries(["company", companyId]);
        toast({
          title: "Success",
          description: "Company verified successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useRejectCompany = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({ companyId, reason }: { companyId: string; reason: string }) => {
      const response = await axios.patch(`${BASE_URL}/${companyId}/reject`, {
        reason,
      });
      return response.data;
    },
    {
      onSuccess: (data, { companyId }) => {
        queryClient.invalidateQueries(["companies"]);
        queryClient.invalidateQueries(["company", companyId]);
        toast({
          title: "Success",
          description: "Company rejected successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useArchiveCompany = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (companyId: string) => {
      const response = await axios.patch(
        `${BASE_URL}/${companyId}/archive`,
        {}
      );
      return response.data;
    },
    {
      onSuccess: (data, companyId) => {
        queryClient.invalidateQueries(["companies"]);
        queryClient.invalidateQueries(["company", companyId]);
        toast({
          title: "Success",
          description: "Company archived successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useRestoreCompany = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (companyId: string) => {
      const response = await axios.patch(
        `${BASE_URL}/${companyId}/restore`,
        {}
      );
      return response.data;
    },
    {
      onSuccess: (data, companyId) => {
        queryClient.invalidateQueries(["companies"]);
        queryClient.invalidateQueries(["company", companyId]);
        toast({
          title: "Success",
          description: "Company restored successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useDeleteCompany = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (companyId: string) => {
      const response = await axios.delete(`${BASE_URL}/${companyId}`);
      return response.data;
    },
    {
      onSuccess: (data, companyId) => {
        queryClient.invalidateQueries(["companies"]);
        queryClient.removeQueries(["company", companyId]);
        toast({
          title: "Success",
          description: "Company deleted permanently",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useUpdateCompanyDetails = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      companyId,
      companyData,
      companyInfoData,
    }: {
      companyId: string;
      companyData: Company;
      companyInfoData: CompanyInformation;
    }) => {
      const response = await axios.put(`${BASE_URL}/${companyId}`, {
        companyData,
        companyInfoData,
      });
      return response.data;
    },
    {
      onSuccess: (data, { companyId }) => {
        queryClient.invalidateQueries(["companies"]);
        queryClient.invalidateQueries(["company", companyId]);
        toast({
          title: "Success",
          description: "Company details updated successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useAddOwnerToCompany = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      companyId,
      userId,
      occupation,
      linkedInProfile,
      userDescription,
    }: {
      companyId: string;
      userId: string;
      occupation: string;
      linkedInProfile: string;
      userDescription: string;
    }) => {
      const response = await axios.post(
        `${BASE_URL}/${companyId}/owners/${userId}`,
        { occupation, linkedInProfile, userDescription }
      );
      return response.data;
    },
    {
      onSuccess: (data, { companyId }) => {
        queryClient.invalidateQueries(["companyOwners", companyId]);
        queryClient.invalidateQueries(["company", companyId]);
        toast({
          title: "Success",
          description: "Owner added to company successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useRemoveOwnerFromCompany = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({ companyId, ownerId }: { companyId: string; ownerId: string }) => {
      const response = await axios.delete(
        `${BASE_URL}/${companyId}/owners/${ownerId}`
      );
      return response.data;
    },
    {
      onSuccess: (data, { companyId }) => {
        queryClient.invalidateQueries(["companyOwners", companyId]);
        queryClient.invalidateQueries(["company", companyId]);
        toast({
          title: "Success",
          description: "Owner removed from company successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};
