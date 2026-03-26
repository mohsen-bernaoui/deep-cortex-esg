import axios from "axios";
import { useToast } from "@/Hooks/Ui/use-toast";
import { useDispatch } from "react-redux";
import { useQuery } from "react-query";
import { setLoading, setUser } from "@/Redux/User/User Slice";
import { setOwner } from "@/Redux/Company/Roles/Owner Slice";
import { setUserInformation } from "@/Redux/User/User Information Slice";

const URL = `${import.meta.env.VITE_API_URL}/owner/User`;

export const useGetProfile = (id: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();
  return useQuery(
    ["getProfile", id],
    async () => {
      const response = await axios.get(`${URL}/profile/${id}`);
      dispatch(setLoading(true));
      return response.data;
    },
    {
      enabled: !!id,
      onSuccess: (data) => {
        const User = data.User;
        const Owner = data.Owner;
        const UserInformation = data.UserInformation;
        dispatch(setUser(User));
        dispatch(setOwner(Owner));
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
      onSettled: () => {
        dispatch(setLoading(false));
      },
    }
  );
};
