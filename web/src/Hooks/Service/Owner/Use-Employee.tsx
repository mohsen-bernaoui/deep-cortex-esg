import { useToast } from "@/Hooks/Ui/use-toast";
import { setJoinRequests } from "@/Redux/Company/Company Request/Join Request Slice";
import { updateCompany } from "@/Redux/Company/Company Slice";
import { setEmployees, updateEmployee } from "@/Redux/Company/Roles/Employee Slice";
import api from "@/lib/api";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { useDispatch } from "react-redux";

const BASE_URL = `/owner/employee`;

export const useAddEmployee = () => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  const queryClient = useQueryClient();

  return useMutation(
    async (payload: { ownerId: string; userId: string; companyId: string }) => {
      const response = await api.post(`${BASE_URL}/addEmployee`, payload);
      return response.data;
    },
    {
      onSuccess: (data) => {
        dispatch(updateCompany(data.Company));
        dispatch(updateEmployee(data.Employee));
        toast({
          title: "Success",
          description: "Employee added successfully",
          variant: "default",
        });
        queryClient.invalidateQueries(["companyEmployees"]);
        queryClient.invalidateQueries(["joinRequests"]);
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to add employee",
          variant: "destructive",
        });
      },
    }
  );
};

export const useRejectEmployee = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (payload: { ownerId: string; userId: string; companyId: string }) => {
      const response = await api.post(`${BASE_URL}/rejectEmployee`, payload);
      return response.data;
    },
    {
      onSuccess: () => {
        toast({
          title: "Success",
          description: "Employee request rejected",
          variant: "default",
        });
        queryClient.invalidateQueries(["joinRequests"]);
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to reject employee request",
          variant: "destructive",
        });
      },
    }
  );
};

export const useGetEmployeeDetails = (userId: string, companyId: string) => {
  const { toast } = useToast();
  return useQuery(
    ["employeeDetails", userId, companyId],
    async () => {
      const response = await api.get(`${BASE_URL}/getEmployeeDetails`, {
        params: { userId, companyId },
      });
      return response.data;
    },
    {
      enabled: !!userId && !!companyId,
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to fetch employee details",
          variant: "destructive",
        });
      },
    }
  );
};

export const useRemoveEmployee = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation(
    async (payload: { ownerId: string; userId: string; companyId: string }) => {
      const response = await api.post(`${BASE_URL}/removeEmployee`, payload);
      return response.data;
    },
    {
      onSuccess: () => {
        toast({
          title: "Success",
          description: "Employee removed successfully",
          variant: "default",
        });
        queryClient.invalidateQueries(["companyEmployees"]);
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to remove employee",
          variant: "destructive",
        });
      },
    }
  );
};

export const useViewCompanyEmployees = (companyId: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();
  return useQuery(
    ["companyEmployees", companyId],
    async () => {
      const response = await api.get(
        `${BASE_URL}/viewCompanyEmployees/${companyId}`
      );
      return response.data;
    },
    {
      enabled: !!companyId,
      onSuccess: (data) => {
        const employees = (data.validEmployeeDetails || []).map(
          ({ employee, userInfo }: { employee: any; userInfo: any }) => ({
            ...employee,
            ...userInfo,
          })
        );
        dispatch(setEmployees(employees));
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to fetch company employees",
          variant: "destructive",
        });
      },
    }
  );
};

export const useViewJoinRequests = (companyId: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();
  return useQuery(
    ["joinRequests", companyId],
    async () => {
      const response = await api.get(
        `${BASE_URL}/viewJoinRequests/${companyId}`
      );
      return response.data;
    },
    {
      enabled: !!companyId,
      onSuccess: (data) => {
        const JoinRequest = data.JoinRequest;
        dispatch(setJoinRequests(JoinRequest));
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to fetch join requests",
          variant: "destructive",
        });
      },
    }
  );
};
