import axios from "axios";
import { useMutation, useQueryClient } from "react-query";
import { useToast } from "@/Hooks/Ui/use-toast";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { clearUser, setUser } from "@/Redux/User/User Slice";
import {
  clearUserInformation,
  setUserInformation,
} from "@/Redux/User/User Information Slice";
import { clearCompanies } from "@/Redux/Company/Company Slice";
import { clearCompanyInformation } from "@/Redux/Company/Company Information/Company Information Slice";
import { clearOwner } from "@/Redux/Company/Roles/Owner Slice";
import { clearEmployee } from "@/Redux/Company/Roles/Employee Slice";
import { clearPromotionRequests } from "@/Redux/Company/Company Request/Promotion Request Slice";
import { clearLeaveRequests } from "@/Redux/Company/Company Request/Leave Request Slice";
import { clearJoinRequests } from "@/Redux/Company/Company Request/Join Request Slice";
import { clearVerificationDocuments } from "@/Redux/Company/Documents/Verification Document Slice";
import { clearESGDocuments } from "@/Redux/Company/Documents/ESG Document Slice";
import { clearSocialDocuments } from "@/Redux/Company/Documents/ESG/Social Documents Slice";
import { clearEnvironmentDocuments } from "@/Redux/Company/Documents/ESG/Environment Documents Slice";
import { clearGovernanceDocuments } from "@/Redux/Company/Documents/ESG/Governance Documents Slice";

const URL = "http://localhost:3000/commen/auth";

export const useLogin = () => {
  const { toast } = useToast();
  const navigator = useNavigate();
  const dispatch = useDispatch();

  return useMutation(
    async (data: { Email: string; Password: string }) => {
      const response = await axios.post(`${URL}/login`, data, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onSuccess: (data) => {
        localStorage.setItem("token", data.AccessToken);
        dispatch(setUser(data.User));
        dispatch(setUserInformation(data.UserInformation));
        toast({
          title: "Bienvenue !",
          description: "Vous êtes maintenant connecté.",
        });
        const role = data.User.Role;
        switch (role) {
          case "superadmin":
            navigator("/superadmin/Vue-d'ensemble");
            break;
          case "owner":
            navigator("/owner/tableau-de-bord");
            break;
          case "employee":
            navigator("/employee/tableau-de-bord");
            break;
          case "pending":
            navigator("/pending/select-company");
            break;
          default:
            navigator("/");
        }
      },
      onError: () => {
        toast({
          title: "Erreur lors de la connexion.",
          description: "Une erreur s'est produite.",
          variant: "destructive",
        });
      },
    }
  );
};
export const useRegister = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  return useMutation(
    async (data: {
      email: string;
      password: string;
      firstname: string;
      lastname: string;
      dateofbirth: Date;
      gender: string;
      phoneNumber: number;
      address: {
        country: string;
        state: string;
        city: string;
        zipCode: string;
        street: string;
      };
    }) => {
      const response = await axios.post(`${URL}/register`, data, {
        withCredentials: true,
      });
      return response.data;
    },
    {
      onSuccess: (data) => {
        localStorage.setItem("token", data.AccessToken);
        dispatch(setUser(data.User));
        dispatch(setUserInformation(data.UserInformation));
        toast({
          title: "Bienvenue !",
          description: "Votre compte a été créé avec succès.",
        });
        navigate("/pending/select-company");
      },
      onError: () => {
        toast({
          title: "Erreur lors de l'inscription.",
          description: "Une erreur s'est produite lors de l'inscription.",
          variant: "destructive",
        });
      },
    }
  );
};
export const useLogout = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  return useMutation(
    async () => {
      const response = await axios.post(
        `${URL}/logout`,
        {},
        { withCredentials: true }
      );
      return response.data;
    },
    {
      onSuccess: () => {
        localStorage.clear();
        queryClient.clear();
        dispatch(clearUser());
        dispatch(clearUserInformation());
        dispatch(clearCompanies());
        dispatch(clearCompanyInformation());
        dispatch(clearEmployee());
        dispatch(clearOwner());
        dispatch(clearPromotionRequests());
        dispatch(clearLeaveRequests());
        dispatch(clearJoinRequests());
        dispatch(clearVerificationDocuments());
        dispatch(clearESGDocuments());
        dispatch(clearSocialDocuments());
        dispatch(clearEnvironmentDocuments());
        dispatch(clearGovernanceDocuments());
        toast({
          title: "Déconnexion réussie.",
          description: "Vous avez été déconnecté.",
        });
        navigate("/seconnecter");
      },
      onError: () => {
        toast({
          title: "Erreur lors de la déconnexion.",
          description: "Une erreur s'est produite.",
          variant: "destructive",
        });
      },
    }
  );
};
