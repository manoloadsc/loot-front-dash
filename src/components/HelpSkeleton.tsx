import { Skeleton } from "@/components/ui/skeleton"; // Supondo que você tenha um componente Skeleton importado de sua biblioteca UI

export default function SkeletonHelp() {
  return (
    <div className="w-full h-full flex p-4 md:p-10 flex-col gap-6 md:gap-4">
      <div className="flex flex-col gap-3 w-full">
        <Skeleton className="h-8 w-60 bg-foreground/30 rounded-full" />
        <Skeleton className="h-4 w-80 bg-foreground/30 rounded-full" />
      </div>
      <div className="w-full min-h-[500px] bg-foreground/5 border border-foreground/10 rounded-2xl flex flex-col md:flex-row justify-center items-center p-4 md:p-6 gap-4">
        <div className="flex flex-col w-full md:w-2/4 h-full justify-center items-center gap-4 md:p-10">
          <Skeleton className="h-6 w-1/2 bg-foreground/30 rounded-full" />
          <Skeleton className="h-4 w-3/4 bg-foreground/30 rounded-full" />
          <Skeleton className="h-12 w-3/5 bg-foreground/30 rounded-full" />
        </div>
        {/* Separator Vertical for Desktop */}
        <div className="hidden md:block h-full w-[1px] bg-foreground/30"></div>
        {/* Separator Horizontal for Mobile */}
        <div className="md:hidden w-full h-[1px] bg-foreground/30"></div>
        <div className="flex flex-col w-full md:w-2/4 h-full justify-center items-center gap-4 md:p-10">
          <Skeleton className="h-6 w-1/2 bg-foreground/30 rounded-full" />
          <Skeleton className="h-4 w-3/4 bg-foreground/30 rounded-full" />
          <Skeleton className="h-12 w-3/5 bg-foreground/30 rounded-full" />
        </div>
      </div>
    </div>
  );
}
