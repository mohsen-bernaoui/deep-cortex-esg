import { useQuery, useMutation } from "react-query";
import axios from "axios";
import { useToast } from "@/Hooks/Ui/use-toast";
import { useDispatch } from "react-redux";
import {
  setCurrentMetrics,
  setLoading,
  setMetrics,
} from "@/Redux/ESG Metrics/ESGMetricsSlice";
import {
  setCurrentEnvironment,
  setEnvironments,
} from "@/Redux/ESG Metrics/EnvironmentSlice";
import {
  setCurrentGovernance,
  setGovernances,
} from "@/Redux/ESG Metrics/GovernanceSlice";
import { setCurrentSocial, setSocials } from "@/Redux/ESG Metrics/SocialSlice";

const URL = "http://localhost:3000/esgmetrics/companies";

export const useSyncESGData = () => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useMutation(
    async () => {
      const response = await axios.post(`${URL}/sync`);
      dispatch(setLoading(false));
      return response.data;
    },
    {
      onSuccess: (data) => {
        toast({
          title: "Données ESG synchronisées",
          description: "Les données ESG ont été synchronisées avec succès.",
        });
        const ESGMetric = data.ESGMetric;
        dispatch(setCurrentMetrics(ESGMetric));
      },
      onError: () => {
        toast({
          title: "Erreur de synchronisation",
          description:
            "Une erreur s'est produite lors de la synchronisation des données ESG.",
          variant: "destructive",
        });
      },
      onSettled: () => {
        dispatch(setLoading(false));
      },
    }
  );
};

export const useFetchESGMetrics = () => {
  const { toast } = useToast();
  const dispatch = useDispatch();
  return useQuery(
    "fetchESGMetrics",
    async () => {
      const response = await axios.get(`${URL}/metrics`);
      dispatch(setLoading(false));
      return response.data;
    },
    {
      onSuccess: (data) => {
        toast({
          title: "Données ESG récupérées",
          description: "Les données ESG ont été récupérées avec succès.",
        });
        const ESGMetric = data.ESGMetric[0];
        dispatch(setCurrentMetrics(ESGMetric));
      },
      onError: () => {
        toast({
          title: "Erreur lors du chargement",
          description: "Impossible de récupérer les métriques ESG.",
          variant: "destructive",
        });
      },
      onSettled: () => {
        dispatch(setLoading(false));
      },
    }
  );
};
export const useFetchESGMetricById = ({ id }: { id: string }) => {
  const { toast } = useToast();
  const dispatch = useDispatch();

  return useQuery(
    ["fetchESGMetricById", id],
    async () => {
      const response = await axios.get(`${URL}/metrics/${id}`);
      dispatch(setLoading(false));
      return response.data;
    },
    {
      enabled: !!id,
      onSuccess: (data) => {
        const ESGMetric = data.ESGMetric;
        const EnvironmentMetrics = data.EnvironmentMetrics;
        const SocialMetrics = data.SocialMetrics;
        const GovernanceMetrics = data.GovernanceMetrics;
        dispatch(setCurrentMetrics(ESGMetric));
        dispatch(setEnvironments(EnvironmentMetrics));
        dispatch(setSocials(SocialMetrics));
        dispatch(setGovernances(GovernanceMetrics));
      },
      onError: () => {
        toast({
          title: "Erreur lors du chargement",
          description: "Impossible de récupérer la métrique ESG.",
          variant: "destructive",
        });
      },
      onSettled: () => {
        dispatch(setLoading(false));
      },
    }
  );
};
interface FetchCategoryMetricsProps {
  category: string;
  model_path?: string;
  target_name?: string;
}
export const useFetchCategoryMetrics = ({
  category,
  model_path,
  target_name,
}: FetchCategoryMetricsProps) => {
  const { toast } = useToast();
  const dispatch = useDispatch();
  return useQuery(
    ["fetchCategoryMetrics", category, model_path, target_name],
    async () => {
      const params = new URLSearchParams();
      if (model_path) params.append("model_path", model_path);
      if (target_name) params.append("target_name", target_name);

      const response = await axios.get(
        `${URL}/${category}/metrics?${params.toString()}`
      );
      dispatch(setLoading(false));
      return response.data;
    },
    {
      enabled: !!category,
      onSuccess: (data) => {
        const ESGMetric = data.ESGMetric;
        const specificData = data[0];
        dispatch(setCurrentMetrics(ESGMetric));
        if (category === "environment") {
          dispatch(setCurrentEnvironment(specificData));
        } else if (category === "social") {
          dispatch(setCurrentSocial(specificData));
        } else if (category === "governance") {
          dispatch(setCurrentGovernance(specificData));
        }
      },
      onError: () => {
        toast({
          title: "Erreur de chargement",
          description:
            "Impossible de récupérer les données de cette catégorie ESG.",
          variant: "destructive",
        });
      },
      onSettled: () => {
        dispatch(setLoading(false));
      },
    }
  );
};
