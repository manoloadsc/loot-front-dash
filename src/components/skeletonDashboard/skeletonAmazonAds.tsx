import { Skeleton } from '../ui/skeleton';
import { Separator } from '../ui/separator';


export default function SkeletonAmazonAds() {
  return (
    <div className="flex flex-col w-full h-[calc(100vh-84px)] px-2 py-2 sm:px-4 md:px-8 md:py-6 animate-pulse">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <Skeleton className="h-8 w-48 rounded-full bg-foreground/30" />
        <div className="flex gap-2">
          <Skeleton className="h-8 w-8 rounded-xl bg-foreground/30" />
          <Skeleton className="h-8 w-40 rounded-xl bg-foreground/30" />
        </div>
      </div>

      <Separator className="my-3 bg-transparent" />

      {/* Cards métricas (2 linhas x 4 colunas) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        {[...Array(8)].map((_, i) => (
          <Skeleton key={i} className="w-full h-28 rounded-xl bg-foreground/30" />
        ))}
      </div>

      {/* Painel principal com botão central */}
      <div className="mt-4 w-full bg-foreground/30 rounded-2xl h-72 sm:h-80 md:h-[22rem] flex items-center justify-center">
      </div>
    </div>
  )
}
