import { useMutation, useQueryClient } from "react-query";
import axios from "axios";
import type { Owner } from "@/Types/Company/Roles/Owner";
import type { UserInformation } from "@/Types/User/UserInformation";
import { useToast } from "@/Hooks/Ui/use-toast";

const URL = `${import.meta.env.VITE_API_URL}/owner/owner-settings`;

interface UpdateOwnerData {
  owner?: Owner;
  userInfo?: UserInformation;
}

export const useUpdateOwnerSettings = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(
    async ({
      userId,
      companyId,
      data,
    }: {
      userId: string;
      companyId: string;
      data: UpdateOwnerData;
    }) => {
      const response = await axios.put(
        `${URL}/${userId}?companyId=${companyId}`,
        data
      );
      return response.data;
    },
    {
      onSuccess: (data, variables) => {
        queryClient.invalidateQueries([
          "ownerSettings",
          variables.userId,
          variables.companyId,
        ]);
        toast({
          title: "Succès",
          description: "Paramètres mis à jour avec succès",
          variant: "default",
        });
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de mettre à jour les paramètres",
          variant: "destructive",
        });
      },
    }
  );
};
