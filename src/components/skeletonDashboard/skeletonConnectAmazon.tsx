import { Skeleton } from "../ui/skeleton";

export default function SkeletonConnectAmazon() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-full p-2 sm:p-4 md:flex-row md:gap-8 md:items-center md:p-8 animate-pulse">
      {/* Coluna da esquerda: Níveis e Premiação Skeleton */}
      <div className="bg-card rounded-3xl border border-foreground/30 w-full max-w-full sm:max-w-md flex flex-col items-center p-4 sm:p-6 md:p-8">
        <div className="flex flex-col items-center mb-6 w-full">
          <div className="p-3 mb-4">
            {/* Troféu Skeleton */}
            <Skeleton className="w-20 h-20 bg-foreground/30 rounded-xl" />
          </div>
          {/* Título Skeleton */}
          <Skeleton className="h-6 w-40 bg-foreground/30 rounded-full mb-2" />
          {/* Descrição Skeleton */}
          <Skeleton className="h-4 w-64 bg-foreground/30 rounded-full mb-2" />
        </div>
        {/* Skeleton dos níveis */}
        <div className="flex flex-col gap-4 w-full">
          {[1, 2, 3].map((level) => (
            <div
              key={level}
              className="flex flex-row gap-3 items-center bg-background rounded-xl p-3 w-full border border-border"
            >
              {/* Número do nível */}
              <Skeleton className="w-10 h-10 bg-foreground/30 rounded-xl flex items-center justify-center" />
              <div className="flex flex-col flex-1 gap-2">
                {/* Título Skeleton */}
                <Skeleton className="h-4 w-24 bg-foreground/30 rounded-full" />
                {/* Descrição Skeleton */}
                <Skeleton className="h-3 w-40 bg-foreground/30 rounded-full" />
                {/* Barra de progresso Skeleton */}
                <Skeleton className="h-2 w-full bg-foreground/30 rounded-full mt-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Coluna da direita: Conectar Amazon Skeleton */}
      <div className="flex flex-col items-center justify-center bg-background rounded-xl w-full max-w-full sm:max-w-xl p-4 sm:p-6 md:p-10 md:ml-32 mt-6 md:mt-0">
        <div className="flex flex-col items-center mb-8 w-full">
          {/* Logo Amazon Skeleton */}
          <div className="rounded-full p-6 mb-4">
            <Skeleton className="w-20 h-20 bg-foreground/30 rounded-full" />
          </div>
          {/* Título Skeleton */}
          <Skeleton className="h-6 w-52 bg-foreground/30 rounded-full mb-2" />
          <Skeleton className="h-6 w-40 bg-foreground/30 rounded-full mb-2" />
          {/* Descrição Skeleton */}
          <Skeleton className="h-4 w-64 bg-foreground/30 rounded-full mb-6" />
        </div>
        {/* Botão Skeleton */}
        <div className="w-full flex flex-row items-center justify-center">
          <Skeleton className="h-10 w-48 bg-foreground/30 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
