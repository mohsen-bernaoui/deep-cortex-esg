import { useToast } from "@/Hooks/Ui/use-toast";
import { UserId } from "@/LocalStorageUtils/Local Storage Utils";
import {
  setLeaveRequests,
  setLoading,
  updateLeaveRequest,
} from "@/Redux/Company/Company Request/Leave Request Slice";

import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { useDispatch } from "react-redux";

const BASE_URL = `${import.meta.env.VITE_API_URL}/owner/employee-leave`;

export const useFetchEmployeeLeaveRequests = (companyId: string | null) => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useQuery(
    ["leaveRequests", companyId],
    async () => {
      dispatch(setLoading(true));
      const response = await axios.post(
        `${BASE_URL}/fetchEmployeeLeaveRequests`,
        {
          companyId,
          ownerId: localStorage.getItem("userId"),
        }
      );
      return response.data.leaveRequests;
    },
    {
      enabled: !!companyId,
      onSuccess: (data) => {
        const LeaveRequest = data.leaveRequests;
        dispatch(setLeaveRequests(LeaveRequest));
        dispatch(setLoading(false));
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de récupérer les demandes de congé",
          variant: "destructive",
        });
      },
    }
  );
};

export const useHandleEmployeeLeave = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useMutation(
    async ({
      leaveRequestId,
      status,
      ownerId,
    }: {
      leaveRequestId: string;
      status: "approved" | "rejected";
      ownerId: string;
    }) => {
      const response = await axios.post(`${BASE_URL}/handleEmployeeLeave`, {
        leaveRequestId,
        status,
        ownerId,
      });
      return response.data;
    },
    {
      onSuccess: (data) => {
        const LeaveRequest = data.leaveRequest;
        dispatch(updateLeaveRequest(LeaveRequest));
        queryClient.invalidateQueries(["leaveRequests"]);
        toast({
          title: "Succès",
          description: `Demande de congé ${
            data.leaveRequest.Status === "approved" ? "approuvée" : "rejetée"
          } avec succès`,
          variant: "default",
        });
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de traiter la demande de congé",
          variant: "destructive",
        });
      },
    }
  );
};

export const useViewAllEmployeeLeaveRequests = (companyId: string | null) => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useQuery(
    ["allLeaveRequests", companyId],
    async () => {
      dispatch(setLoading(true));
      const response = await axios.post(
        `${BASE_URL}/viewAllEmployeeLeaveRequests`,
        {
          companyId,
          ownerId: UserId(),
        }
      );
      return response.data.leaveRequests;
    },
    {
      enabled: !!companyId,
      onSuccess: (data) => {
        const Employees = data.Employees;
        const LeaveRequest = data.leaveRequests;
        dispatch(setLeaveRequests(LeaveRequest));
        dispatch(setLeaveRequests(Employees));
        dispatch(setLoading(false));
      },
      onError: () => {
        toast({
          title: "Erreur",
          description:
            "Impossible de récupérer l'historique des demandes de congé",
          variant: "destructive",
        });
      },
    }
  );
};
