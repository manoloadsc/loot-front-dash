import { Skeleton } from "../ui/skeleton";

export default function SkeletonProductsDashboard() {
  return (
    <div className="w-full h-[calc(100vh-124px)] px-2 py-2 space-y-4 sm:px-4 md:px-8 md:py-3 animate-pulse">
      {/* Header e busca */}
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
        <Skeleton className="h-8 w-72 rounded-full bg-foreground/30" />
        <div className="flex flex-col md:flex gap-2 sm:flex-row sm:items-center">
          <div className="flex gap-2 w-full md:w-auto">
            <Skeleton className="h-10 w-full md:w-64 rounded-xl bg-foreground/30" />
            <Skeleton className="h-10 w-10 rounded-xl bg-foreground/30" />
          </div>
          <div className="flex w-full sm:w-auto">
            <Skeleton className="h-10 w-28 rounded-l-xl bg-foreground/30" />
            <Skeleton className="h-10 w-28 rounded-r-xl bg-foreground/30 ml-1" />
          </div>
        </div>
      </div>
      {/* Card central vazio */}
      <div className="flex flex-col p-4 md:p-6 w-full h-full bg-card rounded-2xl border border-border mt-4">
        <Skeleton className="w-full h-8 mb-4 rounded-xl bg-foreground/30" />
        <Skeleton className="w-full h-24 mb-4 rounded-xl bg-foreground/30" />
        <Skeleton className="w-full h-24 mb-4 rounded-xl bg-foreground/30" />
      </div>
    </div>
  );
}
