import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Pillar, PILLARS, Status, group, statusOf, title, useBoard } from "./board-data";
import { BoardState, ForecastCard, ReliabilityBar, STATUS } from "./parts";

const FILTERS: (Status | "all")[] = ["all", "reliable", "weak", "unusable"];

export function PillarPage({ pillar }: { pillar: Pillar }) {
  const { data, isLoading, isError, refetch } = useBoard();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<Status | "all">("all");

  return (
    <BoardState isLoading={isLoading} isError={isError} board={data} retry={() => refetch()}>
      {(board) => {
        const needle = search.trim().toLowerCase();
        const shown = board[pillar]
          .filter((m) => status === "all" || statusOf(m) === status)
          .filter((m) => `${title(m)} ${group(m)}`.toLowerCase().includes(needle))
          .sort((a, b) => (b.performance_metrics?.R2 ?? -Infinity) - (a.performance_metrics?.R2 ?? -Infinity));

        return (
          <div className="mx-auto max-w-6xl space-y-6 p-6">
            <header className="space-y-4">
              <h1 className={`text-2xl font-semibold tracking-tight ${PILLARS[pillar].accent}`}>{PILLARS[pillar].label}</h1>
              <div className="max-w-md">
                <ReliabilityBar metrics={board[pillar]} />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher un indicateur" aria-label="Rechercher un indicateur" className="w-full sm:w-72" />
                <div role="group" aria-label="Filtrer par fiabilité" className="flex flex-wrap gap-1">
                  {FILTERS.map((value) => (
                    <Button key={value} size="sm" variant={status === value ? "default" : "outline"} aria-pressed={status === value} onClick={() => setStatus(value)}>
                      {value === "all" ? "Tous" : STATUS[value].label}
                    </Button>
                  ))}
                </div>
              </div>
            </header>

            {shown.length ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {shown.map((metric) => (
                  <ForecastCard key={metric._id} metric={metric} pillar={pillar} />
                ))}
              </div>
            ) : (
              <p className="py-12 text-center text-sm text-muted-foreground">Aucun indicateur ne correspond. Modifiez la recherche ou le filtre.</p>
            )}
          </div>
        );
      }}
    </BoardState>
  );
}

export const EnvironmentPage = () => <PillarPage pillar="environment" />;
export const SocialPage = () => <PillarPage pillar="social" />;
export const GovernancePage = () => <PillarPage pillar="governance" />;
