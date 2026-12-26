import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Pillar, PILLARS, outlook, statusOf, useBoard } from "./board-data";
import { BoardState, ForecastCard, ReliabilityBar } from "./parts";

const pillars = Object.keys(PILLARS) as Pillar[];

export default function OverviewPage() {
  const { data, isLoading, isError, refetch } = useBoard();

  return (
    <BoardState isLoading={isLoading} isError={isError} board={data} retry={() => refetch()}>
      {(board) => {
        const total = pillars.flatMap((p) => board[p]);
        const reliable = total.filter((m) => statusOf(m) === "reliable").length;
        // The reliable forecasts that move the most are the ones worth a meeting.
        const movers = pillars
          .flatMap((pillar) => board[pillar].map((metric) => ({ pillar, metric, change: outlook(metric)?.change })))
          .filter((m) => statusOf(m.metric) === "reliable" && m.change != null)
          .sort((a, b) => Math.abs(b.change!) - Math.abs(a.change!))
          .slice(0, 6);

        return (
          <div className="mx-auto max-w-6xl space-y-10 p-6">
            <header>
              <h1 className="text-2xl font-semibold tracking-tight">Prévisions ESG</h1>
              <p className="mt-1 max-w-prose text-sm text-muted-foreground">
                <strong className="font-semibold text-foreground">{reliable} des {total.length} modèles</strong> sont assez fiables pour
                guider une décision (R² d'au moins 0,7). Dernière synchronisation le {new Date(board.syncedAt).toLocaleDateString("fr-FR")}.
              </p>
            </header>

            <section aria-label="Fiabilité par pilier" className="divide-y rounded-lg border bg-card md:grid md:grid-cols-3 md:divide-x md:divide-y-0">
              {pillars.map((pillar) => (
                <Link key={pillar} to={PILLARS[pillar].path} className="group block p-5 hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
                  <h2 className={`flex items-center justify-between text-sm font-semibold ${PILLARS[pillar].accent}`}>
                    {PILLARS[pillar].label}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden />
                  </h2>
                  <p className="my-3 text-3xl font-semibold tabular-nums">
                    {board[pillar].filter((m) => statusOf(m) === "reliable").length}
                    <span className="text-base font-normal text-muted-foreground"> / {board[pillar].length} fiables</span>
                  </p>
                  <ReliabilityBar metrics={board[pillar]} />
                </Link>
              ))}
            </section>

            <section aria-labelledby="movers">
              <h2 id="movers" className="text-lg font-semibold">Les plus grandes évolutions prévues</h2>
              <p className="mb-4 text-sm text-muted-foreground">Parmi les modèles fiables. Trait plein : mesuré. Pointillés : prévu.</p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {movers.map(({ pillar, metric }) => (
                  <ForecastCard key={metric._id} metric={metric} pillar={pillar} />
                ))}
              </div>
            </section>
          </div>
        );
      }}
    </BoardState>
  );
}
