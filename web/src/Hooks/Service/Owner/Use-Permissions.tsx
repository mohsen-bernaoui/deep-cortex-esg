import { useToast } from "@/Hooks/Ui/use-toast";

import { useMutation, useQuery, useQueryClient } from "react-query";

const BASE_URL = `${import.meta.env.VITE_API_URL}/owner/permissions`;

// Mock permissions data - replace with actual API call
const mockPermissions = [
  // Employee Management
  {
    id: "emp_view",
    name: "Voir les employés",
    description: "Peut voir la liste des employés",
    category: "employee",
  },
  {
    id: "emp_add",
    name: "Ajouter des employés",
    description: "Peut ajouter de nouveaux employés",
    category: "employee",
  },
  {
    id: "emp_edit",
    name: "Modifier les employés",
    description: "Peut modifier les informations des employés",
    category: "employee",
  },
  {
    id: "emp_remove",
    name: "Supprimer des employés",
    description: "Peut supprimer des employés",
    category: "employee",
  },

  // Document Management
  {
    id: "doc_view",
    name: "Voir les documents",
    description: "Peut voir les documents de l'entreprise",
    category: "document",
  },
  {
    id: "doc_add",
    name: "Ajouter des documents",
    description: "Peut ajouter de nouveaux documents",
    category: "document",
  },
  {
    id: "doc_edit",
    name: "Modifier les documents",
    description: "Peut modifier les documents existants",
    category: "document",
  },
  {
    id: "doc_delete",
    name: "Supprimer des documents",
    description: "Peut supprimer des documents",
    category: "document",
  },

  // Financial Management
  {
    id: "fin_view",
    name: "Voir les finances",
    description: "Peut voir les informations financières",
    category: "finance",
  },
  {
    id: "fin_edit",
    name: "Modifier les finances",
    description: "Peut modifier les informations financières",
    category: "finance",
  },

  // Company Settings
  {
    id: "set_view",
    name: "Voir les paramètres",
    description: "Peut voir les paramètres de l'entreprise",
    category: "settings",
  },
  {
    id: "set_edit",
    name: "Modifier les paramètres",
    description: "Peut modifier les paramètres de l'entreprise",
    category: "settings",
  },
];

export const useGetPermissions = () => {
  const { toast } = useToast();

  return useQuery(
    ["permissions"],
    async () => {
      // Replace with actual API call when available
      // const response = await axios.get(`${BASE_URL}/getPermissions`);
      // return response.data;

      // Mock data for now
      return mockPermissions;
    },
    {
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de récupérer les permissions",
          variant: "destructive",
        });
      },
    }
  );
};

export const useGetUserPermissions = (companyId: string | null) => {
  const { toast } = useToast();

  return useQuery(
    ["userPermissions", companyId],
    async () => {
      return [
        {
          userId: "user1",
          permissions: ["emp_view", "doc_view"],
        },
        {
          userId: "user2",
          permissions: ["emp_view", "doc_view", "doc_add", "doc_edit"],
        },
        {
          userId: "user3",
          permissions: ["emp_view", "doc_view", "fin_view", "set_view"],
        },
      ];
    },
    {
      enabled: !!companyId,

      onError: () => {
        toast({
          title: "Erreur",
          description:
            "Impossible de récupérer les permissions des utilisateurs",
          variant: "destructive",
        });
      },
    }
  );
};

export const useUpdateUserPermission = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(
    async ({
      userId,
      companyId,
      permissions,
    }: {
      userId: string;
      companyId: string;
      permissions: string[];
    }) => {
      // Replace with actual API call when available
      // const response = await axios.post(`${BASE_URL}/updateUserPermissions`, {
      //   userId,
      //   companyId,
      //   permissions,
      // });
      // return response.data;

      // Mock success response
      return { success: true };
    },
    {
      onSuccess: (variables) => {
        queryClient.invalidateQueries(["userPermissions", variables]);
        toast({
          title: "Succès",
          description: "Permissions mises à jour avec succès",
          variant: "default",
        });
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de mettre à jour les permissions",
          variant: "destructive",
        });
      },
    }
  );
};
