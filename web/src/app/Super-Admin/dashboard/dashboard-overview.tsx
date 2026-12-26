import { Link } from "react-router-dom";
import { useQueryClient } from "react-query";
import { ArrowRight, CheckCircle2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGetAllUsers } from "@/Hooks/Service/Super Admin/Use-Profile";
import { useGetAllCompanies } from "@/Hooks/Service/Super Admin/Use-Company";
import { useGetAllDocuments } from "@/Hooks/Service/Super Admin/Use-Company-Documents";
import { useGetAllEmployees } from "@/Hooks/Service/Super Admin/Use-Employee";
import { useSyncESGData } from "@/Hooks/Service/ESG Metrics/Company";
import { PILLARS, Pillar, statusOf, useBoard } from "../../Owner/ESG Metrics/board/board-data";
import { ReliabilityBar } from "../../Owner/ESG Metrics/board/parts";
import { DashboardSkeleton } from "./dashboard-skeleton";

const all = { page: 1, limit: 1000 };
const pillars = Object.keys(PILLARS) as Pillar[];

export default function DashboardOverview() {
  const users = useGetAllUsers(all);
  const companies = useGetAllCompanies(all);
  const documents = useGetAllDocuments(all);
  const employees = useGetAllEmployees(all);

  if (users.isLoading || companies.isLoading || documents.isLoading || employees.isLoading) {
    return <DashboardSkeleton />;
  }

  const userRows: any[] = users.data?.data ?? [];
  const companyRows: any[] = companies.data?.data ?? [];
  const documentRows: any[] = documents.data?.data ?? [];

  const queue = [
    { to: "/super-admin/entreprises", count: companyRows.filter((c) => !c.Verified).length, label: "entreprises à vérifier" },
    { to: "/super-admin/documents", count: documentRows.filter((d) => !d.Validated).length, label: "documents à valider" },
    { to: "/super-admin/utilisateurs-gestion", count: userRows.filter((u) => u.User?.Role === "pending").length, label: "comptes en attente d'une entreprise" },
  ].filter((item) => item.count > 0);

  const figures = [
    ["Utilisateurs", users.data?.totalUsers ?? userRows.length],
    ["Entreprises", companyRows.length],
    ["Documents", documentRows.length],
    ["Employés", employees.data?.data?.length ?? 0],
  ] as const;

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 p-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Tableau de bord</h1>
        <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
          {figures.map(([label, value]) => (
            <div key={label} className="flex items-baseline gap-2">
              <dd className="text-xl font-semibold tabular-nums">{value}</dd>
              <dt className="text-sm text-muted-foreground">{label.toLowerCase()}</dt>
            </div>
          ))}
        </dl>
      </header>

      <section aria-labelledby="queue">
        <h2 id="queue" className="mb-3 text-lg font-semibold">À traiter</h2>
        {queue.length ? (
          <ul className="divide-y rounded-lg border bg-card">
            {queue.map(({ to, count, label }) => (
              <li key={to}>
                <Link to={to} className="group flex items-center gap-3 p-4 hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
                  <span className="w-8 text-right text-xl font-semibold tabular-nums">{count}</span>
                  <span className="flex-1">{label}</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="flex items-center gap-2 rounded-lg border bg-card p-4 text-sm">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden />
            Rien à traiter pour le moment.
          </p>
        )}
      </section>

      <Models />
    </div>
  );
}

/** Only a super administrator may run the forecasting models again. */
function Models() {
  const queryClient = useQueryClient();
  const { data: board, isLoading } = useBoard();
  const sync = useSyncESGData();
  const run = () => sync.mutate(undefined, { onSuccess: () => queryClient.invalidateQueries("esg-board") });
  const total = board ? pillars.flatMap((p) => board[p]) : [];

  return (
    <section aria-labelledby="models">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="models" className="text-lg font-semibold">Modèles de prévision</h2>
          <p className="text-sm text-muted-foreground">
            {board
              ? `${total.filter((m) => statusOf(m) === "reliable").length} sur ${total.length} sont fiables. Synchronisés le ${new Date(board.syncedAt).toLocaleString("fr-FR")}.`
              : isLoading
                ? "Chargement…"
                : "Les modèles n'ont pas encore été synchronisés."}
          </p>
        </div>
        <Button onClick={run} disabled={sync.isLoading}>
          <RefreshCw className={`mr-2 h-4 w-4 ${sync.isLoading ? "animate-spin motion-reduce:animate-none" : ""}`} aria-hidden />
          {sync.isLoading ? "Synchronisation…" : "Synchroniser les modèles"}
        </Button>
      </div>
      {board && (
        <div className="grid gap-px overflow-hidden rounded-lg border bg-border md:grid-cols-3">
          {pillars.map((pillar) => (
            <div key={pillar} className="bg-card p-4">
              <h3 className={`mb-3 text-sm font-semibold ${PILLARS[pillar].accent}`}>
                {PILLARS[pillar].label} <span className="font-normal text-muted-foreground">· {board[pillar].length} modèles</span>
              </h3>
              <ReliabilityBar metrics={board[pillar]} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
