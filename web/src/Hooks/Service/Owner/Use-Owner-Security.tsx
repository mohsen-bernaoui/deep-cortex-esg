import { useQuery } from "react-query";
import axios from "axios";
import type { Owner } from "@/Types/Company/Roles/Owner";
import type { UserInformation } from "@/Types/User/UserInformation";
import { useToast } from "@/Hooks/Ui/use-toast";

const URL = `${import.meta.env.VITE_API_URL}/owner/owner-settings`;

interface OwnerData {
  owner: Owner;
  userInfo: UserInformation;
}

export const useOwnerSettings = (
  userId: string | null,
  companyId: string | null
) => {
  const { toast } = useToast();

  return useQuery<OwnerData>(
    ["ownerSettings", userId, companyId],
    async () => {
      const response = await axios.get(
        `${URL}/${userId}?companyId=${companyId}`
      );
      return response.data;
    },
    {
      enabled: !!userId && !!companyId,
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de récupérer les paramètres du propriétaire",
          variant: "destructive",
        });
      },
    }
  );
};
