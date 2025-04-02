import { useQuery, useMutation, useQueryClient } from "react-query";
import axios from "axios";
import type { EsgSubDocument } from "@/Types/Company/Documents/E S G/Esg Sub Document";
import { useToast } from "@/Hooks/Ui/use-toast";
import { useDispatch } from "react-redux";
import { setESGDocuments } from "@/Redux/Company/Documents/ESG Document Slice";

const URL = "http://localhost:3000/owner/esg-documents";
const MAX_FILE_SIZE_MB = 10;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

export const useEsgDocuments = (companyId: string | null) => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useQuery<EsgSubDocument[]>(
    ["esgDocuments", companyId],
    async () => {
      const response = await axios.get(`${URL}/${companyId}`);
      return response.data;
    },
    {
      enabled: !!companyId,
      onSuccess: (data) => {
        dispatch(setESGDocuments(data));
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de récupérer les documents ESG",
          variant: "destructive",
        });
      },
    }
  );
};

export const useEsgDocument = (documentId: string | null) => {
  const { toast } = useToast();

  return useQuery<EsgSubDocument>(
    ["esgDocument", documentId],
    async () => {
      const response = await axios.get(`${URL}/document/${documentId}`);
      return response.data;
    },
    {
      enabled: !!documentId,
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de récupérer les détails du document",
          variant: "destructive",
        });
      },
    }
  );
};

export const useUploadEsgSubDocument = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(
    async ({
      files,
      title,
      category,
      subCategory,
      companyId,
      uploadedBy,
      documentDescription,
      quarter,
      year,
      setDialogOpen,
    }: {
      files: File[];
      title: string;
      category: string;
      subCategory: string;
      companyId: string;
      uploadedBy: string;
      documentDescription?: string;
      quarter: "Q1" | "Q2" | "Q3" | "Q4";
      year: number;
      setDialogOpen: (open: boolean) => void;
    }) => {
      // Vérifier la taille de chaque fichier
      for (const file of files) {
        if (file.size > MAX_FILE_SIZE_BYTES) {
          toast({
            title: "Taille de fichier dépassée",
            description: `Le fichier ${file.name} dépasse la limite de ${MAX_FILE_SIZE_MB} MB.`,
            variant: "destructive",
          });
          return;
        }
      }

      const formData = new FormData();
      files.forEach((file) => formData.append("files", file));
      formData.append("title", title);
      formData.append("category", category);
      formData.append("subCategory", subCategory);
      formData.append("companyId", companyId);
      formData.append("uploadedBy", uploadedBy);
      formData.append("quarter", quarter);
      formData.append("year", year.toString());

      if (documentDescription) {
        formData.append("documentDescription", documentDescription);
      }

      const response = await axios.post(`${URL}/upload`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.status === 200 || response.status === 201) {
        toast({
          title: "Succès",
          description: "Document(s) ESG téléversé(s) avec succès",
          variant: "default",
        });
        queryClient.invalidateQueries(["esgDocuments", companyId]);
        setDialogOpen(false);
      }

      return response.data;
    },
    {
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de téléverser le(s) document(s) ESG",
          variant: "destructive",
        });
      },
    }
  );
};

export const useUpdateEsgSubDocument = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(
    async ({
      documentId,
      data,
    }: {
      documentId: string;
      data: Partial<EsgSubDocument>;
    }) => {
      const response = await axios.put(`${URL}/${documentId}`, data);
      return response.data;
    },
    {
      onSuccess: (data, variables) => {
        queryClient.invalidateQueries(["esgDocument", variables.documentId]);
        queryClient.invalidateQueries(["esgDocuments"]);
        toast({
          title: "Succès",
          description: "Document ESG mis à jour avec succès",
          variant: "default",
        });
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de mettre à jour le document ESG",
          variant: "destructive",
        });
      },
    }
  );
};

export const useDeleteEsgSubDocument = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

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
        data: { category, subCategory },
      });
      return response.data;
    },
    {
      onSuccess: (data, variables) => {
        queryClient.invalidateQueries(["esgDocuments", variables.companyId]);
        toast({
          title: "Succès",
          description: "Document ESG supprimé avec succès",
          variant: "default",
        });
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de supprimer le document ESG",
          variant: "destructive",
        });
      },
    }
  );
};
