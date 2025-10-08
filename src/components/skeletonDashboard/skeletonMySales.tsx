import { Skeleton } from "../ui/skeleton";

export default function SkeletonMySales() {
  return (
    <div className="w-full h-[calc(100vh-124px)] px-2 py-2 space-y-4 sm:px-4 md:px-8 md:py-3 animate-pulse">
      {/* Header e busca/filtro */}
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
        <Skeleton className="h-8 w-64 rounded-full bg-foreground/30" />
        <div className="flex gap-2">
          <Skeleton className="h-10 w-64 rounded-xl bg-foreground/30" />
          <Skeleton className="h-10 w-32 rounded-xl bg-foreground/30" />
        </div>
      </div>
      {/* Card/Listagem principal */}
      <div className="bg-card rounded-2xl border border-border p-4 flex flex-col gap-4 h-full">
        <Skeleton className="h-48 md:h-40 w-full rounded-xl bg-foreground/30 mb-3">
          <div className="flex flex-col justify-between md:flex-row gap-4 border-b border-border p-2">
            <div className="flex flex-row gap-2">
              <Skeleton className="h-8 w-16 rounded-xl bg-foreground/35 dark:bg-black/50" />
              <Skeleton className="h-8 w-24 rounded-xl bg-foreground/35 dark:bg-black/50" />
              <Skeleton className="h-8 w-20 rounded-xl bg-foreground/35 dark:bg-black/50" />
            </div>
            <div>
              <Skeleton className="h-8 w-20 rounded-xl bg-foreground/35 dark:bg-black/50" />
            </div>
          </div>
          <div className="flex flex-row p-4 md:p-6 justify-center items-center">
            <Skeleton className="h-16 w-full rounded-xl bg-foreground/35 dark:bg-black/50" />
          </div>
        </Skeleton>

        <Skeleton className="h-48 md:h-40 w-full rounded-xl bg-foreground/30 mb-3">
          <div className="flex flex-col justify-between md:flex-row gap-4 border-b border-border p-2">
            <div className="flex flex-row gap-2">
              <Skeleton className="h-8 w-16 rounded-xl bg-foreground/35 dark:bg-black/50" />
              <Skeleton className="h-8 w-24 rounded-xl bg-foreground/35 dark:bg-black/50" />
              <Skeleton className="h-8 w-20 rounded-xl bg-foreground/35 dark:bg-black/50" />
            </div>
            <div>
              <Skeleton className="h-8 w-20 rounded-xl bg-foreground/35 dark:bg-black/50" />
            </div>
          </div>
          <div className="flex flex-row p-4 md:p-6 justify-center items-center">
            <Skeleton className="h-16 w-full rounded-xl bg-foreground/35 dark:bg-black/50" />
          </div>
        </Skeleton>

        <Skeleton className="h-48 md:h-40 w-full rounded-xl bg-foreground/30 mb-3">
          <div className="flex flex-col justify-between md:flex-row gap-4 border-b border-border p-2">
            <div className="flex flex-row gap-2">
              <Skeleton className="h-8 w-16 rounded-xl bg-foreground/35 dark:bg-black/50" />
              <Skeleton className="h-8 w-24 rounded-xl bg-foreground/35 dark:bg-black/50" />
              <Skeleton className="h-8 w-20 rounded-xl bg-foreground/35 dark:bg-black/50" />
            </div>
            <div>
              <Skeleton className="h-8 w-20 rounded-xl bg-foreground/35 dark:bg-black/50" />
            </div>
          </div>
          <div className="flex flex-row p-4 md:p-6 justify-center items-center">
            <Skeleton className="h-16 w-full rounded-xl bg-foreground/35 dark:bg-black/50" />
          </div>
        </Skeleton>

      </div>
    </div>
  );
}
