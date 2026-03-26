import { useQuery, useMutation, useQueryClient } from "react-query";
import axios from "axios";
import { useToast } from "@/Hooks/Ui/use-toast";
import { useDispatch } from "react-redux";
import type { EsgSubDocument } from "@/Types/Company/Documents/E S G/Esg Sub Document";
import {
  addDocument,
  removeDocument,
  setDocuments,
  setError,
  setLoading,
  updateDocument,
} from "@/Redux/Company/Documents/ESG Document Slice";

const URL = `${import.meta.env.VITE_API_URL}/owner/ESGDocument`;
const MAX_FILE_SIZE_MB = 10;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

export const useEsgDocuments = (companyId: string | null | undefined) => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useQuery(
    ["esgDocuments", companyId],
    async () => {
      if (!companyId) return [];
      dispatch(setLoading(true));
      try {
        const response = await axios.get(
          `${URL}/listESGDocuments/${companyId}`
        );
        dispatch(setDocuments(response.data));
        return response.data;
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Une erreur s'est produite";
        dispatch(setError(errorMessage));
        toast({
          title: "Erreur",
          description: "Impossible de récupérer les documents ESG",
          variant: "destructive",
        });
        return [];
      } finally {
        dispatch(setLoading(false));
      }
    },
    {
      enabled: !!companyId,
      refetchOnWindowFocus: false,
    }
  );
};

export const useUploadEsgSubDocument = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useMutation(
    async (formData: FormData) => {
      const response = await axios.post(`${URL}/uploadESGDocument/`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    },
    {
      onSuccess: (data) => {
        if (data.CategoryDocument) {
          dispatch(addDocument(data.CategoryDocument));
        }
        toast({
          title: "Succès",
          description: "Document téléversé avec succès",
          variant: "default",
        });
        queryClient.invalidateQueries(["esgDocuments"]);
      },
      onError: (error) => {
        const errorMessage =
          error instanceof Error ? error.message : "Une erreur s'est produite";
        toast({
          title: "Erreur",
          description: `Impossible de téléverser le document: ${errorMessage}`,
          variant: "destructive",
        });
      },
    }
  );
};

export const useDeleteEsgSubDocument = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useMutation(
    async ({
      documentId,
      companyId,
      category,
      subCategory,
    }: {
      documentId: string;
      companyId: string;
      category: string;
      subCategory: string;
    }) => {
      const response = await axios.delete(`${URL}/${documentId}`, {
        data: { companyId, category, subCategory },
      });
      return { documentId, ...response.data };
    },
    {
      onSuccess: (data) => {
        dispatch(removeDocument(data.documentId));
        toast({
          title: "Succès",
          description: "Document supprimé avec succès",
          variant: "default",
        });
        queryClient.invalidateQueries(["esgDocuments"]);
      },
      onError: (error) => {
        const errorMessage =
          error instanceof Error ? error.message : "Une erreur s'est produite";
        toast({
          title: "Erreur",
          description: `Impossible de supprimer le document: ${errorMessage}`,
          variant: "destructive",
        });
      },
    }
  );
};

export const useUpdateEsgSubDocument = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useMutation(
    async ({
      documentId,
      companyId,
      category,
      subCategory,
      updates,
    }: {
      documentId: string;
      companyId: string;
      category: string;
      subCategory: string;
      updates: Partial<EsgSubDocument>;
    }) => {
      const response = await axios.put(`${URL}/${documentId}`, {
        companyId,
        category,
        subCategory,
        ...updates,
      });
      return response.data;
    },
    {
      onSuccess: (data) => {
        dispatch(updateDocument(data));
        toast({
          title: "Succès",
          description: "Document mis à jour avec succès",
          variant: "default",
        });
        queryClient.invalidateQueries(["esgDocuments"]);
      },
      onError: (error) => {
        const errorMessage =
          error instanceof Error ? error.message : "Une erreur s'est produite";
        toast({
          title: "Erreur",
          description: `Impossible de mettre à jour le document: ${errorMessage}`,
          variant: "destructive",
        });
      },
    }
  );
};

export const useEsgDocumentDetails = (documentId: string | null) => {
  const { toast } = useToast();

  return useQuery(
    ["esgDocument", documentId],
    async () => {
      if (!documentId) return null;
      const response = await axios.get(`${URL}/viewESGDocument/${documentId}`);
      return response.data;
    },
    {
      enabled: !!documentId,
      onError: (error) => {
        const errorMessage =
          error instanceof Error ? error.message : "Une erreur s'est produite";
        toast({
          title: "Erreur",
          description: `Impossible de récupérer les détails du document: ${errorMessage}`,
          variant: "destructive",
        });
      },
    }
  );
};

export const validateFileSize = (file: File | null): boolean => {
  if (!file) return false;
  return file.size <= MAX_FILE_SIZE_BYTES;
};
