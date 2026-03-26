import axios from "axios";
import { useToast } from "@/Hooks/Ui/use-toast";
import { useQuery } from "react-query";
import { Company } from "@/Types/Company/Company";
import { CompanyInformation } from "@/Types/Company/Company Information/Company Information";
import { useDispatch } from "react-redux";
import { setCompany } from "@/Redux/Company/Company Slice";
import { setCompanyInformation } from "@/Redux/Company/Company Information/Company Information Slice";

const BASE_URL = `${import.meta.env.VITE_API_URL}/employee/Company`; // Replace with your actual API base URL

export const useGetCompany = (companyId: string) => {
  const { toast } = useToast();
  const dispatch = useDispatch();
  return useQuery(
    ["company", companyId],
    async () => {
      const response = await axios.get(`${BASE_URL}/getCompany/${companyId}`);
      return response.data as {
        Company: Company;
        CompanyInformation: CompanyInformation;
      };
    },
    {
      onSuccess: (data) => {
        dispatch(setCompany(data.Company));
        dispatch(setCompanyInformation(data.CompanyInformation));
      },
      onError: (error: any) => {
        toast({
          title: "Error",
          description:
            error.response?.data?.message || "Failed to fetch company data",
          variant: "destructive",
        });
      },
      enabled: !!companyId, // Only run query if companyId exists
    }
  );
};
