import { useToast } from "@/Hooks/Ui/use-toast";
import { useQuery, useMutation, useQueryClient } from "react-query";
import axios from "axios";
import { useDispatch } from "react-redux";

const BASE_URL = `${import.meta.env.VITE_API_URL}/superadmin/esgDocument`;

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

// ESG Document Queries
export const useGetEsgDocumentDetails = (
  documentType: "environment" | "social" | "governance",
  documentId: string,
  companyId: string
) => {
  const { toast } = useToast();

  return useQuery(
    ["esgDocument", documentType, documentId, companyId],
    async () => {
      const response = await axios.get(
        `${BASE_URL}/${documentType}/documents/${documentId}`,
        { data: { companyId } }
      );
      return response.data;
    },
    {
      enabled: !!documentId && !!companyId,
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useGetAllEsgDocuments = (
  documentType: "environment" | "social" | "governance",
  params: {
    companyId: string;
    status?: string;
    active?: boolean;
    page?: number;
    limit?: number;
  }
) => {
  const { toast } = useToast();

  return useQuery(
    ["esgDocuments", documentType, params],
    async () => {
      const response = await axios.get(
        `${BASE_URL}/${documentType}/documents`,
        {
          params,
        }
      );
      return response.data;
    },
    {
      enabled: !!params.companyId,
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useGetEsgSummary = (companyId: string) => {
  const { toast } = useToast();

  return useQuery(
    ["esgSummary", companyId],
    async () => {
      const response = await axios.get(
        `${BASE_URL}/companies/${companyId}/summary`
      );
      return response.data;
    },
    {
      enabled: !!companyId,
      onError: (error) => handleError(error, toast),
    }
  );
};

// ESG Document Mutations
export const useValidateEsgDocument = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      documentType,
      documentId,
      companyId,
    }: {
      documentType: "environment" | "social" | "governance";
      documentId: string;
      companyId: string;
    }) => {
      const response = await axios.patch(
        `${BASE_URL}/${documentType}/documents/${documentId}/validate`,
        { companyId }
      );
      return response.data;
    },
    {
      onSuccess: (data, { documentType, documentId, companyId }) => {
        queryClient.invalidateQueries(["esgDocuments", documentType]);
        queryClient.invalidateQueries([
          "esgDocument",
          documentType,
          documentId,
          companyId,
        ]);
        queryClient.invalidateQueries(["esgSummary", companyId]);
        toast({
          title: "Success",
          description: "ESG document validated successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useApproveEsgDocument = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      documentType,
      documentId,
      companyId,
      comments,
    }: {
      documentType: "environment" | "social" | "governance";
      documentId: string;
      companyId: string;
      comments?: string;
    }) => {
      const response = await axios.patch(
        `${BASE_URL}/${documentType}/documents/${documentId}/approve`,
        { companyId, comments }
      );
      return response.data;
    },
    {
      onSuccess: (data, { documentType, documentId, companyId }) => {
        queryClient.invalidateQueries(["esgDocuments", documentType]);
        queryClient.invalidateQueries([
          "esgDocument",
          documentType,
          documentId,
          companyId,
        ]);
        queryClient.invalidateQueries(["esgSummary", companyId]);
        toast({
          title: "Success",
          description: "ESG document approved successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useRejectEsgDocument = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      documentType,
      documentId,
      companyId,
      comments,
    }: {
      documentType: "environment" | "social" | "governance";
      documentId: string;
      companyId: string;
      comments?: string;
    }) => {
      const response = await axios.patch(
        `${BASE_URL}/${documentType}/documents/${documentId}/reject`,
        { companyId, comments }
      );
      return response.data;
    },
    {
      onSuccess: (data, { documentType, documentId, companyId }) => {
        queryClient.invalidateQueries(["esgDocuments", documentType]);
        queryClient.invalidateQueries([
          "esgDocument",
          documentType,
          documentId,
          companyId,
        ]);
        queryClient.invalidateQueries(["esgSummary", companyId]);
        toast({
          title: "Success",
          description: "ESG document rejected successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useArchiveEsgDocument = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      documentType,
      documentId,
      companyId,
    }: {
      documentType: "environment" | "social" | "governance";
      documentId: string;
      companyId: string;
    }) => {
      const response = await axios.patch(
        `${BASE_URL}/${documentType}/documents/${documentId}/archive`,
        { companyId }
      );
      return response.data;
    },
    {
      onSuccess: (data, { documentType, documentId, companyId }) => {
        queryClient.invalidateQueries(["esgDocuments", documentType]);
        queryClient.invalidateQueries([
          "esgDocument",
          documentType,
          documentId,
          companyId,
        ]);
        queryClient.invalidateQueries(["esgSummary", companyId]);
        toast({
          title: "Success",
          description: "ESG document archived successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useRestoreEsgDocument = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      documentType,
      documentId,
      companyId,
    }: {
      documentType: "environment" | "social" | "governance";
      documentId: string;
      companyId: string;
    }) => {
      const response = await axios.patch(
        `${BASE_URL}/${documentType}/documents/${documentId}/restore`,
        { companyId }
      );
      return response.data;
    },
    {
      onSuccess: (data, { documentType, documentId, companyId }) => {
        queryClient.invalidateQueries(["esgDocuments", documentType]);
        queryClient.invalidateQueries([
          "esgDocument",
          documentType,
          documentId,
          companyId,
        ]);
        queryClient.invalidateQueries(["esgSummary", companyId]);
        toast({
          title: "Success",
          description: "ESG document restored successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useDeleteEsgDocument = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      documentType,
      documentId,
      companyId,
    }: {
      documentType: "environment" | "social" | "governance";
      documentId: string;
      companyId: string;
    }) => {
      const response = await axios.delete(
        `${BASE_URL}/${documentType}/documents/${documentId}`,
        { data: { companyId } }
      );
      return response.data;
    },
    {
      onSuccess: (data, { documentType, companyId }) => {
        queryClient.invalidateQueries(["esgDocuments", documentType]);
        queryClient.invalidateQueries(["esgSummary", companyId]);
        toast({
          title: "Success",
          description: "ESG document permanently deleted",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useUpdateEsgDocumentDetails = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      documentType,
      documentId,
      companyId,
      updateData,
    }: {
      documentType: "environment" | "social" | "governance";
      documentId: string;
      companyId: string;
      updateData: any;
    }) => {
      const response = await axios.put(
        `${BASE_URL}/${documentType}/documents/${documentId}`,
        { ...updateData, companyId }
      );
      return response.data;
    },
    {
      onSuccess: (data, { documentType, documentId, companyId }) => {
        queryClient.invalidateQueries(["esgDocuments", documentType]);
        queryClient.invalidateQueries([
          "esgDocument",
          documentType,
          documentId,
          companyId,
        ]);
        toast({
          title: "Success",
          description: "ESG document updated successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};
