import { Skeleton } from "../ui/skeleton";

export default function SkeletonDashboard() {
  return (
    <div className="flex flex-col w-full h-[calc(100vh-84px)] px-2 py-2 space-y-4 sm:px-4 md:px-8 md:py-6 animate-pulse">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <Skeleton className="h-8 w-72 rounded-full bg-foreground/30" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-8 w-8 rounded-xl bg-foreground/30" />
          <Skeleton className="h-8 w-40 rounded-xl bg-foreground/30" />
        </div>
      </div>

      {/* Card/Listagem principal */}
      <div className="flex flex-col h-full gap-4">
        {/* Grid 1: Gráfico + 4 cards menores */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4">
          {/* Gráfico */}
          <Skeleton className="w-full h-64 md:h-full md:col-span-2 md:row-span-2 rounded-xl bg-foreground/30" />

          {/* Cards pequenos */}
          <Skeleton className="w-full h-36 rounded-xl bg-foreground/30" />
          <Skeleton className="w-full h-36 rounded-xl bg-foreground/30" />
          <Skeleton className="w-full h-36 rounded-xl bg-foreground/30" />
          <Skeleton className="w-full h-36 rounded-xl bg-foreground/30" />
        </div>

        {/* Grid 2: Gráfico central entre cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4">
          {/* Esquerda topo */}
          <Skeleton className="w-full h-28 rounded-xl bg-foreground/30" />

          {/* Gráfico central */}
          <Skeleton className="w-full h-64 md:h-full md:col-span-1 md:row-span-2 md:col-start-2 rounded-xl bg-foreground/30" />

          {/* Direita topo */}
          <Skeleton className="w-full h-28 rounded-xl bg-foreground/30" />

          {/* Esquerda baixo */}
          <Skeleton className="w-full h-28 rounded-xl bg-foreground/30" />

          {/* Direita baixo */}
          <Skeleton className="w-full h-28 rounded-xl bg-foreground/30" />
        </div>
      </div>
    </div>
  );
}
