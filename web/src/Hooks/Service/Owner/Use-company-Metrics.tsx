import { useQuery, useMutation } from "react-query";
import axios from "axios";
import { useToast } from "@/Hooks/Ui/use-toast";
import { useDispatch } from "react-redux";
import { setMetricsData } from "@/Redux/Company/Metrics/Metrics Slice";

const URL = `${import.meta.env.VITE_API_URL}/owner/metrics`;

interface MetricsData {
  employeeCount: number;
  employeeGrowth: number;
  documentCount: number;
  documentGrowth: number;
  validationRate: number;
  validationRateChange: number;
  esgScore: number;
  esgScoreChange: number;
  documentTrend: { date: string; count: number }[];
  documentDistribution: { name: string; value: number }[];
  documentActivity: { date: string; uploaded: number; validated: number }[];
  esgScores: { category: string; score: number; average: number }[];
  employeeTrend: { date: string; count: number }[];
}

export const useCompanyMetrics = (companyId: string | null, period = "30j") => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useQuery<MetricsData>(
    ["companyMetrics", companyId, period],
    async () => {
      const response = await axios.get(`${URL}/${companyId}?period=${period}`);
      return response.data;
    },
    {
      enabled: !!companyId,
      onSuccess: (data) => {
        dispatch(setMetricsData(data));
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible de récupérer les métriques de l'entreprise",
          variant: "destructive",
        });
      },
    }
  );
};

export const useExportMetrics = () => {
  const { toast } = useToast();

  return useMutation(
    async ({
      companyId,
      period,
      format = "pdf",
    }: {
      companyId: string;
      period: string;
      format?: "pdf" | "csv" | "excel";
    }) => {
      const response = await axios.get(`${URL}/${companyId}/export`, {
        params: { period, format },
        responseType: "blob",
      });

      // Créer un URL pour le blob et déclencher le téléchargement
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `company-metrics-${period}.${format}`);
      document.body.appendChild(link);
      link.click();
      link.remove();

      return response.data;
    },
    {
      onSuccess: () => {
        toast({
          title: "Succès",
          description: "Métriques exportées avec succès",
          variant: "default",
        });
      },
      onError: () => {
        toast({
          title: "Erreur",
          description: "Impossible d'exporter les métriques",
          variant: "destructive",
        });
      },
    }
  );
};
