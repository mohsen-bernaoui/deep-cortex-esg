import { useToast } from "@/Hooks/Ui/use-toast";
import { useQuery, useMutation, useQueryClient } from "react-query";
import axios from "axios";
import { useDispatch } from "react-redux";

const BASE_URL = `${import.meta.env.VITE_API_URL}/superadmin/companyDocument/documents`;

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

// Document Queries
export const useGetDocumentDetails = (documentId: string) => {
  const { toast } = useToast();

  return useQuery(
    ["document", documentId],
    async () => {
      const response = await axios.get(`${BASE_URL}/${documentId}`);
      return response.data;
    },
    {
      enabled: !!documentId,
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useGetAllDocuments = (params: {
  companyId?: string;
  validated?: boolean;
  active?: boolean;
  category?: string;
  page?: number;
  limit?: number;
}) => {
  const { toast } = useToast();

  return useQuery(
    ["documents", params],
    async () => {
      const response = await axios.get(BASE_URL, { params });
      return response.data;
    },
    {
      onError: (error) => handleError(error, toast),
    }
  );
};

// Document Mutations
export const useValidateDocument = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (documentId: string) => {
      const response = await axios.patch(
        `${BASE_URL}/${documentId}/validate`,
        {}
      );
      return response.data;
    },
    {
      onSuccess: (data, documentId) => {
        queryClient.invalidateQueries(["documents"]);
        queryClient.invalidateQueries(["document", documentId]);
        toast({
          title: "Success",
          description: "Document validated successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useApproveDocument = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      documentId,
      comments,
    }: {
      documentId: string;
      comments?: string;
    }) => {
      const response = await axios.patch(`${BASE_URL}/${documentId}/approve`, {
        comments,
      });
      return response.data;
    },
    {
      onSuccess: (data, { documentId }) => {
        queryClient.invalidateQueries(["documents"]);
        queryClient.invalidateQueries(["document", documentId]);
        toast({
          title: "Success",
          description: "Document approved successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useRejectDocument = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      documentId,
      comments,
    }: {
      documentId: string;
      comments?: string;
    }) => {
      const response = await axios.patch(`${BASE_URL}/${documentId}/reject`, {
        comments,
      });
      return response.data;
    },
    {
      onSuccess: (data, { documentId }) => {
        queryClient.invalidateQueries(["documents"]);
        queryClient.invalidateQueries(["document", documentId]);
        toast({
          title: "Success",
          description: "Document rejected successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useArchiveDocument = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (documentId: string) => {
      const response = await axios.patch(
        `${BASE_URL}/${documentId}/archive`,
        {}
      );
      return response.data;
    },
    {
      onSuccess: (data, documentId) => {
        queryClient.invalidateQueries(["documents"]);
        queryClient.invalidateQueries(["document", documentId]);
        toast({
          title: "Success",
          description: "Document archived successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useRestoreDocument = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (documentId: string) => {
      const response = await axios.patch(
        `${BASE_URL}/${documentId}/restore`,
        {}
      );
      return response.data;
    },
    {
      onSuccess: (data, documentId) => {
        queryClient.invalidateQueries(["documents"]);
        queryClient.invalidateQueries(["document", documentId]);
        toast({
          title: "Success",
          description: "Document restored successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useDeleteDocument = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (documentId: string) => {
      const response = await axios.delete(`${BASE_URL}/${documentId}`);
      return response.data;
    },
    {
      onSuccess: (data, documentId) => {
        queryClient.invalidateQueries(["documents"]);
        queryClient.removeQueries(["document", documentId]);
        toast({
          title: "Success",
          description: "Document deleted permanently",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};

export const useUpdateDocumentDetails = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      documentId,
      updateData,
    }: {
      documentId: string;
      updateData: any;
    }) => {
      const response = await axios.put(`${BASE_URL}/${documentId}`, updateData);
      return response.data;
    },
    {
      onSuccess: (data, { documentId }) => {
        queryClient.invalidateQueries(["documents"]);
        queryClient.invalidateQueries(["document", documentId]);
        toast({
          title: "Success",
          description: "Document details updated successfully",
        });
      },
      onError: (error) => handleError(error, toast),
    }
  );
};
