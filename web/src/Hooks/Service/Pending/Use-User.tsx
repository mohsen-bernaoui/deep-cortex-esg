import axios from "axios";
import { useMutation, useQuery } from "react-query";
import { useToast } from "@/Hooks/Ui/use-toast";
import { useDispatch } from "react-redux";
import { clearUser, setUser } from "@/Redux/User/User Slice";
import {
  clearUserInformation,
  setUserInformation,
} from "@/Redux/User/User Information Slice";
import { useNavigate } from "react-router-dom";
import { UserInformation } from "@/Types/User/UserInformation";

const URL = `${import.meta.env.VITE_API_URL}/pending/user`;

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
        const user = data.User;
        const UserInformation = data.UserInformation;
        dispatch(setUser(user));
        dispatch(setUserInformation(UserInformation));
      },
      onError: (error) => {
        console.error("Error fetching profile data:", error);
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
export const useUpdateProfile = (id: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useMutation(
    async (data: Partial<UserInformation>) => {
      const response = await axios.put(`${URL}/profile/${id}`, data);
      return response.data;
    },
    {
      onSuccess: (data) => {
        const UserInformation = data.UserInformation;
        dispatch(setUserInformation(UserInformation));
        toast({
          title: "Succès",
          description: "Votre profil a été mis à jour avec succès.",
        });
      },
      onError: (error) => {
        console.error("Error during role verification:", error);
        toast({
          title: "Erreur",
          description:
            "Une erreur s'est produite lors de la vérification du rôle. Veuillez réessayer.",
          variant: "destructive",
        });
      },
    }
  );
};
export const useDeleteProfile = (id: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  return useMutation(
    async () => {
      const response = await axios.delete(`${URL}/profile/${id}`);
      return response.data;
    },
    {
      onSuccess: () => {
        dispatch(clearUser());
        dispatch(clearUserInformation());
        toast({
          title: "Succès",
          description: "Votre compte a été supprimé avec succès.",
        });
        localStorage.clear();
        navigate("/seconnecter");
      },
      onError: (error) => {
        console.error("Error during role verification:", error);
        toast({
          title: "Erreur",
          description:
            "Une erreur s'est produite lors de la vérification du rôle. Veuillez réessayer.",
          variant: "destructive",
        });
      },
    }
  );
};
