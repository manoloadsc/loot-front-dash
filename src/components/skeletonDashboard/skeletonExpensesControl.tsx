import { Skeleton } from "../ui/skeleton";

export default function SkeletonExpensesControl() {
  return (
    <div className="flex flex-col gap-4 w-full h-[calc(100vh-64px)] animate-pulse px-2 py-2 sm:px-4 md:px-8 md:py-6">
      {/* Header */}
      <div className="flex flex-col w-full gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Skeleton className="h-8 w-64 rounded-full bg-foreground/30" />
        </div>

        {/* Botões */}
        <div className="flex flex-col md:flex-row md:w-auto w-full gap-2 mt-2 sm:mt-0">
          
          <div className="flex gap-2 md:w-auto w-full">
            <Skeleton className="h-8 w-8 rounded-lg bg-foreground/30" />
            <Skeleton className="h-8 md:w-32 w-full rounded-lg bg-foreground/30" />
          </div>

          <div className="flex gap-2 md:w-auto w-full">
            <Skeleton className="h-8 md:w-28 w-full rounded-lg bg-foreground/30" />
          </div>
          
        </div>
      </div>

      {/* Grid principal */}
      <div className="flex gap-4 w-full h-full">
        <div className="w-full h-full grid grid-cols-2 grid-rows-3 gap-4">
          <Skeleton className="w-full rounded-xl bg-foreground/30" />
          <Skeleton className="w-full rounded-xl bg-foreground/30" />
          <Skeleton className="w-full rounded-xl bg-foreground/30" />
          <Skeleton className="w-full rounded-xl bg-foreground/30" />
          <Skeleton className="w-full rounded-xl bg-foreground/30" />
          <Skeleton className="w-full rounded-xl bg-foreground/30" />
        </div>

        <div className="w-full h-full grid grid-cols-2 grid-rows-3 gap-4">
          <Skeleton className="w-full col-span-2 row-span-2 rounded-xl bg-foreground/30" />
          <Skeleton className="w-full col-span-2 row-span-1 rounded-xl bg-foreground/30" />
        </div>

      </div>
    </div>
  );
}
