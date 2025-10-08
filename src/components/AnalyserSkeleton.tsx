import { Skeleton } from "./ui/skeleton";


export default function SkeletonAnalyser() {
  return (
    <div className="w-full h-full flex p-6 md:p-10 flex-col gap-4 md:gap-2">
      <div className="flex flex-col gap-3 w-full">
        {/* Skeleton para o título */}
        <Skeleton className="h-8 w-3/4 md:w-1/2 bg-foreground/30 rounded-full" />
      </div>
      <div className="w-full min-h-[500px] bg-foreground/5 rounded-xl flex flex-col justify-center items-center p-4 md:p-10">
        <div className="w-full md:w-2/3 lg:w-1/3 flex flex-col justify-center items-center gap-4 md:gap-2">
          {/* Skeleton para o parágrafo com texto em negrito */}
          <Skeleton className="h-6 w-3/4 bg-foreground/30 rounded-full" />
          {/* Skeleton para o botão */}
          <Skeleton className="h-12 w-3/5 bg-foreground/30 rounded-xl" />
          
          {/* Skeleton para o segundo parágrafo */}
          <Skeleton className="h-6 w-3/4 bg-foreground/30 rounded-full" />
          
          {/* Skeleton para o terceiro parágrafo */}
          <Skeleton className="h-6 w-3/4 bg-foreground/30 rounded-full" />
        </div>
      </div>
    </div>
  );
}
