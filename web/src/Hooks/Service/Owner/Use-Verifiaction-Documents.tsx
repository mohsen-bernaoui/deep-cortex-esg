import { useQuery, useMutation, useQueryClient } from "react-query";
import axios from "axios";
import type { VerificationDocument } from "@/Types/Company/Documents/Verification Document";
import { useToast } from "@/Hooks/Ui/use-toast";
import { useDispatch } from "react-redux";
import { setVerificationDocuments, updateVerificationDocument } from "@/Redux/Company/Documents/Verification Document Slice";
import { updateCompany } from "@/Redux/Company/Company Slice";

const URL = `${import.meta.env.VITE_API_URL}/owner/CompanyDocument`;
const MAX_FILE_SIZE_MB = 10;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

export const useVerificationDocuments = (companyId: string | null) => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useQuery(
    ["verificationDocuments", companyId],
    async () => {
      const response = await axios.get(
        `${URL}/listCompanyDocuments/${companyId}`
      );
      return response.data;
    },
    {
      enabled: !!companyId,
      onSuccess: (data) => {
        const VerificationDocument = data.VerificationDocuments;
        dispatch(setVerificationDocuments(VerificationDocument));
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de récupérer les documents de vérification",
          variant: "destructive",
        });
      },
    }
  );
};

export const useVerificationDocument = (documentId: string | null) => {
  const { toast } = useToast();

  return useQuery<VerificationDocument>(
    ["verificationDocument", documentId],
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

export const useUploadDocuments = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(
    async ({
      files,
      title,
      category,
      companyId,
      uploadedBy,
      documentDescription,
      setDialogOpen,
    }: {
      files: File[];
      title: string;
      category: string;
      companyId: string;
      uploadedBy: string;
      documentDescription?: string;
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
      formData.append("companyId", companyId);
      formData.append("uploadedBy", uploadedBy);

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
          description: "Document(s) téléversé(s) avec succès",
          variant: "default",
        });
        queryClient.invalidateQueries(["verificationDocuments", companyId]);
        setDialogOpen(false);
      }

      return response.data;
    },
    {
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de téléverser le(s) document(s)",
          variant: "destructive",
        });
      },
    }
  );
};

export const useUpdateVerificationDocument = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(
    async ({
      documentId,
      data,
    }: {
      documentId: string;
      data: Partial<VerificationDocument>;
    }) => {
      const response = await axios.put(`${URL}/${documentId}`, data);
      return response.data;
    },
    {
      onSuccess: (data, variables) => {
        queryClient.invalidateQueries([
          "verificationDocument",
          variables.documentId,
        ]);
        queryClient.invalidateQueries(["verificationDocuments"]);
        toast({
          title: "Succès",
          description: "Document mis à jour avec succès",
          variant: "default",
        });
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de mettre à jour le document",
          variant: "destructive",
        });
      },
    }
  );
};

export const useDeleteVerificationDocument = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(
    async ({
      documentId,
      companyId,
    }: {
      documentId: string;
      companyId: string;
    }) => {
      const response = await axios.delete(`${URL}/deleteCompanyDocument/${companyId}/${documentId}`);
      return response.data;
    },
    {
      onSuccess: (data, variables) => {
        queryClient.invalidateQueries([
          "verificationDocuments",
          variables.companyId,
        ]);
        toast({
          title: "Succès",
          description: "Document supprimé avec succès",
          variant: "default",
        });
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de supprimer le document",
          variant: "destructive",
        });
      },
    }
  );
};

export const useUploadVerificationDocument = () => {
  const { toast } = useToast();
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const MAX_FILE_SIZE_MB = 10;
  const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

  return useMutation(
    async ({
      file,
      title,
      category,
      companyId,
      uploadedBy,
      documentDescription,
      setDialogOpen,
    }: {
      file: File;
      title: string;
      category: string;
      companyId: string;
      uploadedBy: string;
      documentDescription?: string;
      setDialogOpen: (open: boolean) => void;
    }) => {
      const fileSize = file.size;
      if (fileSize > MAX_FILE_SIZE_BYTES) {
        toast({
          title: "Taille de fichier dépassée",
          description: `Le fichier ${file.name} dépasse la limite de ${MAX_FILE_SIZE_MB} MB.`,
          variant: "destructive",
        });
        return;
      }

      const formData = new FormData();
      formData.append("files", file);
      formData.append("title", title);
      formData.append("category", category);
      formData.append("companyId", companyId);
      if (documentDescription) {
        formData.append("documentDescription", documentDescription);
      }

      const response = await axios.post(
        `${URL}/uploadCompanyDocument/${companyId}/${uploadedBy}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      setDialogOpen(false);
      return response.data;
    },
    {
      onSuccess(data, variables) {
        queryClient.invalidateQueries([
          "verificationDocuments",
          variables.companyId,
        ]);

        const Company = data.Company;
        const VerificationDocuments = data.VerificationDocuments;
        dispatch(updateVerificationDocument(VerificationDocuments));
        dispatch(updateCompany(Company));

        toast({
          title: "Success",
          description: "Documents uploaded successfully",
          variant: "default",
        });
      },
      onError: (err) => {
        console.error("Error uploading documents:", err);
        toast({
          title: "Error uploading documents",
          description: "There was an error uploading your documents.",
          variant: "destructive",
        });
      },
    }
  );
};
