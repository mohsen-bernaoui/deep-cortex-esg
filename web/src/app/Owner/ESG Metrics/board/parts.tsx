import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, CheckCircle2, FilePlus2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/Hooks/Ui/use-toast";
import { useReportStore } from "@/lib/report-store";
import { Board, ModelMetric, Pillar, Status, formatValue, group, modelLink, outlook, statusOf, title } from "./board-data";

export const STATUS: Record<Status, { label: string; icon: typeof CheckCircle2; text: string; bar: string }> = {
  reliable: { label: "Fiable", icon: CheckCircle2, text: "text-emerald-700 dark:text-emerald-400", bar: "bg-emerald-500" },
  weak: { label: "À confirmer", icon: AlertTriangle, text: "text-amber-700 dark:text-amber-400", bar: "bg-amber-500" },
  unusable: { label: "Non exploitable", icon: XCircle, text: "text-rose-700 dark:text-rose-400", bar: "bg-rose-500" },
};
const ORDER: Status[] = ["reliable", "weak", "unusable"];

export const countByStatus = (metrics: ModelMetric[]) =>
  ORDER.map((status) => ({ status, count: metrics.filter((m) => statusOf(m) === status).length }));

/** How many of the forecasts can be trusted, as one stacked bar with its legend. */
export function ReliabilityBar({ metrics }: { metrics: ModelMetric[] }) {
  const counts = countByStatus(metrics);
  return (
    <div>
      <div className="flex h-2 gap-0.5 overflow-hidden rounded-full bg-muted" aria-hidden>
        {counts.map(({ status, count }) =>
          count ? <span key={status} className={STATUS[status].bar} style={{ flexGrow: count }} /> : null
        )}
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        {counts.map(({ status, count }) => (
          <li key={status} className="flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-full ${STATUS[status].bar}`} aria-hidden />
            {count} {STATUS[status].label.toLowerCase()}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Measured values as a solid line, forecast as a dashed one. */
export function Sparkline({ metric, label }: { metric: ModelMetric; label: string }) {
  const history = metric.test_data?.actual?.values ?? [];
  const future = metric.forecasts?.values ?? [];
  const all = [...history, ...future];
  if (all.length < 2) return null;
  const min = Math.min(...all);
  const span = Math.max(...all) - min || 1;
  const point = (value: number, index: number) =>
    `${((index / (all.length - 1)) * 200).toFixed(1)},${(44 - ((value - min) / span) * 40).toFixed(1)}`;
  const past = history.map(point).join(" ");
  const next = [history.at(-1)!, ...future].map((v, i) => point(v, history.length - 1 + i)).join(" ");
  return (
    <svg viewBox="0 0 200 48" preserveAspectRatio="none" className="h-12 w-full" role="img" aria-label={label}>
      <polyline points={past} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <polyline points={next} fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" opacity="0.65" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function ForecastCard({ metric, pillar }: { metric: ModelMetric; pillar: Pillar }) {
  const { addToReport } = useReportStore();
  const { toast } = useToast();
  const status = statusOf(metric);
  const { icon: Icon, label, text } = STATUS[status];
  const view = status === "unusable" ? null : outlook(metric);

  const add = () => {
    addToReport({
      id: "forecast-chart",
      title: `Prévision - ${title(metric)}`,
      category: pillar,
      type: "chart",
      modelPath: metric.model_path,
      targetName: metric.target_name,
      isModelSpecific: true,
      modelData: metric,
    });
    toast({ title: "Ajouté au rapport", description: title(metric) });
  };

  return (
    <article className="flex flex-col rounded-lg border bg-card p-4">
      <p className="text-xs text-muted-foreground">{group(metric)}</p>
      <h3 className="mt-0.5 break-words font-semibold leading-snug">
        <Link to={modelLink(pillar, metric)} className="rounded-sm hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {title(metric)}
        </Link>
      </h3>

      {view ? (
        <>
          <div className="mt-3 text-primary">
            <Sparkline metric={metric} label={`${title(metric)} : ${formatValue(view.now)} mesuré, ${formatValue(view.then)} prévu en ${view.year}`} />
          </div>
          <dl className="mt-2 grid grid-cols-2 gap-2 text-sm">
            <div>
              <dt className="text-xs text-muted-foreground">Dernière mesure</dt>
              <dd className="font-semibold tabular-nums">{formatValue(view.now)}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Prévision {view.year}</dt>
              <dd className="font-semibold tabular-nums">
                {formatValue(view.then)}
                {view.change !== null && (
                  <span className="ml-1.5 text-xs font-normal text-muted-foreground">
                    {view.change > 0 ? "+" : ""}
                    {view.change.toFixed(1)} %
                  </span>
                )}
              </dd>
            </div>
          </dl>
        </>
      ) : (
        <p className="mt-3 flex-1 text-sm text-muted-foreground">
          Ce modèle fait moins bien que la moyenne sur les données de test. Sa prévision n'est pas affichée.
        </p>
      )}

      <div className="mt-auto flex items-center justify-between gap-2 pt-4">
        <span className={`flex items-center gap-1.5 text-xs font-medium ${text}`}>
          <Icon className="h-3.5 w-3.5" aria-hidden />
          {label}
          {status !== "unusable" && <span className="font-normal text-muted-foreground">R² {metric.performance_metrics?.R2?.toFixed(2)}</span>}
        </span>
        {view && (
          <Button variant="ghost" size="sm" onClick={add}>
            <FilePlus2 className="mr-1.5 h-4 w-4" aria-hidden />
            Au rapport
          </Button>
        )}
      </div>
    </article>
  );
}

/** Loading, failure and empty states shared by the board pages. */
export function BoardState({ isLoading, isError, board, retry, children }: { isLoading: boolean; isError: boolean; board: Board | null | undefined; retry: () => void; children: (board: Board) => ReactNode }) {
  if (isLoading) {
    return (
      <div className="grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Chargement des prévisions">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-44 animate-pulse rounded-lg bg-muted motion-reduce:animate-none" />
        ))}
      </div>
    );
  }
  if (isError || !board) {
    return (
      <div className="mx-auto max-w-md p-10 text-center">
        <h2 className="text-lg font-semibold">{isError ? "Les prévisions n'ont pas pu être chargées" : "Aucune prévision pour le moment"}</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {isError ? "Vérifiez votre connexion puis réessayez." : "Un super administrateur doit lancer la synchronisation des modèles."}
        </p>
        <Button className="mt-4" onClick={retry}>Réessayer</Button>
      </div>
    );
  }
  return <>{children(board)}</>;
}
