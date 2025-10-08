import { Skeleton } from "./ui/skeleton";

const SkeletonPlanCard = () => {
    return (
<div className="flex gap-4">
<div className="w-full hover:opacity-100 opacity-90 max-w-[380px] md:max-w-[320px] rounded-xl bg-foreground/5 border hover:shadow-md flex flex-col justify-between gap-4 p-6 min-h-[400px] border-gray-300 dark:border-neutral-800">
            <div className="flex flex-col gap-4">
                <div className="flex justify-between">
                    {/* Skeleton para o título do plano */}
                    <Skeleton className="h-6 w-3/4 bg-foreground/30 rounded-full" />
                    <Skeleton className="h-6 w-20 bg-foreground/30 rounded-full" />
                </div>
                <div className="flex m-0 items-center gap-2">
                    {/* Skeleton para o Badge */}
                    <Skeleton className="h-8 w-24 bg-foreground/30 rounded-full" />
                </div>
                <div className="flex items-center gap-1">
                    {/* Skeleton para o preço */}
                    <Skeleton className="h-12 w-32 bg-foreground/30 rounded-full" />
                    <span className="flex flex-col">
                        <Skeleton className="h-6 w-20 bg-foreground/30 rounded-full" />
                        <Skeleton className="h-4 w-12 bg-foreground/30 rounded-full" />
                    </span>
                </div>
                <div className="mb-2 p-0">
                    {/* Skeleton para o Badge de desconto */}
                    <Skeleton className="h-6 w-32 bg-foreground/30 rounded-full" />
                </div>
            </div>
            {/* Skeleton para a lista de características */}
            <ul className="flex flex-col justify-start">
                {[...Array(5)].map((_, index) => (
                    <li key={index} className="flex items-center leading-none text-sm mt-2 mb-2 dark:text-gray-300">
                        <Skeleton className="h-4 w-4 mr-2 bg-foreground/30 rounded-full" />
                        <Skeleton className="h-4 w-3/4 bg-foreground/30 rounded-full" />
                    </li>
                ))}
            </ul>
            {/* Skeleton para o botão */}
            <div className="flex flex-col gap-4">
                <Skeleton className="h-12 w-full bg-foreground/30 rounded-full" />
                <Skeleton className="h-4 w-32 mx-auto bg-foreground/30 rounded-full" />
            </div>
        </div>
        <div className="w-full hover:opacity-100 opacity-90 max-w-[380px] md:max-w-[320px] rounded-xl bg-foreground/5 border hover:shadow-md flex flex-col justify-between gap-4 p-6 min-h-[400px] border-gray-300 dark:border-neutral-800">
            <div className="flex flex-col gap-4">
                <div className="flex justify-between">
                    {/* Skeleton para o título do plano */}
                    <Skeleton className="h-6 w-3/4 bg-foreground/30 rounded-full" />
                    <Skeleton className="h-6 w-20 bg-foreground/30 rounded-full" />
                </div>
                <div className="flex m-0 items-center gap-2">
                    {/* Skeleton para o Badge */}
                    <Skeleton className="h-8 w-24 bg-foreground/30 rounded-full" />
                </div>
                <div className="flex items-center gap-1">
                    {/* Skeleton para o preço */}
                    <Skeleton className="h-12 w-32 bg-foreground/30 rounded-full" />
                    <span className="flex flex-col">
                        <Skeleton className="h-6 w-20 bg-foreground/30 rounded-full" />
                        <Skeleton className="h-4 w-12 bg-foreground/30 rounded-full" />
                    </span>
                </div>
                <div className="mb-2 p-0">
                    {/* Skeleton para o Badge de desconto */}
                    <Skeleton className="h-6 w-32 bg-foreground/30 rounded-full" />
                </div>
            </div>
            {/* Skeleton para a lista de características */}
            <ul className="flex flex-col justify-start">
                {[...Array(5)].map((_, index) => (
                    <li key={index} className="flex items-center leading-none text-sm mt-2 mb-2 dark:text-gray-300">
                        <Skeleton className="h-4 w-4 mr-2 bg-foreground/30 rounded-full" />
                        <Skeleton className="h-4 w-3/4 bg-foreground/30 rounded-full" />
                    </li>
                ))}
            </ul>
            {/* Skeleton para o botão */}
            <div className="flex flex-col gap-4">
                <Skeleton className="h-12 w-full bg-foreground/30 rounded-full" />
                <Skeleton className="h-4 w-32 mx-auto bg-foreground/30 rounded-full" />
            </div>
        </div>
        <div className="w-full hover:opacity-100 opacity-90 max-w-[380px] md:max-w-[320px] rounded-xl bg-foreground/5 border hover:shadow-md flex flex-col justify-between gap-4 p-6 min-h-[400px] border-gray-300 dark:border-neutral-800">
            <div className="flex flex-col gap-4">
                <div className="flex justify-between">
                    {/* Skeleton para o título do plano */}
                    <Skeleton className="h-6 w-3/4 bg-foreground/30 rounded-full" />
                    <Skeleton className="h-6 w-20 bg-foreground/30 rounded-full" />
                </div>
                <div className="flex m-0 items-center gap-2">
                    {/* Skeleton para o Badge */}
                    <Skeleton className="h-8 w-24 bg-foreground/30 rounded-full" />
                </div>
                <div className="flex items-center gap-1">
                    {/* Skeleton para o preço */}
                    <Skeleton className="h-12 w-32 bg-foreground/30 rounded-full" />
                    <span className="flex flex-col">
                        <Skeleton className="h-6 w-20 bg-foreground/30 rounded-full" />
                        <Skeleton className="h-4 w-12 bg-foreground/30 rounded-full" />
                    </span>
                </div>
                <div className="mb-2 p-0">
                    {/* Skeleton para o Badge de desconto */}
                    <Skeleton className="h-6 w-32 bg-foreground/30 rounded-full" />
                </div>
            </div>
            {/* Skeleton para a lista de características */}
            <ul className="flex flex-col justify-start">
                {[...Array(5)].map((_, index) => (
                    <li key={index} className="flex items-center leading-none text-sm mt-2 mb-2 dark:text-gray-300">
                        <Skeleton className="h-4 w-4 mr-2 bg-foreground/30 rounded-full" />
                        <Skeleton className="h-4 w-3/4 bg-foreground/30 rounded-full" />
                    </li>
                ))}
            </ul>
            {/* Skeleton para o botão */}
            <div className="flex flex-col gap-4">
                <Skeleton className="h-12 w-full bg-foreground/30 rounded-full" />
                <Skeleton className="h-4 w-32 mx-auto bg-foreground/30 rounded-full" />
            </div>
        </div>
</div>
    );
};

export default SkeletonPlanCard;
