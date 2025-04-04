import axios from "axios";
import { useToast } from "@/Hooks/Ui/use-toast";
import { useDispatch } from "react-redux";
import { useQuery } from "react-query";
import { setUser } from "@/Redux/User/User Slice";
import { setOwners } from "@/Redux/Company/Roles/Owner Slice";
import { setUserInformation } from "@/Redux/User/User Information Slice";

const URL = "http://localhost:3000/owner/User";

export const useGetProfile = (id: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();
  return useQuery(
    ["getProfile", id],
    async () => {
      const response = await axios.get(`${URL}/profile/${id}`);
      return response.data;
    },
    {
      enabled: !!id, // Ensure the query is only executed when an id is available
      onSuccess: (data) => {
        const User = data.User;
        const Owner = data.Owner;
        const UserInformation = data.UserInformation;
        dispatch(setUser(User));
        dispatch(setOwners(Owner));
        dispatch(setUserInformation(UserInformation));
      },
      onError: () => {
        toast({
          title: "Erreur",
          description:
            "Une erreur s'est produite lors de la récupération du profil. Veuillez réessayer.",
          variant: "destructive",
        });
      },
    }
  );
};
