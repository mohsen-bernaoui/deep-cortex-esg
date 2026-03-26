import axios from "axios";
import { useDispatch } from "react-redux";
import { Employee } from "@/Types/Company/Roles/Employee";
import { UserInformation } from "@/Types/User/UserInformation";
import { updateEmployee } from "@/Redux/Company/Roles/Employee Slice";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { useToast } from "@/Hooks/Ui/use-toast";

const EMPLOYEE_BASE_URL = `${import.meta.env.VITE_API_URL}/employee/Employee`; 

// Types
export type EmployeeProfileUpdateData = {
  occupation?: string;
  linkedInProfile?: string;
  userDescription?: string;
  companyEmail?: string;
};

export const useViewEmployeeList = (companyId: string) => {
  const { toast } = useToast();

  return useQuery(
    ["employees", companyId],
    async () => {
      const response = await axios.get(
        `${EMPLOYEE_BASE_URL}/viewEmployeeList/${companyId}`
      );
      return response.data.EmployeesDetail as Array<{
        Employee: Employee;
        UserInformation: UserInformation;
      }>;
    },
    {
      onError: (error: any) => {
        toast({
          title: "Error",
          description:
            error.response?.data?.message || "Failed to fetch employee list",
          variant: "destructive",
        });
      },
      enabled: !!companyId,
    }
  );
};

export const useUpdateEmployeeProfile = (employeeId: string) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const dispatch = useDispatch();

  return useMutation(
    async (updateData: EmployeeProfileUpdateData) => {
      const response = await axios.put(
        `${EMPLOYEE_BASE_URL}/updateProfile/${employeeId}`,
        updateData
      );
      return response.data as {
        message: string;
        Employee: Employee;
      };
    },
    {
      onSuccess: (data) => {
        toast({
          title: "Success",
          description: "Profile updated successfully",
          variant: "default",
        });
        queryClient.invalidateQueries(["employees"]);
        dispatch(updateEmployee(data.Employee));
      },
      onError: (error: any) => {
        toast({
          title: "Error",
          description:
            error.response?.data?.message ||
            "Failed to update employee profile",
          variant: "destructive",
        });
      },
    }
  );
};
