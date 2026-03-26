import axios from "axios";
import { useToast } from "@/Hooks/Ui/use-toast";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { Employee } from "@/Types/Company/Roles/Employee";
import { UserInformation } from "@/Types/User/UserInformation";
import {
  setUserInformation,
  updateUserInformation,
} from "@/Redux/User/User Information Slice";
import { useDispatch } from "react-redux";
import { setUser } from "@/Redux/User/User Slice";
import { setEmployee } from "@/Redux/Company/Roles/Employee Slice";
import { User } from "@/Types/User/User";

const USER_BASE_URL = `${import.meta.env.VITE_API_URL}/employee/User`; // Replace with your actual API base URL

// Types
export type UserProfileUpdateData = {
  firstname?: string;
  lastname?: string;
  dateofbirth?: Date;
  phonenumber?: string;
  address?: {
    Country: string;
    State: string;
    City: string;
    ZipCode: string;
    Street: string;
  };
  gender?: "Male" | "Female";
};

export const useViewPersonalInfo = (id: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();
  return useQuery(
    ["user", id],
    async () => {
      const response = await axios.get(`${USER_BASE_URL}/personal/${id}`);
      return response.data as {
        User: User;
        Employee: Employee;
        UserInformation: UserInformation;
      };
    },
    {
      onSuccess: (data) => {
        dispatch(setUserInformation(data.UserInformation));
        dispatch(setEmployee(data.Employee));
        dispatch(setUser(data.User));
      },
      onError: (error: any) => {
        toast({
          title: "Error",
          description:
            error.response?.data?.message || "Failed to fetch user data",
          variant: "destructive",
        });
      },
      enabled: !!id,
    }
  );
};

export const useUpdateUserProfile = (id: string) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  return useMutation(
    async (updateData: UserProfileUpdateData) => {
      const response = await axios.put(
        `${USER_BASE_URL}/profile/${id}`,
        updateData
      );
      return response.data as {
        message: string;
        UserInformation: UserInformation;
      };
    },
    {
      onSuccess: (data) => {
        toast({
          title: "Success",
          description: "Profile updated successfully",
          variant: "default",
        });
        queryClient.invalidateQueries(["user", id]);
        dispatch(updateUserInformation(data.UserInformation));
      },
      onError: (error: any) => {
        toast({
          title: "Error",
          description:
            error.response?.data?.message || "Failed to update profile",
          variant: "destructive",
        });
      },
    }
  );
};
